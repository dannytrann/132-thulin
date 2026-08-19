"use client";

import { useState, useTransition } from "react";
import { requestShowing } from "./actions";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (submitted) {
    return (
      <div style={{ background: "#f1ece0", padding: "56px 40px", borderRadius: 2, textAlign: "center" }}>
        <div style={{ fontFamily: "'Source Serif 4', serif", fontSize: 26, marginBottom: 12 }}>
          Thank you!
        </div>
        <div style={{ fontSize: 15, color: "#55503f" }}>
          Your request has been received. Danny will reach out shortly to confirm a time.
        </div>
      </div>
    );
  }

  return (
    <form
      action={(formData: FormData) => {
        setError(false);
        startTransition(async () => {
          const result = await requestShowing(formData);
          if (result.ok) setSubmitted(true);
          else setError(true);
        });
      }}
      style={{ display: "flex", flexDirection: "column", gap: 18, background: "#f1ece0", padding: 40, borderRadius: 2 }}
    >
      {error && (
        <div style={{ fontSize: 14, color: "#a13d2b" }}>
          Please include your name and either a phone number or email.
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <input
          required
          name="name"
          placeholder="Full name"
          style={inputStyle}
        />
        <input
          name="phone"
          placeholder="Phone"
          style={inputStyle}
        />
      </div>
      <input name="email" type="email" placeholder="Email" style={inputStyle} />
      <textarea
        name="message"
        placeholder="I'd like to schedule a showing for..."
        rows={4}
        style={{ ...inputStyle, resize: "vertical" }}
      />
      <button
        type="submit"
        disabled={isPending}
        style={{
          padding: 16,
          background: "#5f6b4f",
          color: "#fff",
          border: "none",
          borderRadius: 2,
          fontSize: 15,
          fontWeight: 600,
          cursor: isPending ? "default" : "pointer",
          fontFamily: "inherit",
          opacity: isPending ? 0.7 : 1,
        }}
      >
        {isPending ? "Sending..." : "Request a Showing"}
      </button>
    </form>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "14px 16px",
  border: "1px solid #ddd5c2",
  borderRadius: 2,
  fontSize: 15,
  fontFamily: "inherit",
  background: "#fff",
};
