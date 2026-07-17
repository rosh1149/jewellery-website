'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Plus,
  Pencil,
  Trash2,
  X,
  LogOut,
  Eye,
  Star,
} from 'lucide-react';
import { AuthProvider, useAuth } from '@/lib/auth-context';
import { siteConfig } from '@/site.config';
import {
  adminFetchAllProducts,
  adminCreateProduct,
  adminUpdateProduct,
  adminDeleteProduct,
  fetchOrders,
  fetchCategories,
  fetchCollections,
  adminUpdateOrderStatus,
} from '@/lib/api';
import type { Product, Category, Collection, OrderWithItems } from '@/lib/db-types';

type Tab = 'overview' | 'products' | 'orders';

function AdminDashboard() {
  const router = useRouter();
  const { user, isAdmin, loading, signOut } = useAuth();
  const [tab, setTab] = useState<Tab>('overview');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push('/admin/login');
    }
  }, [user, isAdmin, loading, router]);

  useEffect(() => {
    if (!isAdmin) return;
    adminFetchAllProducts().then(setProducts).catch(console.error);
    fetchOrders().then(setOrders).catch(console.error);
    fetchCategories().then(setCategories).catch(console.error);
    fetchCollections().then(setCollections).catch(console.error);
  }, [isAdmin, refreshKey]);

  const handleSignOut = async () => {
    await signOut();
    router.push('/admin/login');
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await adminDeleteProduct(id);
      setRefreshKey((k) => k + 1);
    } catch (err: any) {
      alert('Failed to delete: ' + err.message);
    }
  };

  const handleSaveProduct = async (data: any) => {
    try {
      if (editingProduct) {
        await adminUpdateProduct(editingProduct.id, data);
      } else {
        await adminCreateProduct(data);
      }
      setShowProductModal(false);
      setEditingProduct(null);
      setRefreshKey((k) => k + 1);
    } catch (err: any) {
      alert('Failed to save: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin) return null;

  const totalRevenue = orders.reduce(
    (sum, o) => sum + Number(o.total),
    0
  );
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;

  return (
    <div className="min-h-screen bg-ivory">
      {/* Top bar */}
      <header className="bg-charcoal text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <span className="font-serif text-2xl tracking-[0.2em]">
                {siteConfig.logo}
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-gold border-l border-white/20 pl-3">
                Admin
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="text-xs uppercase tracking-wider text-white/60 hover:text-gold transition-colors"
              >
                View Store
              </Link>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-white/60 hover:text-gold transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex items-center gap-1 mb-8 border-b border-beige">
          <TabButton
            active={tab === 'overview'}
            onClick={() => setTab('overview')}
            icon={LayoutDashboard}
            label="Overview"
          />
          <TabButton
            active={tab === 'products'}
            onClick={() => setTab('products')}
            icon={Package}
            label="Products"
            count={products.length}
          />
          <TabButton
            active={tab === 'orders'}
            onClick={() => setTab('orders')}
            icon={ShoppingCart}
            label="Orders"
            count={orders.length}
          />
        </div>

        {/* Overview */}
        {tab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              label="Total Revenue"
              value={`${siteConfig.commerce.currencySymbol}${totalRevenue.toFixed(2)}`}
            />
            <StatCard label="Total Orders" value={orders.length} />
            <StatCard label="Pending Orders" value={pendingOrders} />
            <StatCard label="Total Products" value={products.length} />
            <StatCard
              label="Active Products"
              value={products.filter((p) => p.is_active).length}
            />
            <StatCard label="Low Stock" value={products.filter((p) => p.stock < 10).length} />
          </div>
        )}

        {/* Products */}
        {tab === 'products' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl text-charcoal">Products</h2>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setShowProductModal(true);
                }}
                className="flex items-center gap-2 bg-charcoal text-white px-5 py-3 text-[13px] uppercase tracking-[0.15em] font-medium hover:bg-gold hover:text-charcoal transition-all"
              >
                <Plus className="h-4 w-4" />
                Add Product
              </button>
            </div>

            <div className="bg-white overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-beige text-left">
                    <th className="px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground">
                      Product
                    </th>
                    <th className="px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground">
                      Category
                    </th>
                    <th className="px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground">
                      Price
                    </th>
                    <th className="px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground">
                      Stock
                    </th>
                    <th className="px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground">
                      Status
                    </th>
                    <th className="px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-beige/50 hover:bg-ivory/50 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={p.image_url}
                            alt={p.name}
                            className="w-12 h-12 object-cover bg-secondary"
                          />
                          <div>
                            <p className="font-serif text-sm text-charcoal">
                              {p.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {p.material}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {p.category?.name || '—'}
                      </td>
                      <td className="px-4 py-3 text-sm text-charcoal">
                        {siteConfig.commerce.currencySymbol}
                        {Number(p.price).toFixed(0)}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span
                          className={
                            p.stock < 10
                              ? 'text-gold font-medium'
                              : 'text-muted-foreground'
                          }
                        >
                          {p.stock}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-xs uppercase tracking-wider px-2 py-1 ${
                            p.is_active
                              ? 'bg-green-50 text-green-700'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {p.is_active ? 'Active' : 'Hidden'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/product/${p.slug}`}
                            className="p-2 text-muted-foreground hover:text-gold transition-colors"
                            aria-label="View product"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => {
                              setEditingProduct(p);
                              setShowProductModal(true);
                            }}
                            className="p-2 text-muted-foreground hover:text-gold transition-colors"
                            aria-label="Edit product"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-2 text-muted-foreground hover:text-red-500 transition-colors"
                            aria-label="Delete product"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders */}
        {tab === 'orders' && (
          <div>
            <h2 className="font-serif text-2xl text-charcoal mb-6">Orders</h2>

            {orders.length === 0 ? (
              <div className="bg-white p-12 text-center">
                <ShoppingCart className="h-12 w-12 text-beige mx-auto mb-4" />
                <p className="font-serif text-lg text-charcoal mb-2">
                  No orders yet
                </p>
                <p className="text-sm text-muted-foreground">
                  Orders will appear here when customers make purchases.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onUpdateStatus={(status) =>
                      adminUpdateOrderStatus(order.id, status).then(() =>
                        setRefreshKey((k) => k + 1)
                      )
                    }
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Product modal */}
      <AnimatePresence>
        {showProductModal && (
          <ProductModal
            product={editingProduct}
            categories={categories}
            collections={collections}
            onClose={() => {
              setShowProductModal(false);
              setEditingProduct(null);
            }}
            onSave={handleSaveProduct}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon: Icon,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof Package;
  label: string;
  count?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-5 py-3 text-[13px] uppercase tracking-[0.15em] font-medium border-b-2 transition-all ${
        active
          ? 'border-gold text-charcoal'
          : 'border-transparent text-muted-foreground hover:text-charcoal'
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
      {count !== undefined && (
        <span className="bg-beige text-charcoal text-[10px] px-1.5 py-0.5 rounded-full">
          {count}
        </span>
      )}
    </button>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-white p-6">
      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
        {label}
      </p>
      <p className="font-serif text-3xl text-charcoal">{value}</p>
    </div>
  );
}

function OrderCard({
  order,
  onUpdateStatus,
}: {
  order: OrderWithItems;
  onUpdateStatus: (status: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const sym = siteConfig.commerce.currencySymbol;

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-50 text-yellow-700',
    processing: 'bg-blue-50 text-blue-700',
    shipped: 'bg-purple-50 text-purple-700',
    delivered: 'bg-green-50 text-green-700',
    cancelled: 'bg-red-50 text-red-700',
  };

  return (
    <div className="bg-white overflow-hidden">
      <div
        className="flex items-center justify-between p-5 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-4">
          <div>
            <p className="font-serif text-sm text-charcoal">
              {order.order_number}
            </p>
            <p className="text-xs text-muted-foreground">
              {new Date(order.created_at).toLocaleDateString()} ·{' '}
              {order.full_name}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-serif text-lg text-charcoal">
            {sym}
            {Number(order.total).toFixed(2)}
          </span>
          <select
            value={order.status}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => onUpdateStatus(e.target.value)}
            className={`text-xs uppercase tracking-wider px-3 py-1.5 border-0 cursor-pointer ${
              statusColors[order.status] || 'bg-gray-100 text-gray-700'
            }`}
          >
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-beige p-5 bg-ivory/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Customer
              </h4>
              <p className="text-sm text-charcoal">{order.full_name}</p>
              <p className="text-sm text-muted-foreground">{order.email}</p>
              {order.phone && (
                <p className="text-sm text-muted-foreground">{order.phone}</p>
              )}
              <h4 className="text-xs uppercase tracking-wider text-muted-foreground mt-4 mb-2">
                Shipping Address
              </h4>
              <p className="text-sm text-muted-foreground">
                {order.shipping_address}
                <br />
                {order.city}, {order.postal_code}
                <br />
                {order.country}
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Items
              </h4>
              <ul className="space-y-2">
                {order.order_items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-3 text-sm"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.product_image || ''}
                      alt={item.product_name}
                      className="w-10 h-10 object-cover bg-secondary"
                    />
                    <span className="text-charcoal flex-1">
                      {item.product_name} × {item.quantity}
                    </span>
                    <span className="text-muted-foreground">
                      {sym}
                      {Number(item.line_total).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-beige mt-3 pt-3 space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{sym}{Number(order.subtotal).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Shipping</span>
                  <span>{sym}{Number(order.shipping).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Tax</span>
                  <span>{sym}{Number(order.tax).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-medium text-charcoal pt-1">
                  <span>Total</span>
                  <span>{sym}{Number(order.total).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductModal({
  product,
  categories,
  collections,
  onClose,
  onSave,
}: {
  product: Product | null;
  categories: Category[];
  collections: Collection[];
  onClose: () => void;
  onSave: (data: any) => void;
}) {
  const [form, setForm] = useState({
    name: product?.name || '',
    slug: product?.slug || '',
    description: product?.description || '',
    price: product?.price?.toString() || '',
    compare_at_price: product?.compare_at_price?.toString() || '',
    category_id: product?.category_id || '',
    collection_id: product?.collection_id || '',
    material: product?.material || '',
    image_url: product?.image_url || '',
    images: product?.images?.join(', ') || '',
    badge: product?.badge || '',
    rating: product?.rating?.toString() || '5',
    reviews_count: product?.reviews_count?.toString() || '0',
    stock: product?.stock?.toString() || '0',
    is_active: product?.is_active ?? true,
    sort_order: product?.sort_order?.toString() || '0',
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    setForm({
      ...form,
      [name]:
        type === 'checkbox'
          ? (e.target as HTMLInputElement).checked
          : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const images = form.images
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      ...form,
      slug,
      price: parseFloat(form.price) || 0,
      compare_at_price: form.compare_at_price
        ? parseFloat(form.compare_at_price)
        : null,
      rating: parseFloat(form.rating) || 5,
      reviews_count: parseInt(form.reviews_count) || 0,
      stock: parseInt(form.stock) || 0,
      sort_order: parseInt(form.sort_order) || 0,
      is_active: form.is_active,
      category_id: form.category_id || null,
      collection_id: form.collection_id || null,
      images,
    });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-[90]"
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-4 py-8"
      >
        <div className="bg-white w-full max-w-2xl p-6 lg:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl text-charcoal">
              {product ? 'Edit Product' : 'Add Product'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-muted-foreground hover:text-charcoal transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Name" required>
                <input
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="admin-input"
                />
              </Field>
              <Field label="Slug (auto-generated if empty)">
                <input
                  name="slug"
                  value={form.slug}
                  onChange={handleChange}
                  className="admin-input"
                  placeholder="auto-from-name"
                />
              </Field>
            </div>

            <Field label="Description">
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                className="admin-input resize-none"
              />
            </Field>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Field label="Price" required>
                <input
                  name="price"
                  type="number"
                  step="0.01"
                  required
                  value={form.price}
                  onChange={handleChange}
                  className="admin-input"
                />
              </Field>
              <Field label="Compare at Price">
                <input
                  name="compare_at_price"
                  type="number"
                  step="0.01"
                  value={form.compare_at_price}
                  onChange={handleChange}
                  className="admin-input"
                />
              </Field>
              <Field label="Stock">
                <input
                  name="stock"
                  type="number"
                  value={form.stock}
                  onChange={handleChange}
                  className="admin-input"
                />
              </Field>
              <Field label="Badge">
                <input
                  name="badge"
                  value={form.badge}
                  onChange={handleChange}
                  className="admin-input"
                  placeholder="Bestseller, New, etc."
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Category">
                <select
                  name="category_id"
                  value={form.category_id}
                  onChange={handleChange}
                  className="admin-input"
                >
                  <option value="">None</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Collection">
                <select
                  name="collection_id"
                  value={form.collection_id}
                  onChange={handleChange}
                  className="admin-input"
                >
                  <option value="">None</option>
                  {collections.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Material">
              <input
                name="material"
                value={form.material}
                onChange={handleChange}
                className="admin-input"
                placeholder="18k Gold Vermeil"
              />
            </Field>

            <Field label="Main Image URL" required>
              <input
                name="image_url"
                required
                value={form.image_url}
                onChange={handleChange}
                className="admin-input"
                placeholder="https://..."
              />
            </Field>

            <Field label="Additional Images (comma-separated URLs)">
              <textarea
                name="images"
                value={form.images}
                onChange={handleChange}
                rows={2}
                className="admin-input resize-none"
                placeholder="https://..., https://..."
              />
            </Field>

            <div className="grid grid-cols-3 gap-4">
              <Field label="Rating (0-5)">
                <input
                  name="rating"
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={form.rating}
                  onChange={handleChange}
                  className="admin-input"
                />
              </Field>
              <Field label="Reviews Count">
                <input
                  name="reviews_count"
                  type="number"
                  value={form.reviews_count}
                  onChange={handleChange}
                  className="admin-input"
                />
              </Field>
              <Field label="Sort Order">
                <input
                  name="sort_order"
                  type="number"
                  value={form.sort_order}
                  onChange={handleChange}
                  className="admin-input"
                />
              </Field>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="is_active"
                checked={form.is_active}
                onChange={handleChange}
                className="w-4 h-4 accent-gold"
              />
              <span className="text-sm text-charcoal">
                Active (visible on store)
              </span>
            </label>

            <div className="flex items-center gap-3 pt-4 border-t border-beige">
              <button
                type="submit"
                className="flex-1 bg-charcoal text-white py-3 text-[13px] uppercase tracking-[0.2em] font-medium hover:bg-gold hover:text-charcoal transition-all"
              >
                {product ? 'Save Changes' : 'Create Product'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 text-[13px] uppercase tracking-[0.2em] text-charcoal border border-beige hover:border-charcoal transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block">
        {label} {required && <span className="text-gold">*</span>}
      </label>
      {children}
    </div>
  );
}

export default function AdminPage() {
  return (
    <AuthProvider>
      <AdminDashboard />
    </AuthProvider>
  );
}
