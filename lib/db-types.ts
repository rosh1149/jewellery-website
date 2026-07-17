export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Collection = {
  id: string;
  name: string;
  description: string;
  image_url: string;
  sort_order: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compare_at_price: number | null;
  category_id: string | null;
  collection_id: string | null;
  material: string;
  image_url: string;
  images: string[];
  badge: string | null;
  rating: number;
  reviews_count: number;
  stock: number;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
  category?: Category | null;
  collection?: Collection | null;
};

export type Order = {
  id: string;
  order_number: string;
  email: string;
  full_name: string;
  shipping_address: string;
  city: string;
  postal_code: string;
  country: string;
  phone: string | null;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  product_image: string | null;
  unit_price: number;
  quantity: number;
  line_total: number;
  created_at: string;
};

export type OrderWithItems = Order & {
  order_items: OrderItem[];
};
