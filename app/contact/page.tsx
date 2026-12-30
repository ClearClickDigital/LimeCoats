import type { Metadata } from "next";

import { ContactPage } from "@/components/site/ContactPage";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact — Limecoats | Luxury Lime Finishes",
  description:
    "Get in touch with Limecoats — visit our experience centre in Andheri, Mumbai, or send an enquiry about your walls.",
  path: "/contact",
  ogImage: "/og/contact.jpg",
  ogImageAlt: "Contact Limecoats",
});

export default function ContactRoute() {
  return <ContactPage />;
}
