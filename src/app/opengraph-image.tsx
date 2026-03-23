import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "InvoiceFlow - Free Invoice Generator for Freelancers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              background: "rgba(255,255,255,0.2)",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
            }}
          >
            📄
          </div>
          <span
            style={{ fontSize: "36px", color: "white", fontWeight: "bold" }}
          >
            InvoiceFlow
          </span>
        </div>
        <div
          style={{
            fontSize: "56px",
            fontWeight: "bold",
            color: "white",
            textAlign: "center",
            lineHeight: 1.2,
            maxWidth: "800px",
          }}
        >
          Professional Invoices in 60 Seconds
        </div>
        <div
          style={{
            fontSize: "24px",
            color: "rgba(255,255,255,0.8)",
            marginTop: "24px",
            textAlign: "center",
          }}
        >
          Free invoice generator for freelancers · PDF download · No signup
          required
        </div>
      </div>
    ),
    { ...size }
  );
}
