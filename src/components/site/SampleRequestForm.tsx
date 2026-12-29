"use client";

import { useEffect, useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export function SampleRequestForm({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", consent: false });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  // Pause Lenis (and native scroll) while the popup is open; restore on close.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/sample-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, consent: form.consent }),
      });
      const data = await res.json().catch(() => ({ ok: false, error: "Unknown error." }));
      if (!res.ok || !data.ok) {
        setStatus("error");
        setError(data.error ?? "Could not send the request.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Could not send the request. Please check your connection and try again.");
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Request a sample"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-background p-6 text-foreground shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl">Request a sample</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="px-2 text-sm uppercase tracking-[0.2em]">
            Close
          </button>
        </div>

        {status === "success" ? (
          <div className="mt-6">
            <p className="text-sm">Thanks — your request was sent. We will be in touch.</p>
            <button type="button" onClick={onClose} className="mt-6 text-sm uppercase tracking-[0.2em] underline">
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="block text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="sr-name">
                Name
              </label>
              <input
                id="sr-name"
                required
                value={form.name}
                onChange={set("name")}
                className="mt-1 w-full rounded-md border border-olive/30 px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="sr-email">
                Email
              </label>
              <input
                id="sr-email"
                type="email"
                required
                value={form.email}
                onChange={set("email")}
                className="mt-1 w-full rounded-md border border-olive/30 px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="sr-phone">
                Phone
              </label>
              <input
                id="sr-phone"
                type="tel"
                required
                value={form.phone}
                onChange={set("phone")}
                className="mt-1 w-full rounded-md border border-olive/30 px-3 py-2"
              />
            </div>
            <label className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                required
                checked={form.consent}
                onChange={(e) => setForm((p) => ({ ...p, consent: e.target.checked }))}
                className="mt-1"
              />
              <span>I agree to be contacted about this sample request.</span>
            </label>

            {status === "error" && <p className="text-sm text-red-600">{error}</p>}
            {status === "sending" && <p className="text-sm text-muted-foreground">Sending…</p>}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-md bg-ink px-4 py-3 text-sm text-cream disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send request"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}