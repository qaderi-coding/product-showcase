"use client";

import { useState } from "react";
import type { Translations } from "@/lib/i18n";

interface InquiryFormProps {
  productName: string;
  productSlug: string;
  t: Translations;
}

export default function InquiryForm({ productName, productSlug, t }: InquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [form, setForm] = useState({ name: "", company: "", email: "", quantity: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, productName, productSlug }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-green-50 border border-green-200 rounded-card p-8 text-center animate-fade-up">
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">✅</div>
        <p className="text-green-800 font-semibold text-base">{t.inquiry.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs font-semibold text-text-base mb-1.5 uppercase tracking-wide">{t.inquiry.name} *</span>
          <input type="text" name="name" required value={form.name} onChange={handleChange} className="input-field" placeholder="Ahmad Karimi" />
        </label>
        <label className="block">
          <span className="block text-xs font-semibold text-text-base mb-1.5 uppercase tracking-wide">{t.inquiry.company} *</span>
          <input type="text" name="company" required value={form.company} onChange={handleChange} className="input-field" placeholder="Karimi Trading Co." />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs font-semibold text-text-base mb-1.5 uppercase tracking-wide">{t.inquiry.email} *</span>
          <input type="email" name="email" required value={form.email} onChange={handleChange} className="input-field" placeholder="ahmad@company.af" />
        </label>
        <label className="block">
          <span className="block text-xs font-semibold text-text-base mb-1.5 uppercase tracking-wide">{t.inquiry.quantity} *</span>
          <input type="number" name="quantity" required min="1" value={form.quantity} onChange={handleChange} className="input-field" placeholder="10" />
        </label>
      </div>

      <label className="block">
        <span className="block text-xs font-semibold text-text-base mb-1.5 uppercase tracking-wide">{t.inquiry.message}</span>
        <textarea name="message" rows={3} value={form.message} onChange={handleChange} className="input-field resize-none" placeholder="Any specific requirements..." />
      </label>

      {status === "error" && (
        <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-input px-4 py-2.5">{t.inquiry.error}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary w-full py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            {t.inquiry.submitting}
          </span>
        ) : t.inquiry.submit}
      </button>
    </form>
  );
}
