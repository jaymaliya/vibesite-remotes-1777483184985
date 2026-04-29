'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useState } from 'react';

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

function CheckoutForm() {
  const params = useSearchParams();
  const router = useRouter();

  const productName = params.get('productName') ?? 'AC Remote';
  const price = Number(params.get('price') ?? 599);
  const productId = params.get('productId') ?? '';

  const [form, setForm] = useState({ name: '', phone: '', address: '', pincode: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit Indian mobile number';
    if (!form.address.trim()) e.address = 'Address is required';
    if (!/^\d{6}$/.test(form.pincode)) e.pincode = 'Enter a valid 6-digit pincode';
    return e;
  };

  const loadRazorpay = (): Promise<boolean> =>
    new Promise((resolve) => {
      if (typeof window.Razorpay !== 'undefined') return resolve(true);
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handlePayment = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setLoading(true);

    try {
      const loaded = await loadRazorpay();
      if (!loaded) throw new Error('Razorpay SDK failed to load.');

      const res = await fetch('/api/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: price * 100, productId, productName }),
      });

      if (!res.ok) throw new Error('Order creation failed.');
      const data = await res.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: price * 100,
        currency: 'INR',
        name: 'Remotes',
        description: productName,
        order_id: data.orderId,
        prefill: { name: form.name, contact: form.phone },
        theme: { color: '#111111' },
        handler: () => {
          setPaid(true);
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (paid) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center mb-6">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold text-black">Payment Successful</h2>
        <p className="mt-3 text-sm text-gray-500 max-w-xs">
          Thank you, {form.name}. Your order for <strong>{productName}</strong> has been placed and will be delivered to your address.
        </p>
        <button onClick={() => router.push('/')} className="btn-outline mt-8">
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-site px-6 py-16">
      <div className="max-w-lg mx-auto">
        <a href="/" className="text-xs text-gray-400 hover:text-black transition-colors mb-8 inline-block">&larr; Back to products</a>

        <p className="section-label mb-3">Checkout</p>
        <h1 className="text-2xl font-semibold text-black mb-8">Complete your order</h1>

        {/* Order summary */}
        <div className="border border-gray-100 p-5 mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-black">{productName}</p>
            <p className="text-xs text-gray-400 mt-0.5">1 item</p>
          </div>
          <p className="text-lg font-semibold text-black">₹{price.toLocaleString('en-IN')}</p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Full Name</label>
            <input
              type="text"
              placeholder="Rahul Sharma"
              className="input-field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Mobile Number</label>
            <input
              type="tel"
              placeholder="9876543210"
              maxLength={10}
              className="input-field"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })}
            />
            {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Delivery Address</label>
            <textarea
              placeholder="Flat no., street, area, city"
              rows={3}
              className="input-field resize-none"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
            {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Pincode</label>
            <input
              type="text"
              placeholder="400001"
              maxLength={6}
              className="input-field"
              value={form.pincode}
              onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, '') })}
            />
            {errors.pincode && <p className="text-xs text-red-500 mt-1">{errors.pincode}</p>}
          </div>
        </div>

        <button
          onClick={handlePayment}
          disabled={loading}
          className="btn-primary w-full mt-8 py-4 text-sm disabled:opacity-50"
        >
          {loading ? 'Processing...' : `Pay ₹${price.toLocaleString('en-IN')}`}
        </button>

        <p className="mt-4 text-center text-xs text-gray-400">Secured by Razorpay &middot; 256-bit SSL encrypted</p>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-sm text-gray-400">Loading checkout...</p>
      </div>
    }>
      <CheckoutForm />
    </Suspense>
  );
}
