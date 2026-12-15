import { ArrowUpRight } from "lucide-react";
import { FEATURED_SERVICES, ServiceCategoryId } from "../data/salonData";
import { StudioImage } from "./StudioImage";

interface FeaturedServicesSectionProps {
  onEnquireService: (categoryId: ServiceCategoryId, serviceId: string) => void;
}

export function FeaturedServicesSection({ onEnquireService }: FeaturedServicesSectionProps) {
  return (
    <section
      aria-labelledby="featured-services-heading"
      className="border-b border-[#E6DBD2] bg-[#F7F1EA]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B626C]">
              Signature Experiences
            </p>
            <h2
              id="featured-services-heading"
              className="mt-3 font-serif text-3xl font-semibold text-[#292526] sm:text-4xl"
            >
              Featured Beauty Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C5456]">
            Select any featured service below to pre-fill an appointment enquiry. All listed
            rates are illustrative sample prices for this portfolio concept.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {FEATURED_SERVICES.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#E6DBD2] bg-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <StudioImage
                src={item.imageSrc}
                alt={item.imageAlt}
                cropLeftPanel={item.cropLeftPanel}
                containerClassName="aspect-[4/3] w-full"
                className="object-top transition-transform duration-300 group-hover:scale-[1.03]"
                fallbackTitle={item.title}
              />

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#8B626C] tabular-nums">
                  {item.startingPrice}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#292526]">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5C5456]">
                  {item.description}
                </p>

                <div className="mt-6 border-t border-[#E6DBD2] pt-4">
                  <button
                    type="button"
                    onClick={() => onEnquireService(item.targetCategoryId, item.targetServiceId)}
                    className="inline-flex min-h-[42px] w-full items-center justify-between rounded-sm bg-[#F7F1EA] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#292526] transition-colors duration-150 hover:bg-[#8B626C] hover:text-white"
                  >
                    <span>Enquire About {item.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
