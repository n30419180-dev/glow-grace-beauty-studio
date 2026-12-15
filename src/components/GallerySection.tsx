import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "../data/salonData";
import { StudioImage } from "./StudioImage";

function HairColourEditorialPlate() {
  return (
    <div
      role="img"
      aria-label="Illustrative hair colouring studio shade guide showing espresso, roasted chestnut, warm caramel and soft honey tones"
      className="flex h-full w-full flex-col justify-between bg-[#F7F1EA] p-6"
    >
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B626C]">
        <span>Studio Tone Study</span>
        <span>05 · Colouring</span>
      </div>

      <div className="my-auto grid grid-cols-4 gap-3 py-4">
        {[
          { label: "Espresso", hex: "#2A1F1D" },
          { label: "Chestnut", hex: "#5A3A2E" },
          { label: "Caramel", hex: "#8E634B" },
          { label: "Warm Honey", hex: "#B98D68" },
        ].map((tone) => (
          <div key={tone.label} className="flex flex-col items-center">
            <div
              className="h-24 w-full rounded-t-full border border-[#E6DBD2]"
              style={{ backgroundColor: tone.hex }}
            />
            <span className="mt-2 text-[11px] font-medium text-[#292526]">{tone.label}</span>
          </div>
        ))}
      </div>

      <p className="border-t border-[#E6DBD2] pt-3 text-xs text-[#5C5456]">
        Soft dimensional gloss &amp; subtle face-framing highlights tailored to warm Indian undertones.
      </p>
    </div>
  );
}

function NailArtEditorialPlate() {
  return (
    <div
      role="img"
      aria-label="Illustrative manicure and nail art palette featuring sheer cream, pale blush, dusty rose and muted mauve finishes"
      className="flex h-full w-full flex-col justify-between bg-[#FFFFFF] p-6"
    >
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B626C]">
        <span>Manicure &amp; Nail Art</span>
        <span>06 · Finishes</span>
      </div>

      <div className="my-auto flex items-end justify-center gap-4 py-4">
        {[
          { label: "Sheer Cream", fill: "#F7F1EA", tip: "#FFFFFF", height: "h-24" },
          { label: "Pale Blush", fill: "#F0DEDE", tip: "#C58F91", height: "h-28" },
          { label: "Dusty Rose", fill: "#C58F91", tip: "#F7F1EA", height: "h-32" },
          { label: "Muted Mauve", fill: "#8B626C", tip: "#F0DEDE", height: "h-24" },
        ].map((nail) => (
          <div key={nail.label} className="flex flex-col items-center">
            <div
              className={`relative w-11 ${nail.height} overflow-hidden rounded-t-full border border-[#E6DBD2]`}
              style={{ backgroundColor: nail.fill }}
            >
              <div
                className="h-4 w-full rounded-b-full opacity-80"
                style={{ backgroundColor: nail.tip }}
              />
            </div>
            <span className="mt-2 text-center text-[10px] font-medium text-[#292526]">
              {nail.label}
            </span>
          </div>
        ))}
      </div>

      <p className="border-t border-[#E6DBD2] pt-3 text-xs text-[#5C5456]">
        Clean almond &amp; squoval shapes finished in sheer blush, micro-French tips and fine line art.
      </p>
    </div>
  );
}

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const categories = ["All", ...GALLERY_ITEMS.map((item) => item.category)];
  const visibleItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const renderVisual = (item: GalleryItem) => {
    if (item.visualType === "colour-plate") {
      return <HairColourEditorialPlate />;
    }
    if (item.visualType === "nail-plate") {
      return <NailArtEditorialPlate />;
    }
    return (
      <StudioImage
        src={item.imageSrc ?? ""}
        alt={item.imageAlt}
        cropLeftPanel={item.cropLeftPanel}
        containerClassName="h-full w-full"
        className="object-top transition-transform duration-300 group-hover:scale-[1.03]"
        fallbackTitle={item.title}
      />
    );
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-b border-[#E6DBD2] bg-[#F7F1EA]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B626C]">
              Lookbook &amp; Styling Inspiration
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-serif text-3xl font-semibold text-[#292526] sm:text-4xl"
            >
              Beauty in Every Detail
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#5C5456] sm:text-sm">
            Illustrative styling visuals created for this portfolio demonstration—presented
            as inspiration rather than actual past client before-and-after results.
          </p>
        </div>

        {/* Gallery Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by beauty category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-sm px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.11em] transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? "bg-[#8B626C] text-white"
                    : "border border-[#E6DBD2] bg-white text-[#292526] hover:border-[#C58F91]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Gallery Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#E6DBD2] bg-white"
            >
              <button
                type="button"
                onClick={() => setActiveLightbox(item)}
                aria-label={`Inspect ${item.title} (${item.category})`}
                className="relative aspect-[4/3] w-full overflow-hidden text-left"
              >
                {renderVisual(item)}
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#292526]/75 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                    {item.category} · Illustrative Look
                  </p>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#292526]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C5456]">{item.caption}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292526]/75 p-4"
          onClick={() => setActiveLightbox(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-sm border border-[#E6DBD2] bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E6DBD2] px-5 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                  {activeLightbox.category} · Illustrative Concept
                </p>
                <h3 id="lightbox-title" className="font-serif text-xl font-semibold text-[#292526]">
                  {activeLightbox.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveLightbox(null)}
                aria-label="Close gallery preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E6DBD2] text-[#292526] hover:bg-[#F7F1EA]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[4/3] w-full bg-[#F7F1EA]">{renderVisual(activeLightbox)}</div>

            <div className="px-5 py-4">
              <p className="text-sm leading-relaxed text-[#5C5456]">{activeLightbox.caption}</p>
              <p className="mt-2 text-xs text-[#8B626C]">
                Note: This visual is an illustrative portfolio reference, not an actual client result.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
