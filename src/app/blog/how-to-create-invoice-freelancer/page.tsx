import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Create an Invoice as a Freelancer (2026 Guide)",
  description:
    "Learn how to create professional invoices as a freelancer. Step-by-step guide with free templates, tips to get paid faster, and common invoicing mistakes to avoid.",
  keywords:
    "freelance invoice, how to invoice clients, freelancer billing, invoice guide",
};

export default function BlogPost() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-10">
        <p className="text-sm text-primary font-medium mb-2">
          Freelancing Guide
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
          How to Create an Invoice as a Freelancer (2026 Guide)
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Everything you need to know about creating professional invoices that
          get you paid on time.
        </p>
        <div className="mt-4 text-sm text-gray-500">
          Last updated: March 2026 · 5 min read
        </div>
      </header>

      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-gray-700 leading-relaxed">
          As a freelancer, getting paid starts with sending a professional
          invoice. But many freelancers struggle with invoicing — they use messy
          Word documents, forget important details, or spend too much time on
          formatting. This guide shows you exactly how to create invoices that
          look professional and get you paid faster.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          What Every Invoice Must Include
        </h2>
        <ul className="space-y-2 text-gray-700">
          <li className="flex gap-2">
            <span className="text-primary font-bold">1.</span>
            <span>
              <strong>Your business details</strong> — Name, address, email, and
              phone number.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">2.</span>
            <span>
              <strong>Client details</strong> — The name and address of the
              person or company you&apos;re billing.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">3.</span>
            <span>
              <strong>Invoice number</strong> — A unique identifier for tracking
              (e.g., INV-001).
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">4.</span>
            <span>
              <strong>Date and due date</strong> — When the invoice was issued
              and when payment is expected.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">5.</span>
            <span>
              <strong>Itemized services</strong> — Each service with quantity,
              rate, and total.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">6.</span>
            <span>
              <strong>Total amount</strong> — Including any taxes.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold">7.</span>
            <span>
              <strong>Payment instructions</strong> — How you want to be paid
              (bank transfer, PayPal, etc).
            </span>
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          5 Tips to Get Paid Faster
        </h2>
        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900">
              1. Send invoices immediately
            </h3>
            <p className="text-gray-600 mt-1">
              Don&apos;t wait until the end of the month. Send the invoice as soon as
              the work is delivered.
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900">
              2. Set clear payment terms
            </h3>
            <p className="text-gray-600 mt-1">
              &ldquo;Net 15&rdquo; (15 days) or &ldquo;Net 30&rdquo; (30 days)
              are standard. Shorter terms = faster payment.
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900">
              3. Make it easy to pay
            </h3>
            <p className="text-gray-600 mt-1">
              Include multiple payment options and clear bank details.
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900">
              4. Follow up politely
            </h3>
            <p className="text-gray-600 mt-1">
              A friendly reminder 2-3 days before the due date works wonders.
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900">
              5. Use professional tools
            </h3>
            <p className="text-gray-600 mt-1">
              Ditch the spreadsheets. Tools like InvoiceFlow create professional
              PDFs in seconds and track payment status automatically.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Common Invoicing Mistakes to Avoid
        </h2>
        <ul className="space-y-2 text-gray-700 list-disc pl-5">
          <li>Forgetting to include a due date (clients will delay)</li>
          <li>Not numbering your invoices (makes tracking impossible)</li>
          <li>Vague descriptions (&ldquo;consulting&rdquo; vs. &ldquo;SEO audit — 5 pages analyzed&rdquo;)</li>
          <li>Sending invoices as Word docs (use PDF — it looks more professional)</li>
          <li>Not following up on overdue payments</li>
        </ul>

        {/* CTA */}
        <div className="mt-12 bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Create your first invoice in 60 seconds
          </h2>
          <p className="mt-2 text-gray-600">
            No signup required. Free PDF download.
          </p>
          <Link
            href="/try"
            className="mt-6 inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
          >
            Create Invoice — Free
          </Link>
        </div>
      </div>
    </article>
  );
}
