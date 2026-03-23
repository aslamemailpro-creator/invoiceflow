"use client";

import { useState } from "react";
import Link from "next/link";
import { Invoice, InvoiceItem } from "@/types/invoice";
import { generateInvoicePDF } from "@/lib/pdf";

export default function TryFreePage() {
  const emptyItem: InvoiceItem = {
    description: "",
    quantity: 1,
    unitPrice: 0,
  };

  const [invoice, setInvoice] = useState<Invoice>({
    invoice_number: `INV-${Date.now().toString().slice(-6)}`,
    date: new Date().toISOString().split("T")[0],
    due_date: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
    from_name: "",
    from_email: "",
    from_address: "",
    to_name: "",
    to_email: "",
    to_address: "",
    items: [{ ...emptyItem }],
    notes: "",
    tax_rate: 0,
    currency: "$",
    status: "draft",
  });
  const [downloaded, setDownloaded] = useState(false);
  const [email, setEmail] = useState("");
  const [emailCaptured, setEmailCaptured] = useState(false);

  function updateField(field: keyof Invoice, value: string | number) {
    setInvoice((prev) => ({ ...prev, [field]: value }));
  }

  function updateItem(
    index: number,
    field: keyof InvoiceItem,
    value: string | number
  ) {
    const newItems = [...invoice.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setInvoice((prev) => ({ ...prev, items: newItems }));
  }

  function addItem() {
    setInvoice((prev) => ({
      ...prev,
      items: [...prev.items, { description: "", quantity: 1, unitPrice: 0 }],
    }));
  }

  function removeItem(index: number) {
    if (invoice.items.length === 1) return;
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  }

  const subtotal = invoice.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
  const tax = subtotal * (invoice.tax_rate / 100);
  const total = subtotal + tax;

  async function handleDownload() {
    if (!emailCaptured && email) {
      fetch("/api/collect-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "try-page" }),
      });
      setEmailCaptured(true);
    }
    const doc = generateInvoicePDF(invoice);
    doc.save(`${invoice.invoice_number}.pdf`);
    setDownloaded(true);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <svg
                className="w-7 h-7 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                />
              </svg>
              <span className="text-lg font-bold text-gray-900">
                InvoiceFlow
              </span>
            </Link>
            <div className="flex gap-3 items-center">
              <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full font-medium">
                No signup required
              </span>
              <Link
                href="/auth/signup"
                className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
              >
                Save & create account
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Create your invoice — no signup needed
          </h1>
          <p className="mt-2 text-gray-600">
            Fill in the details below and download your PDF instantly.
            <Link
              href="/auth/signup"
              className="text-primary font-medium hover:underline ml-1"
            >
              Sign up to save and track invoices.
            </Link>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
              From (Your Details)
            </h2>
            <div className="space-y-3">
              <input
                placeholder="Your name / Business name"
                value={invoice.from_name}
                onChange={(e) => updateField("from_name", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <input
                placeholder="your@email.com"
                type="email"
                value={invoice.from_email}
                onChange={(e) => updateField("from_email", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <textarea
                placeholder="Your address"
                rows={2}
                value={invoice.from_address}
                onChange={(e) => updateField("from_address", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
              Bill To (Client)
            </h2>
            <div className="space-y-3">
              <input
                placeholder="Client name / Business"
                value={invoice.to_name}
                onChange={(e) => updateField("to_name", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <input
                placeholder="client@email.com"
                type="email"
                value={invoice.to_email}
                onChange={(e) => updateField("to_email", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <textarea
                placeholder="Client address"
                rows={2}
                value={invoice.to_address}
                onChange={(e) => updateField("to_address", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 mt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Invoice #
              </label>
              <input
                value={invoice.invoice_number}
                onChange={(e) => updateField("invoice_number", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Date
              </label>
              <input
                type="date"
                value={invoice.date}
                onChange={(e) => updateField("date", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={invoice.due_date}
                onChange={(e) => updateField("due_date", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Currency
              </label>
              <select
                value={invoice.currency}
                onChange={(e) => updateField("currency", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              >
                <option value="$">USD ($)</option>
                <option value="€">EUR (€)</option>
                <option value="£">GBP (£)</option>
                <option value="¥">JPY (¥)</option>
              </select>
            </div>
          </div>

          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
            Items
          </h3>
          <div className="space-y-3">
            {invoice.items.map((item, index) => (
              <div key={index} className="flex gap-3 items-start">
                <input
                  placeholder="Description"
                  value={item.description}
                  onChange={(e) =>
                    updateItem(index, "description", e.target.value)
                  }
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                />
                <input
                  type="number"
                  min="1"
                  placeholder="Qty"
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(index, "quantity", Number(e.target.value))
                  }
                  className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Price"
                  value={item.unitPrice || ""}
                  onChange={(e) =>
                    updateItem(index, "unitPrice", Number(e.target.value))
                  }
                  className="w-28 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                />
                <span className="py-2 text-sm text-gray-600 w-24 text-right">
                  {invoice.currency}
                  {(item.quantity * item.unitPrice).toFixed(2)}
                </span>
                <button
                  onClick={() => removeItem(index)}
                  className="p-2 text-gray-400 hover:text-red-500"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={addItem}
            className="mt-3 text-sm text-primary font-medium hover:text-primary-dark flex items-center gap-1"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
            Add Item
          </button>

          <div className="mt-6 border-t border-gray-200 pt-4">
            <div className="flex justify-end">
              <div className="w-64 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span>
                    {invoice.currency}
                    {subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm items-center gap-2">
                  <span className="text-gray-500">Tax (%)</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={invoice.tax_rate || ""}
                    onChange={(e) =>
                      updateField("tax_rate", Number(e.target.value))
                    }
                    className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-right focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                  <span className="w-24 text-right">
                    {invoice.currency}
                    {tax.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-2">
                  <span>Total</span>
                  <span className="text-primary">
                    {invoice.currency}
                    {total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 mt-6">
          <label className="block text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
            Notes
          </label>
          <textarea
            placeholder="Payment terms, bank details, thank you note..."
            rows={3}
            value={invoice.notes}
            onChange={(e) => updateField("notes", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
          />
        </div>

        <div className="mt-8 text-center">
          <div className="max-w-md mx-auto flex gap-2 mb-4">
            <input
              type="email"
              placeholder="your@email.com (optional, for invoice tips)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
            <button
              onClick={handleDownload}
              className="bg-primary text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25 whitespace-nowrap"
            >
              Download PDF
            </button>
          </div>
          <p className="text-xs text-gray-400">
            We&apos;ll send you invoicing tips. Unsubscribe anytime.
          </p>
          {downloaded && (
            <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-6 max-w-lg mx-auto">
              <p className="text-green-800 font-semibold">
                Invoice downloaded!
              </p>
              <p className="text-green-700 text-sm mt-1">
                Want to save, track, and manage all your invoices?
              </p>
              <Link
                href="/auth/signup"
                className="mt-3 inline-block bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-dark transition-colors"
              >
                Create free account — Save your invoices
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
