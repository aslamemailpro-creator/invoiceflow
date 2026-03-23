import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "7 Proven Ways to Get Paid Faster as a Freelancer",
  description:
    "Tired of chasing payments? Learn 7 proven strategies freelancers use to get paid on time, every time. Improve your cash flow today.",
  keywords:
    "get paid faster, freelancer payment tips, late payments freelance, invoice payment",
};

export default function BlogPost() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-10">
        <p className="text-sm text-primary font-medium mb-2">
          Cash Flow Tips
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
          7 Proven Ways to Get Paid Faster as a Freelancer
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Late payments are the #1 cash flow killer for freelancers. Here&apos;s
          how to fix that.
        </p>
        <div className="mt-4 text-sm text-gray-500">
          Last updated: March 2026 · 6 min read
        </div>
      </header>

      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-gray-700 leading-relaxed">
          According to a recent survey, <strong>58% of freelancers</strong>{" "}
          have experienced late payments. The average freelancer waits 30+ days
          to get paid for completed work. But it doesn&apos;t have to be this way.
          Here are 7 strategies that actually work.
        </p>

        {[
          {
            num: "1",
            title: "Use Shorter Payment Terms",
            content:
              "Instead of \"Net 30\" (30 days), try \"Net 15\" or even \"Net 7.\" Studies show that shorter payment terms lead to faster payments without hurting client relationships. Most clients pay based on the deadline you set — so set a shorter one.",
          },
          {
            num: "2",
            title: "Send Invoices Immediately After Delivery",
            content:
              "Don't batch your invoices at the end of the month. Send them the moment you deliver the work, while your value is fresh in the client's mind. Every day you delay sending the invoice is a day added to your payment timeline.",
          },
          {
            num: "3",
            title: "Make Your Invoices Crystal Clear",
            content:
              "Confusing invoices cause delays. Clients need to approve them internally, and unclear line items create questions. Use specific descriptions (\"Website redesign — 5 pages\" vs. \"design work\"), include your payment details prominently, and always attach a professional PDF.",
          },
          {
            num: "4",
            title: "Offer Multiple Payment Methods",
            content:
              "The easier you make it to pay, the faster you'll get paid. Accept bank transfers, credit cards, PayPal, and even crypto if your clients prefer it. Include clear payment instructions on every invoice.",
          },
          {
            num: "5",
            title: "Request a Deposit Upfront",
            content:
              "For larger projects, ask for 25-50% upfront before starting work. This protects you from non-payment, improves cash flow, and signals that you run a professional operation. Most serious clients expect this.",
          },
          {
            num: "6",
            title: "Send Polite Reminders Before the Due Date",
            content:
              "Don't wait until an invoice is overdue to follow up. Send a friendly reminder 3 days before the due date: \"Hi [Name], just a quick reminder that invoice #123 is due on [date]. Let me know if you have any questions!\" This simple step can reduce late payments by 30%.",
          },
          {
            num: "7",
            title: "Use Professional Invoicing Tools",
            content:
              "Spreadsheet invoices scream \"amateur.\" Professional invoicing tools create clean PDFs, auto-calculate totals and taxes, track payment status, and send reminders. The professionalism alone can speed up payments — clients take you more seriously when your invoices look like they came from a real business.",
          },
        ].map((tip) => (
          <div key={tip.num} className="mt-8">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
              <span className="bg-primary text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0">
                {tip.num}
              </span>
              {tip.title}
            </h2>
            <p className="mt-3 text-gray-700 leading-relaxed pl-11">
              {tip.content}
            </p>
          </div>
        ))}

        <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
          The Bottom Line
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Getting paid faster isn&apos;t about being pushy — it&apos;s about being
          professional. Clear invoices, short payment terms, and polite
          follow-ups will transform your cash flow. Start with one or two of
          these tips today, and you&apos;ll notice the difference within a month.
        </p>

        <div className="mt-12 bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Start getting paid faster today
          </h2>
          <p className="mt-2 text-gray-600">
            Create professional invoices in 60 seconds. Free, no signup
            required.
          </p>
          <Link
            href="/try"
            className="mt-6 inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
          >
            Create Your Invoice — Free
          </Link>
        </div>
      </div>
    </article>
  );
}
