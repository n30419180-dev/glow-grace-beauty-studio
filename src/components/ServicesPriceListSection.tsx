import { Clock, ArrowRight } from "lucide-react";
import {
  SERVICE_CATEGORIES,
  ServiceCategoryId,
  SERVICES,
} from "../data/salonData";
import { filterServicesByCategory } from "../utils/bookingValidation";

interface ServicesPriceListSectionProps {
  activeCategory: ServiceCategoryId | "all";
  onCategoryChange: (category: ServiceCategoryId | "all") => void;
  onSelectServiceForBooking: (categoryId: ServiceCategoryId, serviceId: string) => void;
}

export function ServicesPriceListSection({
  activeCategory,
  onCategoryChange,
  onSelectServiceForBooking,
}: ServicesPriceListSectionProps) {
  const filteredServices = filterServicesByCategory(SERVICES, activeCategory);
  const categoriesToDisplay =
    activeCategory === "all"
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-[#E6DBD2] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B626C]">
              Service Menu &amp; Sample Tariff
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-serif text-3xl font-semibold text-[#292526] sm:text-4xl"
            >
              Explore Our Services
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5456] sm:text-base">
              Browse haircare, skincare, makeup, and nail care treatments with estimated
              session durations and transparent illustrative rates.
            </p>
          </div>

          <div
            role="note"
            className="rounded-sm border border-[#E6DBD2] bg-[#F7F1EA] px-4 py-3 text-xs leading-relaxed text-[#5C5456] lg:max-w-sm"
          >
            <span className="font-semibold uppercase tracking-[0.1em] text-[#8B626C]">
              Sample Prices Notice:
            </span>{" "}
            All prices shown below are fictional illustrative rates created for this
            Digital Growth Studio portfolio demonstration.
          </div>
        </div>

        {/* Working Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="mt-9 flex flex-wrap items-center gap-2 border-b border-[#E6DBD2] pb-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => onCategoryChange("all")}
            className={`min-h-[42px] rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-150 whitespace-nowrap shrink-0 ${
              activeCategory === "all"
                ? "bg-[#8B626C] text-white"
                : "border border-[#E6DBD2] bg-[#F7F1EA] text-[#292526] hover:border-[#C58F91]"
            }`}
          >
            All Services ({SERVICES.length})
          </button>

          {SERVICE_CATEGORIES.map((category) => {
            const count = SERVICES.filter((s) => s.categoryId === category.id).length;
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onCategoryChange(category.id)}
                className={`min-h-[42px] rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? "bg-[#8B626C] text-white"
                    : "border border-[#E6DBD2] bg-[#F7F1EA] text-[#292526] hover:border-[#C58F91]"
                }`}
              >
                {category.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Grouped Service Menu */}
        <div className="mt-10 space-y-12" data-testid="services-list-container">
          {categoriesToDisplay.map((category) => {
            const items = filteredServices.filter((s) => s.categoryId === category.id);
            return (
              <div key={category.id} className="space-y-5">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <h3 className="font-serif text-2xl font-semibold text-[#292526]">
                    {category.label}
                  </h3>
                  <p className="text-sm text-[#5C5456]">{category.summary}</p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {items.map((service) => (
                    <div
                      key={service.id}
                      className="flex flex-col justify-between rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/55 p-5 transition-colors duration-150 hover:border-[#C58F91] hover:bg-[#F7F1EA]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <h4 className="font-serif text-lg font-semibold text-[#292526]">
                            {service.name}
                          </h4>
                          <div className="text-right shrink-0">
                            <p className="text-base font-semibold text-[#8B626C] tabular-nums whitespace-nowrap">
                              {service.samplePrice}
                            </p>
                            <p className="text-[11px] uppercase tracking-[0.1em] text-[#5C5456]">
                              Sample Price
                            </p>
                          </div>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#5C5456]">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#E6DBD2]/80 pt-3.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5456] tabular-nums">
                          <Clock className="h-3.5 w-3.5 text-[#C58F91]" aria-hidden="true" />
                          Est. {service.duration}
                        </span>

                        <button
                          type="button"
                          onClick={() => onSelectServiceForBooking(service.categoryId, service.id)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#8B626C] transition-colors hover:text-[#292526]"
                        >
                          Request Slot
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
