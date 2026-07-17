import { supabase } from './supabase-client';
import type {
  Product,
  Category,
  Collection,
  Order,
  OrderItem,
  OrderWithItems,
} from './db-types';

// ====== Products ======

export async function fetchProducts(filters?: {
  category?: string;
  collection?: string;
  sort?: string;
  search?: string;
}): Promise<Product[]> {
  let query = supabase
    .from('products')
    .select('*, category:categories(*), collection:collections(*)')
    .eq('is_active', true);

  if (filters?.category && filters.category !== 'all') {
    const { data: cat } = await supabase
      .from('categories')
      .select('id')
      .eq('slug', filters.category)
      .maybeSingle();
    if (cat) query = query.eq('category_id', cat.id);
  }

  if (filters?.collection && filters.collection !== 'all') {
    const { data: col } = await supabase
      .from('collections')
      .select('id')
      .eq('name', filters.collection)
      .maybeSingle();
    if (col) query = query.eq('collection_id', col.id);
  }

  if (filters?.search) {
    query = query.or(
      `name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`
    );
  }

  switch (filters?.sort) {
    case 'price-asc':
      query = query.order('price', { ascending: true });
      break;
    case 'price-desc':
      query = query.order('price', { ascending: false });
      break;
    case 'newest':
      query = query.order('created_at', { ascending: false });
      break;
    case 'best-selling':
      query = query.order('reviews_count', { ascending: false });
      break;
    default:
      query = query.order('sort_order', { ascending: true });
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data || []) as unknown as Product[];
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), collection:collections(*)')
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle();
  if (error) throw error;
  return data as unknown as Product | null;
}

export async function fetchBestSellers(limit = 8): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), collection:collections(*)')
    .eq('is_active', true)
    .order('reviews_count', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data || []) as unknown as Product[];
}

export async function fetchRelatedProducts(
  productId: string,
  categoryId: string | null,
  limit = 4
): Promise<Product[]> {
  let query = supabase
    .from('products')
    .select('*, category:categories(*), collection:collections(*)')
    .eq('is_active', true)
    .neq('id', productId)
    .limit(limit);

  if (categoryId) {
    query = query.eq('category_id', categoryId);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data || []) as unknown as Product[];
}

// ====== Categories ======

export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name');
  if (error) throw error;
  return data || [];
}

// ====== Collections ======

export async function fetchCollections(): Promise<Collection[]> {
  const { data, error } = await supabase
    .from('collections')
    .select('*')
    .order('sort_order');
  if (error) throw error;
  return data || [];
}

// ====== Orders ======

export async function createOrder(
  orderData: Omit<
    Order,
    'id' | 'order_number' | 'created_at' | 'updated_at' | 'status'
  > & { status?: string },
  items: Omit<OrderItem, 'id' | 'order_id' | 'created_at'>[]
): Promise<{ order: Order; items: OrderItem[] } | null> {
  const orderNumber = `ROHA-${new Date()
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      ...orderData,
      order_number: orderNumber,
      status: orderData.status || 'pending',
    })
    .select()
    .single();

  if (orderError) throw orderError;
  if (!order) return null;

  const itemsWithOrderId = items.map((item) => ({
    ...item,
    order_id: order.id,
  }));

  const { data: insertedItems, error: itemsError } = await supabase
    .from('order_items')
    .insert(itemsWithOrderId)
    .select();

  if (itemsError) throw itemsError;

  return {
    order: order as unknown as Order,
    items: (insertedItems || []) as unknown as OrderItem[],
  };
}

export async function fetchOrders(): Promise<OrderWithItems[]> {
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []) as unknown as OrderWithItems[];
}

// ====== Admin product management ======

export async function adminFetchAllProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), collection:collections(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []) as unknown as Product[];
}

export async function adminCreateProduct(
  product: Record<string, unknown>
): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .insert(product)
    .select('*, category:categories(*), collection:collections(*)')
    .maybeSingle();
  if (error) throw error;
  return data as unknown as Product | null;
}

export async function adminUpdateProduct(
  id: string,
  updates: Record<string, unknown>
): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select('*, category:categories(*), collection:collections(*)')
    .maybeSingle();
  if (error) throw error;
  return data as unknown as Product | null;
}

export async function adminDeleteProduct(id: string): Promise<void> {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw error;
}

export async function adminUpdateOrderStatus(
  id: string,
  status: string
): Promise<void> {
  const { error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', id);
  if (error) throw error;
}
