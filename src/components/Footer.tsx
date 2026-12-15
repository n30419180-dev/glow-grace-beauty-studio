import { useState } from "react";
import { X } from "lucide-react";
import {
  CONTACT_PLACEHOLDERS,
  SERVICE_CATEGORIES,
  ServiceCategoryId,
} from "../data/salonData";

interface FooterProps {
  onSelectCategoryFromFooter: (categoryId: ServiceCategoryId) => void;
}

type LegalModalType = "privacy" | "terms" | null;

export function Footer({ onSelectCategoryFromFooter }: FooterProps) {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  return (
    <footer className="bg-[#292526] text-[#F7F1EA]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <p className="font-serif text-xl font-semibold tracking-[0.06em] text-white">
              GLOW &amp; GRACE BEAUTY STUDIO
            </p>
            <p className="mt-2.5 text-sm font-medium text-[#F0DEDE]">
              Your Beauty. Your Confidence. Your Moment.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F7F1EA]/75">
              A fictional Indian women&apos;s beauty studio website created as a portfolio
              demonstration showcasing transparent sample pricing, natural photography and
              approachable booking design.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C58F91]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F1EA]/80">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-white">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#layer-studio" className="transition-colors hover:text-white">
                  Graphic Studio
                </a>
              </li>
              <li>
                <a href="#appointment" className="transition-colors hover:text-white">
                  Book Appointment
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Service Categories */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C58F91]">
              Service Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F1EA]/80">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategoryFromFooter(category.id)}
                    className="text-left transition-colors hover:text-white"
                  >
                    {category.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C58F91]">
              Contact (Placeholders)
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F1EA]/80">
              <li className="tabular-nums">{CONTACT_PLACEHOLDERS.phoneDisplay}</li>
              <li className="break-all">{CONTACT_PLACEHOLDERS.emailDisplay}</li>
              <li>
                {CONTACT_PLACEHOLDERS.addressLine1}, {CONTACT_PLACEHOLDERS.addressLine2}
              </li>
              <li className="pt-1 text-xs text-[#F0DEDE]">
                Instagram: {CONTACT_PLACEHOLDERS.instagramHandle}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-xs text-[#F7F1EA]/70 sm:flex-row sm:items-center">
          <p>Concept website designed by Digital Growth Studio.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal("privacy")}
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Privacy Policy (Placeholder)
            </button>
            <button
              type="button"
              onClick={() => setLegalModal("terms")}
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Terms of Use (Placeholder)
            </button>
          </div>
        </div>
      </div>

      {/* Legal Placeholder Dialog */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 text-[#292526]"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-sm border border-[#E6DBD2] bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E6DBD2] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                  Portfolio Placeholder Notice
                </p>
                <h3
                  id="legal-modal-title"
                  className="mt-1 font-serif text-xl font-semibold text-[#292526]"
                >
                  {legalModal === "privacy"
                    ? "Privacy Policy Placeholder"
                    : "Terms of Use Placeholder"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal notice"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E6DBD2] text-[#292526] hover:bg-[#F7F1EA]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5C5456]">
              {legalModal === "privacy" ? (
                <>
                  <p>
                    This Glow &amp; Grace Beauty Studio website is a portfolio concept
                    created by Digital Growth Studio. Appointment enquiry submissions stay
                    within your current browser session for demonstration purposes only and
                    are not sent to a live salon database.
                  </p>
                  <p>
                    Before launching this website for a real beauty business, replace this
                    placeholder with your studio&apos;s official privacy policy detailing
                    booking data handling, contact consent and retention periods.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All service prices, specialist profiles, studio contact details and
                    illustrative photographs displayed on this demonstration site are sample
                    content created for portfolio presentation.
                  </p>
                  <p>
                    Before publishing for a real salon, replace this placeholder with your
                    official appointment cancellation policy, pricing terms and service
                    guidelines.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="min-h-[42px] rounded-sm bg-[#8B626C] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#754F59]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
