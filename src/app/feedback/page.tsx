import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageAnimations } from "@/components/motion/PageAnimations";
import { RelatedPages } from "@/components/content/RelatedPages";
import { ContactForm } from "@/components/contact/ContactForm";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Share your feedback with FE Securities Pvt. Ltd.",
  alternates: { canonical: "/feedback" },
};

export default function FeedbackPage() {
  return (
    <PageAnimations>
      <PageHeader
        crumb="Feedback"
        title="Share your"
        accent="feedback"
        intro={<p>Tell us what we are doing well and what we can do better.</p>}
        visual="envelope"
      />
      <section aria-labelledby="feedback-title" className="container-fe grid items-start gap-6 py-12 sm:py-16 lg:grid-cols-[1.4fr_1fr]">
        <div className="card p-6 sm:p-8" data-reveal>
          <h2 id="feedback-title" className="text-[1.6rem] font-light sm:text-[1.9rem]">
            Your <span className="font-semibold text-fe-blue">feedback</span>
          </h2>
          <p className="mb-6 mt-2 text-[0.875rem] leading-relaxed text-body">For account-specific requests, please write from your registered email ID.</p>
          <ContactForm mode="feedback" />
        </div>
        <ul className="space-y-3">
          {[
            { icon: Mail, label: "Email", value: contact.emails.official, href: `mailto:${contact.emails.official}` },
            { icon: Phone, label: "Phone", value: "011-23350670", href: "tel:01123350670" },
            { icon: MessageCircle, label: "WhatsApp", value: contact.mobile, href: contact.whatsapp },
          ].map((c) => (
            <li key={c.label} data-reveal>
              <a
                href={c.href}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group card flex items-center gap-4 p-5 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-fe-blue-50 to-fe-blue-100 text-fe-blue transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <c.icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-[0.75rem] text-muted">{c.label}</span>
                  <span className="num block text-[0.9375rem] font-semibold text-ink group-hover:text-fe-blue">{c.value}</span>
                </span>
                {c.href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <RelatedPages hrefs={["/contact", "/grievance-redressal", "/about", "/news"]} />
    </PageAnimations>
  );
}
