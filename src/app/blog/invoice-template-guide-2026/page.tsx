import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Best Free Invoice Templates for 2026 — Download & Use Instantly",
  description:
    "Find the best free invoice templates for freelancers in 2026. Compare PDF, Excel, and online invoice templates. Download and customize instantly.",
  keywords:
    "invoice template, free invoice template, invoice template 2026, PDF invoice template",
};

export default function BlogPost() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-10">
        <p className="text-sm text-primary font-medium mb-2">Templates</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
          Best Free Invoice Templates for 2026
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Stop googling &ldquo;free invoice template.&rdquo; Here&apos;s everything you
          need to know about choosing the right one.
        </p>
        <div className="mt-4 text-sm text-gray-500">
          Last updated: March 2026 · 4 min read
        </div>
      </header>

      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-gray-700 leading-relaxed">
          Every freelancer needs a good invoice template. But with hundreds of
          options online, it&apos;s hard to know which one to pick. We&apos;ve compared
          the most popular approaches so you don&apos;t have to.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Invoice Template Options Compared
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-900">
                  Method
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-900">
                  Pros
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-900">
                  Cons
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-4 py-3 font-medium">Word/Google Docs</td>
                <td className="px-4 py-3 text-gray-600">Free, flexible</td>
                <td className="px-4 py-3 text-gray-600">
                  Manual, looks unprofessional, easy to make mistakes
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Excel/Sheets</td>
                <td className="px-4 py-3 text-gray-600">
                  Auto-calculations
                </td>
                <td className="px-4 py-3 text-gray-600">
                  Ugly output, hard to format, not a real invoice
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">
                  Accounting Software
                </td>
                <td className="px-4 py-3 text-gray-600">
                  Full features, tax reports
                </td>
                <td className="px-4 py-3 text-gray-600">
                  Expensive ($15-50/mo), complex, overkill for freelancers
                </td>
              </tr>
              <tr className="bg-primary/5">
                <td className="px-4 py-3 font-medium text-primary">
                  Online Invoice Generator
                </td>
                <td className="px-4 py-3 text-gray-600">
                  Fast, professional PDFs, tracking, free tiers
                </td>
                <td className="px-4 py-3 text-gray-600">
                  May need account for full features
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          What Makes a Great Invoice Template?
        </h2>
        <ul className="space-y-3 text-gray-700">
          <li className="flex gap-3">
            <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
            <span><strong>Clean, professional design</strong> — First impressions matter. Your invoice reflects your business.</span>
          </li>
          <li className="flex gap-3">
            <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
            <span><strong>All required fields</strong> — Invoice number, dates, itemized lines, totals, payment info.</span>
          </li>
          <li className="flex gap-3">
            <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
            <span><strong>PDF output</strong> — Always send invoices as PDF. Word docs can be edited and look different on different computers.</span>
          </li>
          <li className="flex gap-3">
            <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
            <span><strong>Easy to customize</strong> — Add your logo, change colors, adjust currency.</span>
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Our Recommendation
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Skip the templates. Use an online invoice generator that creates
          professional PDFs automatically. You fill in the details, it handles
          the formatting. No design skills needed, no manual calculations, no
          fussing with margins in Word.
        </p>

        <div className="mt-12 bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Better than a template — create invoices instantly
          </h2>
          <p className="mt-2 text-gray-600">
            Professional PDF invoices in 60 seconds. No template to download or
            format.
          </p>
          <Link
            href="/try"
            className="mt-6 inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
          >
            Try InvoiceFlow — Free
          </Link>
        </div>
      </div>
    </article>
  );
}
