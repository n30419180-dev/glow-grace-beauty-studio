import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DBD2] bg-[#F7F1EA]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Zone 1: Single wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="font-serif text-lg font-semibold tracking-[0.06em] text-[#292526] whitespace-nowrap shrink-0 sm:text-xl"
        >
          GLOW &amp; GRACE
        </a>

        {/* Zone 2: Desktop navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#292526]/80 transition-colors duration-150 hover:text-[#8B626C] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#appointment"
            className="hidden items-center justify-center rounded-sm bg-[#8B626C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-150 hover:bg-[#754F59] whitespace-nowrap shrink-0 md:inline-flex"
          >
            BOOK APPOINTMENT
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E6DBD2] bg-white text-[#292526] transition-colors hover:border-[#C58F91] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#E6DBD2] bg-[#FFFFFF] px-4 py-5 shadow-sm md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-sm px-3 text-base font-medium text-[#292526] transition-colors hover:bg-[#F7F1EA] hover:text-[#8B626C]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 border-t border-[#E6DBD2] pt-4">
            <a
              href="#appointment"
              onClick={handleNavClick}
              className="flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#8B626C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#754F59]"
            >
              BOOK APPOINTMENT
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
