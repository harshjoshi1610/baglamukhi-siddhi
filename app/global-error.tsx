"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global application crash:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, -apple-system, sans-serif",
          backgroundColor: "#fff8e1",
          color: "#3a2418",
        }}
      >
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              maxWidth: "520px",
              width: "100%",
              background: "white",
              padding: "40px",
              borderRadius: "16px",
              textAlign: "center",
              border: "1px solid rgba(184, 134, 11, 0.3)",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "#fdf6e3",
                color: "#7a1f2b",
                fontSize: "24px",
                fontWeight: "bold",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "16px",
              }}
            >
              500
            </div>
            <h1
              style={{
                color: "#7a1f2b",
                fontSize: "24px",
                margin: "0 0 8px 0",
              }}
            >
              Maa Baglamukhi Siddhi
            </h1>
            <h2
              style={{
                color: "#7a1f2b",
                fontSize: "18px",
                margin: "0 0 16px 0",
                fontWeight: "600",
              }}
            >
              Application Error
            </h2>
            <p
              style={{
                fontSize: "14px",
                lineHeight: "1.6",
                opacity: 0.85,
                marginBottom: "24px",
              }}
            >
              An unexpected system error occurred. Please try reloading or returning to the homepage.
            </p>
            <div
              style={{
                display: "flex",
                gap: "12px",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={() => reset()}
                style={{
                  backgroundColor: "#7a1f2b",
                  color: "white",
                  border: "none",
                  padding: "10px 24px",
                  borderRadius: "9999px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Try Again
              </button>
              <Link
                href="/"
                style={{
                  backgroundColor: "#b8860b",
                  color: "white",
                  textDecoration: "none",
                  padding: "10px 24px",
                  borderRadius: "9999px",
                  fontWeight: "600",
                  fontSize: "14px",
                  display: "inline-block",
                }}
              >
                Go to Homepage
              </Link>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
