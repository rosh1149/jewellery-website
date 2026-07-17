'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Lock, ArrowLeft, CheckCircle } from 'lucide-react';
import { StoreProvider, useStore } from '@/lib/store';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/sections/footer';
import { createOrder } from '@/lib/api';
import { siteConfig } from '@/site.config';

function CheckoutContent() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    email: '',
    full_name: '',
    shipping_address: '',
    city: '',
    postal_code: '',
    country: 'United States',
    phone: '',
    notes: '',
  });

  const sym = siteConfig.commerce.currencySymbol;
  const tax = cartTotal * siteConfig.commerce.taxRate;
  const shipping: number =
    cartTotal >= siteConfig.commerce.freeShippingThreshold
      ? 0
      : siteConfig.commerce.shippingFlatRate || 0;
  const grandTotal = cartTotal + tax + shipping;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setLoading(true);
    setError(null);

    try {
      const orderData = {
        email: form.email,
        full_name: form.full_name,
        shipping_address: form.shipping_address,
        city: form.city,
        postal_code: form.postal_code,
        country: form.country,
        phone: form.phone || null,
        subtotal: cartTotal,
        shipping,
        tax,
        total: grandTotal,
        notes: form.notes || null,
      };

      const items = cart.map((item) => ({
        product_id: item.id,
        product_name: item.name,
        product_image: item.image_url,
        unit_price: item.price,
        quantity: item.quantity,
        line_total: item.price * item.quantity,
      }));

      const result = await createOrder(orderData, items);
      if (result) {
        clearCart();
        router.push(`/order-confirmation?order=${result.order.order_number}`);
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <>
        <AnnouncementBar />
        <Header />
        <main className="min-h-[60vh] flex flex-col items-center justify-center px-4">
          <h1 className="font-serif text-3xl text-charcoal mb-4">
            Your bag is empty
          </h1>
          <p className="text-muted-foreground mb-8">
            Add some pieces before checking out.
          </p>
          <Link
            href="/shop"
            className="bg-charcoal text-white px-8 py-4 text-[13px] uppercase tracking-[0.2em] font-medium hover:bg-gold hover:text-charcoal transition-all"
          >
            Browse Collection
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-20">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.15em] text-muted-foreground hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue Shopping
          </Link>

          <h1 className="font-serif text-4xl text-charcoal mb-2">Checkout</h1>
          <p className="text-muted-foreground mb-12 flex items-center gap-2">
            <Lock className="h-4 w-4 text-gold" />
            Secure guest checkout — no account required.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact */}
              <div>
                <h2 className="font-serif text-xl text-charcoal mb-4">
                  Contact
                </h2>
                <div className="space-y-3">
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="Phone (optional)"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Shipping */}
              <div>
                <h2 className="font-serif text-xl text-charcoal mb-4">
                  Shipping Address
                </h2>
                <div className="space-y-3">
                  <Input
                    name="full_name"
                    placeholder="Full name"
                    value={form.full_name}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    name="shipping_address"
                    placeholder="Street address"
                    value={form.shipping_address}
                    onChange={handleChange}
                    required
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      name="city"
                      placeholder="City"
                      value={form.city}
                      onChange={handleChange}
                      required
                    />
                    <Input
                      name="postal_code"
                      placeholder="Postal code"
                      value={form.postal_code}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <Input
                    name="country"
                    placeholder="Country"
                    value={form.country}
                    onChange={handleChange}
                    required
                  />
                  <textarea
                    name="notes"
                    placeholder="Order notes (optional)"
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    className="w-full border border-beige bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold transition-colors resize-none"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-charcoal text-white py-4 text-[13px] uppercase tracking-[0.2em] font-medium hover:bg-gold hover:text-charcoal transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    Place Order — {sym}
                    {grandTotal.toFixed(2)}
                  </>
                )}
              </button>
            </form>

            {/* Order summary */}
            <div>
              <div className="bg-ivory p-6 lg:p-8 sticky top-24">
                <h2 className="font-serif text-xl text-charcoal mb-6">
                  Order Summary
                </h2>

                <ul className="space-y-4 mb-6">
                  {cart.map((item) => (
                    <li key={item.id} className="flex gap-3">
                      <div className="relative w-16 h-16 flex-shrink-0 bg-secondary overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute -top-1 -right-1 bg-charcoal text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-sm text-charcoal truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.material}
                        </p>
                      </div>
                      <span className="font-serif text-sm text-charcoal">
                        {sym}
                        {(item.price * item.quantity).toFixed(0)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-beige pt-4 space-y-2">
                  <SummaryRow label="Subtotal" value={`${sym}${cartTotal.toFixed(2)}`} />
                  <SummaryRow
                    label="Shipping"
                    value={shipping === 0 ? 'Free' : `${sym}${shipping.toFixed(2)}`}
                  />
                  <SummaryRow label="Tax" value={`${sym}${tax.toFixed(2)}`} />
                  <div className="border-t border-beige pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="font-serif text-lg text-charcoal">
                        Total
                      </span>
                      <span className="font-serif text-2xl text-charcoal">
                        {sym}
                        {grandTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-gold" />
                    Free shipping on orders over ${siteConfig.commerce.freeShippingThreshold}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-gold" />
                    30-day free returns
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-gold" />
                    Lifetime warranty included
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Input({
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  required,
}: {
  name: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full border border-beige bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold transition-colors"
    />
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-charcoal">{value}</span>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <StoreProvider>
      <CheckoutContent />
    </StoreProvider>
  );
}
