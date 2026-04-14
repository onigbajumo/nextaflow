"use client";

import { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import { SiStripe, SiPayloadcms } from "react-icons/si";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  planName: string;
  price: string;
  paymentLink: string; // USD direct payment link
  isNigeria: boolean;
}

export default function PaymentModal({
  isOpen,
  onClose,
  planName,
  price,
  paymentLink,
  isNigeria,
}: PaymentModalProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isNigeria) {
        // Paystack: initialize transaction → redirect to Paystack checkout
        const res = await fetch("/api/paystack/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            planName,
            customerName: form.name,
            customerEmail: form.email,
            customerPhone: form.phone,
            customerAddress: form.address,
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.url) {
          setError(data.error || "Something went wrong. Please try again.");
          return;
        }
        window.location.href = data.url;
      } else {
        // USD: capture lead details → send admin email → redirect to payment link
        const res = await fetch("/api/capture-lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            planName,
            customerName: form.name,
            customerEmail: form.email,
            customerPhone: form.phone,
            customerAddress: form.address,
            amount: price,
            paymentLink,
          }),
        });

        // Redirect even if email notification fails
        if (!res.ok) {
          // Still redirect to payment link — don't block the user
          window.location.href = paymentLink;
          return;
        }

        window.location.href = paymentLink;
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4 py-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#0d0d0d] border border-[#6366f1]/40 rounded-2xl w-full max-w-md p-8 relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
        >
          <IoCloseOutline size={24} />
        </button>

        {/* Header */}
        <div className="mb-5">
          <p className="text-[#6366f1] text-xs tracking-widest uppercase mb-1">
            {isNigeria ? "Pay with Paystack" : "Secure Checkout"}
          </p>
          <h2 className="text-xl font-[400] text-white">
            {planName} Plan —{" "}
            <span className="text-[var(--primary)]">{price}/mo</span>
          </h2>
        </div>

        {/* Gateway Badge */}
        <div className="flex items-center gap-2 mb-5 bg-white/5 rounded-xl px-4 py-3">
          {isNigeria ? (
            <>
              <SiPayloadcms size={16} className="text-[#00C3F7]" />
              <span className="text-gray-300 text-sm font-[300]">
                Secure payment via Paystack · NGN
              </span>
            </>
          ) : (
            <>
              <SiStripe size={18} className="text-[#635BFF]" />
              <span className="text-gray-300 text-sm font-[300]">
                Secure hosted checkout · USD
              </span>
            </>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-gray-400 text-sm font-[300] block mb-1">
              Full Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-[300] placeholder:text-gray-600 focus:outline-none focus:border-[#6366f1] transition"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm font-[300] block mb-1">
              Email Address <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-[300] placeholder:text-gray-600 focus:outline-none focus:border-[#6366f1] transition"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm font-[300] block mb-1">
              Phone Number <span className="text-red-400">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder={isNigeria ? "+234 800 000 0000" : "+1 000 000 0000"}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-[300] placeholder:text-gray-600 focus:outline-none focus:border-[#6366f1] transition"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm font-[300] block mb-1">
              Address <span className="text-red-400">*</span>
            </label>
            <textarea
              name="address"
              required
              value={form.address}
              onChange={handleChange}
              placeholder="Street, City, State, Country"
              rows={2}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-[300] placeholder:text-gray-600 focus:outline-none focus:border-[#6366f1] transition resize-none"
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm font-[300]">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#6366f1] hover:bg-[#6366f1]/80 disabled:opacity-60 disabled:cursor-not-allowed text-white py-3 rounded-xl text-sm font-[400] transition"
          >
            {loading
              ? "Redirecting to payment..."
              : `Proceed to ${isNigeria ? "Paystack" : "Checkout"}`}
          </button>
        </form>

        <p className="text-gray-500 text-xs font-[300] text-center mt-4">
          You&apos;ll be redirected to a secure checkout page. A confirmation
          email will be sent upon successful payment.
        </p>
      </div>
    </div>
  );
}
