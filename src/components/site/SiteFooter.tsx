"use client";

import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";
import { useSectionHref } from "@/lib/section-link";
import { contact, navLinks, socials } from "@/lib/site-content";
import { BrandMark } from "./Brand";
import { CornerButton } from "./CornerButton";
import { Reveal } from "./Reveal";

// Optimised copy of the original src/assets/cta-footer.webp (served from public/).
const ctaFooter = "/assets/cta-footer.webp";

function PinterestIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8.5 21.5 12 9.5" />
      <path d="M9.6 14.4c.7 1 1.8 1.6 3.1 1.6 3.4 0 5.8-2.8 5.8-6.4 0-3.5-2.8-6.1-6.4-6.1-4.1 0-6.6 2.8-6.6 6 0 1.6.7 3 1.9 3.6" />
    </svg>
  );
}

const dummyLinks = ["Catalogue", "Care guide", "Privacy"];

const Icon = ({ icon }: { icon: React.ReactNode }) => (
  <span className="text-olive-soft shrink-0 mt-0.5">{icon}</span>
);

export function SiteFooter({ hideContactBlock = false }: { hideContactBlock?: boolean } = {}) {
  const href = useSectionHref();
  type FormState = {
    name: string;
    email: string;
    phone: string;
    message: string;
  };
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = useCallback(() => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    if (!form.message.trim()) next.message = "Message is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }, [form]);

  const handleChange =
    (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((p) => ({ ...p, [field]: e.target.value }));
      if (errors[field])
        setErrors((p) => {
          const n = { ...p };
          delete n[field];
          return n;
        });
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "—"}\n\n${form.message}`;
    const href = `mailto:${contact.email}?subject=${encodeURIComponent(
      `Enquiry from ${form.name}`,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSubmitted(true);
  };

  return (
    <footer id="contact" className="overflow-hidden bg-ink text-cream">
      {!hideContactBlock && (
        <Reveal className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] gap-0">
          <div
            className="relative bg-cover bg-center"
            style={{ backgroundImage: `url(${ctaFooter})` }}
          >
            <div className="pointer-events-none absolute inset-0 bg-black/65" />
            <div className="relative pl-(--gutter) pr-6 md:pr-12 py-12 md:py-16 flex h-full flex-col">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.32em] text-olive-soft">
                Our Experience Centre
              </p>
              <h2 className="mt-6 font-display text-[clamp(2rem,3.5vw,3.25rem)] font-light leading-[0.95] tracking-[-0.015em] text-cream">
                Come and <em className="text-olive-soft">touch the walls.</em>
              </h2>
              <div className="mt-8 grid gap-8 md:grid-cols-2 md:max-w-3xl">
                <div className="flex flex-col gap-6">
                  <div className="flex items-start gap-4">
                    <Icon icon={<MapPin size={18} strokeWidth={1.5} />} />
                    <address className="text-base font-light leading-snug text-cream/90 not-italic">
                      {contact.addressLines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                  <div className="flex items-start gap-4">
                    <Icon icon={<Mail size={18} strokeWidth={1.5} />} />
                    <div>
                      <p className="text-[0.7rem] font-medium uppercase tracking-[0.32em] text-olive-soft">
                        Write to
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-1 block text-base text-cream/90 underline-offset-8 hover:underline not-italic"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Icon icon={<Phone size={18} strokeWidth={1.5} />} />
                  <div>
                    <p className="text-[0.7rem] font-medium uppercase tracking-[0.32em] text-olive-soft">
                      Speak to
                    </p>
                    <p className="mt-1 text-base font-light text-cream/90">{contact.person}</p>
                    <a
                      href={contact.phoneHref}
                      className="mt-1 block text-base text-olive-soft underline-offset-8 hover:underline"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-auto pt-12 lg:mb-0">
                <p className="text-base text-cream/90">Follow the craft</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <SocialLink
                    href={socials.facebook.href}
                    label={socials.facebook.label}
                    icon={<Facebook size={20} strokeWidth={1.5} />}
                    external
                  />
                  <SocialLink
                    href={socials.instagram.href}
                    label={socials.instagram.label}
                    icon={<Instagram size={20} strokeWidth={1.5} />}
                    external
                  />
                  <SocialLink
                    href={socials.linkedin.href}
                    label={socials.linkedin.label}
                    icon={<Linkedin size={20} strokeWidth={1.5} />}
                    external
                  />
                  <SocialLink
                    href={socials.pinterest.href}
                    label={socials.pinterest.label}
                    icon={<PinterestIcon />}
                    external
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center bg-ink pl-(--gutter) pr-(--gutter) lg:pl-12 py-12 md:py-16">
            <form onSubmit={handleSubmit} className="space-y-5 w-full">
              <div>
                <label className="block text-[0.7rem] uppercase tracking-[0.24em] text-olive-soft mb-0.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange("name")}
                  className="min-w-0 w-full rounded bg-ink/40 border border-cream/20 px-3 py-2 text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-olive-soft transition-colors"
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-[0.7rem] uppercase tracking-[0.24em] text-olive-soft mb-0.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange("email")}
                  className="min-w-0 w-full rounded bg-ink/40 border border-cream/20 px-3 py-2 text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-olive-soft transition-colors"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-[0.7rem] uppercase tracking-[0.24em] text-olive-soft mb-0.5">
                  Phone number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  className="min-w-0 w-full rounded bg-ink/40 border border-cream/20 px-3 py-2 text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-olive-soft transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-[0.7rem] uppercase tracking-[0.24em] text-olive-soft mb-0.5">
                  Enquiry message
                </label>
                <textarea
                  required
                  value={form.message}
                  onChange={handleChange("message")}
                  rows={4}
                  className="min-w-0 w-full rounded bg-ink/40 border border-cream/20 px-3 py-2 text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-olive-soft transition-colors"
                  placeholder="What would you like to discuss?"
                />
                {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
              </div>
              <div className="mt-2">
                {submitted ? (
                  <p className="text-sm text-cream/90">
                    Your email client should open with a pre-filled message. Press Send to send it. A
                    form service is needed for direct submission from this site.
                  </p>
                ) : (
                  <div className="px-2">
                    <CornerButton type="submit" className="w-full">
                      Send enquiry
                    </CornerButton>
                  </div>
                )}
              </div>
            </form>
          </div>
        </Reveal>
      )}

      <div className="site-container">
        <div className="mt-0 flex flex-col gap-8 border-t border-cream/15 py-8 md:flex-row md:items-center md:justify-between">
          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-8 gap-y-3 text-[0.7rem] uppercase tracking-[0.22em] text-cream/70"
          >
            {navLinks.slice(0, 4).map((link) => (
              <Link key={link.href} href={href(link.href)} className="hover:text-cream">
                {link.label}
              </Link>
            ))}
            {dummyLinks.map((label) => (
              <Link key={label} href={href("#top")} className="hover:text-cream">
                {label}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-cream/55">
            © 2026 {contact.legalName}. Limecoats™ · limecoats.com
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="flex items-end justify-center gap-[2vw] px-6 pb-6 text-cream/10"
      >
        <BrandMark className="mb-[1.1vw] w-[7.5vw] shrink-0" />
        <span className="font-wordmark text-[11vw] font-semibold leading-[0.8] tracking-[0.04em]">
          LIMECOATS
        </span>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  icon,
  external = false,
}: {
  href: string | undefined;
  label: string;
  icon: React.ReactNode;
  external?: boolean;
}) {
  const clickable = href !== undefined;
  return (
    <a
      href={clickable ? href : undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={clickable ? label : undefined}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-cream/40 transition-colors ${
        clickable ? "hover:border-olive hover:bg-olive" : "opacity-50 pointer-events-none"
      }`}
    >
      {icon}
    </a>
  );
}
