import { STUDIO_PHOTOS } from "../data/salonData";
import { StudioImage } from "./StudioImage";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#E6DBD2] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Salon Interior Photograph */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <figure className="h-full flex flex-col">
              <div className="flex-1 overflow-hidden rounded-sm border border-[#E6DBD2] bg-[#F7F1EA] p-2 sm:p-3">
                <StudioImage
                  src={STUDIO_PHOTOS.aboutInterior}
                  alt="Warm sunlit beauty salon interior with cream plaster walls, arched mirrors, oak counters and dusty rose velvet chairs"
                  containerClassName="aspect-[4/3] h-full w-full rounded-[2px]"
                  fallbackTitle="Glow & Grace Interior Concept"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#5C5456]">
                Illustrative studio interior concept — warm cream surfaces, soft daylight and calm styling stations.
              </figcaption>
            </figure>
          </div>

          {/* About Description */}
          <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B626C]">
              About the Studio
            </p>

            <h2
              id="about-heading"
              className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#292526] sm:text-4xl"
            >
              Beauty Care That Celebrates You.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#5C5456] sm:text-lg">
              At Glow &amp; Grace, we believe beauty is personal. Our concept studio brings
              together thoughtful beauty services, styling inspiration and a welcoming
              experience for every occasion.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#5C5456]">
              Whether you are visiting for a quick trim, a calming weekend facial, fresh
              manicure care or preparing for a family celebration, every session is planned
              around comfort, clear pricing and understated, natural-looking results.
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E6DBD2] pt-7 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                  Everyday Self-Care
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#5C5456]">
                  Haircuts, nourishing hair spa, clean-ups, facials and neat manicure &amp; pedicure rituals.
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                  Occasion &amp; Bridal Styling
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#5C5456]">
                  Party, engagement and bridal makeup designed to sit comfortably and photograph naturally.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
