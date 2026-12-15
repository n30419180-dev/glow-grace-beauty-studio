import { ArrowRight } from "lucide-react";
import { STUDIO_PHOTOS } from "../data/salonData";
import { StudioImage } from "./StudioImage";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[#E6DBD2] bg-[#F7F1EA]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B626C]">
              Glow &amp; Grace Beauty Studio · Portfolio Concept
            </p>

            <h1
              id="hero-heading"
              className="mt-5 font-serif text-4xl font-semibold leading-[1.12] tracking-[-0.015em] text-[#292526] sm:text-5xl lg:text-[3.5rem]"
            >
              Feel Beautiful. Feel Confident. Feel You.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5C5456] sm:text-lg">
              Discover thoughtful beauty services designed to help you look and feel your
              best, from everyday self-care to special occasion styling.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#appointment"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#8B626C] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#754F59] whitespace-nowrap"
              >
                Book an Appointment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#C58F91] bg-white px-7 py-3 text-sm font-semibold text-[#292526] transition-colors duration-150 hover:border-[#8B626C] hover:bg-[#F0DEDE]/40 whitespace-nowrap"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-10 border-t border-[#E6DBD2] pt-6">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5C5456]">
                Your Beauty. Your Confidence. Your Moment.
              </p>
              <p className="mt-2 text-sm text-[#5C5456]">
                Haircare · Skincare · Party &amp; Bridal Makeup · Nail &amp; Beauty Care
              </p>
            </div>
          </div>

          {/* Editorial Portrait Column */}
          <div className="lg:col-span-6">
            <figure className="flex h-full flex-col">
              <div className="relative flex-1 overflow-hidden rounded-sm border border-[#E6DBD2] bg-white p-2 sm:p-3">
                <StudioImage
                  src={STUDIO_PHOTOS.hero}
                  alt="Natural beauty editorial portrait of an adult Indian woman with luminous skin and soft waves in a daylight studio"
                  loading="eager"
                  containerClassName="aspect-[4/3] h-full w-full rounded-[2px] lg:aspect-auto lg:min-h-[470px]"
                  className="object-top"
                  fallbackTitle="Glow & Grace Editorial"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5456]">
                <span>Illustrative editorial photography · Natural daylight beauty finish</span>
                <span className="uppercase tracking-[0.12em] text-[#8B626C]">
                  Digital Growth Studio Demo
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
