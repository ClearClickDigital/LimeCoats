"use client";

import { useState } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CornerButton } from "./CornerButton";
import { SectionLabel } from "./Brand";
import { Reveal } from "./Reveal";
import { PageBanner } from "./PageBanner";
import { contact, finishes } from "@/lib/site-content";
import { MapPin, Mail, Phone, Instagram, User } from "lucide-react";
import Link from "next/link";

const VISIT_IMAGE = "/assets/about-us-1.webp";

function VisitSection() {
  const [paused, setPaused] = useState(false);
  const hasVideo = false; // contact.mp4 not present

  return (
    <section className="bg-background py-16 md:py-20">
      <div className="site-container">
        <div className="grid gap-0 overflow-hidden rounded-2xl md:grid-cols-[65%_35%] md:h-[32rem]">
          <div className="relative aspect-video md:aspect-auto md:h-full bg-sand">
            {hasVideo ? (
              <video
                src="/videos/contact.mp4"
                poster="/assets/about-us-1.webp"
                muted
                loop
                autoPlay={!paused}
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="relative h-full w-full">
                <img
                  src={VISIT_IMAGE}
                  alt="Experience centre placeholder"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-cream">
                  Placeholder — video pending
                </span>
              </div>
            )}
            {hasVideo && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-cream"
                aria-label={paused ? "Play video" : "Pause video"}
              >
                {paused ? "▶" : "⏸"}
              </button>
            )}
          </div>
          <div className="relative flex flex-col justify-center overflow-hidden bg-[#a58765] px-6 pb-36 pt-14 text-cream md:px-10 md:py-10">
            <svg
              viewBox="0 0 260 130"
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-[130px] w-[260px] fill-none stroke-[#f3ead5] stroke-[1.5] opacity-50"
            >
              <path d="M20 0C70 55 120 100 170 85S225 45 260 38M55 0c38 42 78 72 112 62s55-38 93-40M95 0c28 26 55 42 78 35s50-27 87-25" />
              <circle cx="236" cy="96" r="14" fill="#f3ead5" stroke="none" opacity="0.45" />
            </svg>
            <svg
              viewBox="0 0 210 170"
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-3.5 h-[130px] w-[160px] fill-none stroke-[#f3ead5] stroke-[1.5] opacity-40 md:h-[170px] md:w-[210px]"
            >
              <path d="M10 170V100a90 90 0 0 1 180 0v70M28 170V101a72 72 0 0 1 144 0v69M46 170V102a54 54 0 0 1 108 0v68" />
              <path d="M100 70l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" />
              <circle cx="192" cy="166" r="34" fill="#f3ead5" stroke="none" opacity="0.35" />
            </svg>

            <div className="relative">
              <h2 className="font-display text-[clamp(2rem,3.5vw,2.75rem)] font-light leading-tight">
                Come and visit
              </h2>
              <p className="mt-4 max-w-[34ch] text-base leading-relaxed text-cream/90">
                Drop into our experience centre in Andheri to see and touch the finishes in person.
              </p>
              <div className="mt-8">
                <CornerButton
                  size="compact"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    contact.addressLines.join(" "),
                  )}`}
                  className="drop-shadow-[0_2px_4px_rgb(0_0_0/0.35)]"
                >
                  Get directions
                </CornerButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactDetails() {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <MapPin size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-olive-deep" />
        <address className="text-base leading-snug text-foreground not-italic">
          {contact.addressLines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </address>
      </div>
      <div className="flex items-start gap-4">
        <Phone size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-olive-deep" />
        <div>
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-olive-deep">
            Speak to
          </p>
          <p className="mt-1 text-base text-foreground">{contact.person}</p>
          <a
            href={contact.phoneHref}
            className="mt-1 block text-base text-olive-deep underline-offset-4 hover:underline"
          >
            {contact.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="flex items-start gap-4">
        <Mail size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-olive-deep" />
        <div>
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-olive-deep">
            Write to
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-1 block text-base text-foreground underline-offset-4 hover:underline"
          >
            {contact.email}
          </a>
        </div>
      </div>
      <div className="flex items-start gap-4">
        <Instagram size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-olive-deep" />
        <div>
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-olive-deep">
            Instagram
          </p>
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block text-base text-foreground underline-offset-4 hover:underline"
          >
            {contact.instagramHandle}
          </a>
        </div>
      </div>
      <div className="mt-8 space-y-2">
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-olive-deep">
          What happens next
        </p>
        <ol className="space-y-1 text-sm text-foreground">
          <li>01 Tell us about your space.</li>
          <li>02 We discuss finishes and see samples.</li>
          <li>03 We plan the work with you.</li>
        </ol>
      </div>
    </div>
  );
}

function EnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    details: "",
  });
  const [errors, setErrors] = useState<{ name?: string; email?: string; details?: string }>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const validate = () => {
    const next: { name?: string; email?: string; details?: string } = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    if (!form.details.trim()) next.details = "Project details are required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((p) => ({ ...p, [field]: e.target.value }));
    if (errors[field as keyof typeof errors]) setErrors((p) => ({ ...p, [field as keyof typeof errors]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", interest: "", details: "" });
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <div className="rounded-2xl bg-sand p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-[0.7rem] uppercase tracking-[0.24em] text-olive-deep mb-1">
              Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={handleChange("name")}
              className="w-full rounded border border-olive/30 bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-olive-soft"
              placeholder="Your name"
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-[0.7rem] uppercase tracking-[0.24em] text-olive-deep mb-1">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={handleChange("email")}
              className="w-full rounded border border-olive/30 bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-olive-soft"
              placeholder="you@example.com"
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-[0.7rem] uppercase tracking-[0.24em] text-olive-deep mb-1">
              Phone
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={handleChange("phone")}
              className="w-full rounded border border-olive/30 bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-olive-soft"
              placeholder="+91 98765 43210"
            />
          </div>
          <div>
            <label className="block text-[0.7rem] uppercase tracking-[0.24em] text-olive-deep mb-1">
              Interested in
            </label>
            <select
              value={form.interest}
              onChange={handleChange("interest")}
              className="w-full rounded border border-olive/30 bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-olive-soft"
            >
              <option value="">Select a finish</option>
              {finishes.map((f) => (
                <option key={f.name} value={f.name}>
                  {f.name}
                </option>
              ))}
              <option value="Not sure yet">Not sure yet</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-[0.7rem] uppercase tracking-[0.24em] text-olive-deep mb-1">
            Project details
          </label>
          <textarea
            value={form.details}
            onChange={handleChange("details")}
            rows={4}
            className="w-full rounded border border-olive/30 bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-olive-soft"
            placeholder="Tell us about your space"
          />
          {errors.details && <p className="mt-1 text-xs text-red-500">{errors.details}</p>}
        </div>
        <div className="pt-2">
          {status === "success" ? (
            <p className="text-sm text-olive-deep">
              Thank you! We'll be in touch soon. You can also email us at {contact.email}.
            </p>
          ) : (
            <>
              <CornerButton type="submit" disabled={status === "submitting"}>
                {status === "submitting" ? "Sending..." : "Send enquiry"}
              </CornerButton>
              {status === "error" && (
                <p className="mt-2 text-xs text-red-500">{errorMsg}</p>
              )}
            </>
          )}
        </div>
      </form>
    </div>
  );
}

export function ContactPage() {
  return (
    <>
      <SiteHeader solid />
      <main id="contact-page">
        <PageBanner
          label="Contact"
          heading={
            <>
              Get in <em className="text-olive-soft">touch</em>
            </>
          }
          paragraph="Visit our experience centre in Andheri, or send us an enquiry about your walls."
          image="/assets/about-us-1.webp"
          imagePosition="right center"
        />
        <VisitSection />
        <section className="bg-background py-16 md:py-20" id="enquiry">
          <div className="site-container">
            <Reveal className="text-center">
              <div className="flex justify-center text-olive-deep">
                <SectionLabel index="">Contact</SectionLabel>
              </div>
              <h2 className="mt-6 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-tight">
                Let's talk about your walls
              </h2>
              <div className="mx-auto mt-4 h-px w-12 bg-olive-deep" />
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                A single feature wall or a whole home, we'd love to hear from you.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-12 lg:grid-cols-2">
              <ContactDetails />
              <EnquiryForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter hideContactBlock />
    </>
  );
}
