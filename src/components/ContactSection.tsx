import { useState } from "react";
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT_PLACEHOLDERS } from "../data/salonData";

export function ContactSection() {
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[#E6DBD2] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B626C]">
              Visit &amp; Connect · Fictional Demo Details
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-serif text-3xl font-semibold text-[#292526] sm:text-4xl"
            >
              Contact Glow &amp; Grace
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#5C5456] sm:text-sm">
            All phone numbers, email addresses, studio location details and social handles
            below are clearly marked placeholders for this portfolio project.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/55 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Phone (Placeholder)
              </div>
              <p className="mt-3 text-base font-medium text-[#292526] tabular-nums">
                {CONTACT_PLACEHOLDERS.phoneDisplay}
              </p>
              <p className="mt-1 text-xs text-[#5C5456]">
                Fictional number — replace with your salon desk number before publishing.
              </p>
            </div>

            <div className="rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/55 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email (Placeholder)
              </div>
              <p className="mt-3 break-all text-base font-medium text-[#292526]">
                {CONTACT_PLACEHOLDERS.emailDisplay}
              </p>
              <p className="mt-1 text-xs text-[#5C5456]">
                Fictional address — no external mail link is active in this demo.
              </p>
            </div>

            <div className="rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/55 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Studio Address (Placeholder)
              </div>
              <p className="mt-3 text-base font-medium text-[#292526]">
                {CONTACT_PLACEHOLDERS.addressLine1}
              </p>
              <p className="text-sm text-[#5C5456]">{CONTACT_PLACEHOLDERS.addressLine2}</p>
            </div>

            <div className="rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/55 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Opening Hours (Sample)
              </div>
              <ul className="mt-3 space-y-1.5 text-sm text-[#292526]">
                {CONTACT_PLACEHOLDERS.hours.map((row) => (
                  <li key={row.days} className="flex items-baseline justify-between gap-3">
                    <span className="text-[#5C5456]">{row.days}</span>
                    <span className="font-medium tabular-nums">{row.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & WhatsApp Placeholder Controls */}
            <div className="flex flex-col justify-between gap-4 rounded-sm border border-[#E6DBD2] bg-[#F0DEDE]/35 p-5 sm:col-span-2 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                  Direct Messaging &amp; Social Placeholders
                </p>
                <p className="mt-1 text-sm text-[#5C5456]">
                  Instagram: <span className="font-medium text-[#292526]">{CONTACT_PLACEHOLDERS.instagramHandle}</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setNoticeMessage(
                      "WhatsApp placeholder clicked: configure your real business WhatsApp number in src/data/salonData.ts to enable live chat."
                    )
                  }
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#8B626C] px-4 py-2 text-xs font-semibold uppercase tracking-[0.11em] text-white transition-colors hover:bg-[#754F59]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Enquiry (Demo)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setNoticeMessage(
                      "Instagram placeholder clicked: add your real Instagram profile URL in src/data/salonData.ts when deploying."
                    )
                  }
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#C58F91] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.11em] text-[#292526] transition-colors hover:border-[#8B626C]"
                >
                  <Instagram className="h-4 w-4 text-[#8B626C]" aria-hidden="true" />
                  Instagram (Demo)
                </button>
              </div>
            </div>

            {noticeMessage && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-sm border border-[#C58F91] bg-[#F7F1EA] px-4 py-3 text-xs leading-relaxed text-[#292526] sm:col-span-2"
              >
                {noticeMessage}
              </div>
            )}
          </div>

          {/* Google Maps Placeholder */}
          <div className="lg:col-span-5">
            <div className="flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]">
              <div className="relative flex-1 p-6">
                {/* Stylized minimal architectural street grid SVG */}
                <svg
                  viewBox="0 0 420 260"
                  aria-hidden="true"
                  className="h-full w-full rounded-[2px] border border-[#E6DBD2] bg-[#FFFFFF]"
                >
                  <rect width="420" height="260" fill="#FAF6F2" />
                  <path
                    d="M0 64 H420 M0 132 H420 M0 202 H420 M92 0 V260 M210 0 V260 M328 0 V260"
                    stroke="#E6DBD2"
                    strokeWidth="2"
                  />
                  <path
                    d="M0 102 L420 156"
                    stroke="#F0DEDE"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <rect x="116" y="76" width="70" height="44" rx="4" fill="#F0DEDE" />
                  <rect x="234" y="146" width="76" height="44" rx="4" fill="#EFE7DF" />
                  <circle cx="210" cy="132" r="22" fill="#C58F91" fillOpacity="0.22" />
                  <circle cx="210" cy="132" r="9" fill="#8B626C" />
                  <circle cx="210" cy="132" r="3.5" fill="#FFFFFF" />
                  <text
                    x="210"
                    y="174"
                    textAnchor="middle"
                    fill="#292526"
                    fontSize="12"
                    fontFamily="DM Sans, sans-serif"
                    fontWeight="600"
                  >
                    Glow &amp; Grace Studio (Demo Pin)
                  </text>
                </svg>
              </div>

              <div className="border-t border-[#E6DBD2] bg-white px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                  Google Maps Placeholder
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C5456]">
                  No real business location is mapped. Embed your salon&apos;s verified Google
                  Maps iframe or pin here when going live.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
