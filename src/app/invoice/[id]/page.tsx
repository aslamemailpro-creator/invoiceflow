"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Invoice, InvoiceItem } from "@/types/invoice";
import { generateInvoicePDF } from "@/lib/pdf";

const emptyItem: InvoiceItem = { description: "", quantity: 1, unitPrice: 0 };

export default function EditInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isPro, setIsPro] = useState(false);

  const [invoice, setInvoice] = useState<Invoice>({
    invoice_number: "",
    date: "",
    due_date: "",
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

  useEffect(() => {
    async function loadInvoice() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth/login");
        return;
      }

      const { data } = await supabase
        .from("invoices")
        .select("*")
        .eq("id", id)
        .eq("user_id", user.id)
        .single();

      if (!data) {
        router.push("/dashboard");
        return;
      }

      setInvoice(data as Invoice);

      const { data: profile } = await supabase
        .from("profiles")
        .select("is_pro")
        .eq("id", user.id)
        .single();
      setIsPro(profile?.is_pro || false);

      setLoading(false);
    }
    loadInvoice();
  }, [id, router]);

  function updateField(field: keyof Invoice, value: string | number) {
    setInvoice((prev) => ({ ...prev, [field]: value }));
  }

  function updateItem(index: number, field: keyof InvoiceItem, value: string | number) {
    const newItems = [...invoice.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setInvoice((prev) => ({ ...prev, items: newItems }));
  }

  function addItem() {
    setInvoice((prev) => ({ ...prev, items: [...prev.items, { ...emptyItem }] }));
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

  async function handleSave() {
    setSaving(true);
    const { error } = await supabase
      .from("invoices")
      .update({
        invoice_number: invoice.invoice_number,
        date: invoice.date,
        due_date: invoice.due_date,
        from_name: invoice.from_name,
        from_email: invoice.from_email,
        from_address: invoice.from_address,
        to_name: invoice.to_name,
        to_email: invoice.to_email,
        to_address: invoice.to_address,
        items: invoice.items,
        notes: invoice.notes,
        tax_rate: invoice.tax_rate,
        currency: invoice.currency,
        status: invoice.status,
      })
      .eq("id", id);

    if (error) {
      alert("Error saving: " + error.message);
      setSaving(false);
    } else {
      router.push("/dashboard");
    }
  }

  function handleDownloadPDF() {
    const doc = generateInvoicePDF(invoice, { isPro });
    doc.save(`${invoice.invoice_number}.pdf`);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="text-gray-500 hover:text-gray-700"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                  />
                </svg>
              </Link>
              <h1 className="text-lg font-bold text-gray-900">
                Edit {invoice.invoice_number}
              </h1>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleDownloadPDF}
                className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-1"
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
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                  />
                </svg>
                Download PDF
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
              From
            </h2>
            <div className="space-y-3">
              <input
                placeholder="Your name / Business"
                value={invoice.from_name}
                onChange={(e) => updateField("from_name", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <input
                placeholder="your@email.com"
                value={invoice.from_email}
                onChange={(e) => updateField("from_email", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <textarea
                placeholder="Address"
                rows={2}
                value={invoice.from_address}
                onChange={(e) => updateField("from_address", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">
              Bill To
            </h2>
            <div className="space-y-3">
              <input
                placeholder="Client name"
                value={invoice.to_name}
                onChange={(e) => updateField("to_name", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
              <input
                placeholder="client@email.com"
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
            placeholder="Payment terms, bank details..."
            rows={3}
            value={invoice.notes}
            onChange={(e) => updateField("notes", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
          />
        </div>
      </main>
    </div>
  );
}
