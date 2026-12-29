"use client";

import { useParams, usePathname } from "next/navigation";
import { company, serviceInquiries } from "@/assets/siteData";

export default function WhatsAppButton() {
  const { slug } = useParams();
  const path = usePathname();
  const service = path === "/" || slug === "survey-equipment" ? "survey-repairs" : slug;
  const link = new URL(company.social.whatsapp);
  if (Object.hasOwn(serviceInquiries, service)) {
    link.searchParams.set("text", serviceInquiries[service]);
  }

  return (
    <a
      className="whatsapp-float"
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with FixNCode on WhatsApp (opens in a new tab)"
    >
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M5.1 22.5A13 13 0 1 1 10 27.6L3 29.4Z"
          fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
        <path fill="currentColor" d="M11.5 8.8c.7 0 1 .2 1.3.9l1.5 3.5c.3.7-.3 1.3-1.2 2.3-.3.3-.3.6-.1 1 1 1.8 2.8 3.3 4.8 4.1.4.2.7.1 1-.2l1.5-1.9c.3-.4.7-.4 1.1-.2l3.1 1.5c.5.2.6.5.5 1.1-.3 2.4-2.6 3.6-4.9 3.2-5.2-1-10.6-6.1-11.5-10.4-.5-2.4.9-4.9 2.9-4.9Z" />
      </svg>
    </a>
  );
}
