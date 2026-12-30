"use client";

import { useState } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CornerButton } from "./CornerButton";
import { Reveal } from "./Reveal";
import { PageBanner } from "./PageBanner";
import { contact, finishes } from "@/lib/site-content";
import { MapPin, Mail, Phone, Instagram, MessageSquare, SwatchBook, CalendarCheck } from "lucide-react";
import Link from "next/link";

const VISIT_IMAGE = "/assets/about-us-1.webp";

function VisitSection() {
  const [paused, setPaused] = useState(false);
  const hasVideo = false; // contact.mp4 not present

  return (
    <section className="bg-background pb-8 pt-16 md:pb-10 md:pt-20">
      <div className="site-container">
        <div className="grid gap-0 overflow-hidden rounded-[28px] md:grid-cols-[65%_35%] md:h-[32rem]">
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

const steps = [
  { Icon: MessageSquare, text: "Tell us about your space." },
  { Icon: SwatchBook, text: "We discuss finishes and see samples." },
  { Icon: CalendarCheck, text: "We plan the work with you." },
];

function ContactWay({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-olive text-olive-deep">
        {icon}
      </span>
      <div className="min-w-0 break-words text-sm leading-snug text-foreground">{children}</div>
    </div>
  );
}

function ContactDetails() {
  const link = "underline-offset-4 hover:underline";
  return (
    <div className="min-w-0 self-center p-3 md:p-5">
      <span className="inline-block rounded-full border border-olive/30 bg-background px-3.5 py-1 text-xs text-olive-deep">
        Start your project
      </span>
      <h2 className="mt-5 font-display text-[clamp(2.25rem,4.6vw,3.5rem)] font-light leading-[1.08]">
        Let&rsquo;s talk about <em className="text-olive-deep">your walls</em>
      </h2>
      <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-muted-foreground">
        A single feature wall or a whole home, we&rsquo;d love to hear from you. Send us the form or
        reach us directly.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <ContactWay icon={<Phone size={18} strokeWidth={1.5} />}>
          {contact.person}
          <a href={contact.phoneHref} className={`block ${link}`}>{contact.phoneDisplay}</a>
        </ContactWay>
        <ContactWay icon={<Mail size={18} strokeWidth={1.5} />}>
          <a href={`mailto:${contact.email}`} className={link}>{contact.email}</a>
        </ContactWay>
        <ContactWay icon={<MapPin size={18} strokeWidth={1.5} />}>
          <address className="not-italic">{contact.addressLines.join(" ")}</address>
        </ContactWay>
        <ContactWay icon={<Instagram size={18} strokeWidth={1.5} />}>
          <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className={link}>
            {contact.instagramHandle}
          </a>
        </ContactWay>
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
    <div className="min-w-0 rounded-[20px] bg-ink p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1 block text-[0.7rem] uppercase tracking-[0.24em] text-olive-soft">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={handleChange("name")}
              className="w-full rounded-md border border-olive-soft/25 bg-cream/10 px-3 py-2.5 text-cream placeholder:text-cream/50 focus:outline-none focus:ring-2 focus:ring-olive-soft"
              placeholder="Your name"
            />
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-[0.7rem] uppercase tracking-[0.24em] text-olive-soft">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={handleChange("email")}
              className="w-full rounded-md border border-olive-soft/25 bg-cream/10 px-3 py-2.5 text-cream placeholder:text-cream/50 focus:outline-none focus:ring-2 focus:ring-olive-soft"
              placeholder="you@example.com"
            />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="mb-1 block text-[0.7rem] uppercase tracking-[0.24em] text-olive-soft">
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange("phone")}
              className="w-full rounded-md border border-olive-soft/25 bg-cream/10 px-3 py-2.5 text-cream placeholder:text-cream/50 focus:outline-none focus:ring-2 focus:ring-olive-soft"
              placeholder="+91 98765 43210"
            />
          </div>
          <div>
            <label htmlFor="interest" className="mb-1 block text-[0.7rem] uppercase tracking-[0.24em] text-olive-soft">
              Interested in
            </label>
            <select
              id="interest"
              value={form.interest}
              onChange={handleChange("interest")}
              className="w-full rounded-md border border-olive-soft/25 bg-cream/10 px-3 py-2.5 text-cream placeholder:text-cream/50 focus:outline-none focus:ring-2 focus:ring-olive-soft"
            >
              <option value="" className="bg-ink text-cream">Select a finish</option>
              {finishes.map((f) => (
                <option key={f.name} value={f.name} className="bg-ink text-cream">
                  {f.name}
                </option>
              ))}
              <option value="Not sure yet" className="bg-ink text-cream">Not sure yet</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="details" className="mb-1 block text-[0.7rem] uppercase tracking-[0.24em] text-olive-soft">
            Project details
          </label>
          <textarea
            id="details"
            value={form.details}
            onChange={handleChange("details")}
            rows={4}
            className="w-full rounded-md border border-olive-soft/25 bg-cream/10 px-3 py-2.5 text-cream placeholder:text-cream/50 focus:outline-none focus:ring-2 focus:ring-olive-soft"
            placeholder="Tell us about your space"
          />
          {errors.details && <p className="mt-1 text-xs text-red-400">{errors.details}</p>}
        </div>
        <div className="pt-2">
          {status === "success" ? (
            <p className="text-sm text-cream">
              Thank you! We'll be in touch soon. You can also email us at {contact.email}.
            </p>
          ) : (
            <>
              <div className="flex justify-end">
                <CornerButton type="submit" disabled={status === "submitting"} light className="text-cream">
                  {status === "submitting" ? "Sending..." : "Send enquiry"}
                </CornerButton>
              </div>
              {status === "error" && (
                <p className="mt-2 text-xs text-red-400">{errorMsg}</p>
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
      <SiteHeader />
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
    <section className="scroll-mt-24 bg-background pt-8 pb-16 md:pt-10 md:pb-20" id="enquiry">
      <div className="site-container">
        <div className="mx-auto max-w-6xl">
          <ol className="mb-4 grid gap-4 md:grid-cols-3">
            {steps.map(({ Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-3.5 rounded-[18px] bg-sand px-5 py-[1.125rem] text-[0.95rem] leading-snug text-foreground"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-olive bg-background text-olive-deep">
                  <Icon size={22} strokeWidth={1.4} aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ol>
          <Reveal>
            <div className="grid gap-8 rounded-[28px] bg-sand p-4 md:p-7 lg:grid-cols-[1.1fr_1fr]">
              <ContactDetails />
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
      </main>
      <SiteFooter />
    </>
  );
}
