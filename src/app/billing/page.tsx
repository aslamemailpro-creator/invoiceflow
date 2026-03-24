"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function BillingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isPro, setIsPro] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth/login");
        return;
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("is_pro")
        .eq("id", user.id)
        .single();
      setIsPro(profile?.is_pro || false);
    }
    checkAuth();
  }, [router]);

  async function handleUpgrade() {
    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/auth/login");
        return;
      }
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Error creating checkout session");
      }
    } catch {
      alert("Error creating checkout session");
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-16">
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
            <h1 className="text-lg font-bold text-gray-900">Billing</h1>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isPro ? (
          <div className="bg-white p-8 rounded-xl border border-gray-200 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-gray-900">
              You&apos;re on the Pro plan!
            </h2>
            <p className="mt-2 text-gray-600">
              You have access to all features including unlimited invoices.
            </p>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-xl border border-gray-200">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">
                Upgrade to Pro
              </h2>
              <p className="mt-2 text-gray-600">
                Unlock unlimited invoices and premium features.
              </p>
              <div className="mt-6">
                <span className="text-5xl font-bold text-gray-900">$9</span>
                <span className="text-gray-500">/month</span>
              </div>
            </div>

            <ul className="mt-8 space-y-3">
              {[
                "Unlimited invoices",
                "Custom logo on invoices",
                "Multiple currencies",
                "Priority support",
                "Invoice reminders",
                "Analytics dashboard",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-primary shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={handleUpgrade}
              disabled={loading}
              className="mt-8 w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors disabled:opacity-50"
            >
              {loading ? "Redirecting to checkout..." : "Upgrade Now — $9/month"}
            </button>
            <p className="mt-3 text-center text-xs text-gray-500">
              Secure payment via Stripe. Cancel anytime.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
