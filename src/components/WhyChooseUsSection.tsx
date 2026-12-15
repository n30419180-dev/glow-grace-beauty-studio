import { WHY_CHOOSE_ITEMS } from "../data/salonData";

export function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="border-b border-[#E6DBD2] bg-[#F7F1EA]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B626C]">
            Studio Philosophy
          </p>
          <h2
            id="why-choose-heading"
            className="mt-3 font-serif text-3xl font-semibold text-[#292526] sm:text-4xl"
          >
            Why Guests Choose Glow &amp; Grace
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5456] sm:text-base">
            Simple principles designed around clear communication, calm appointments and
            natural confidence.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-sm border border-[#E6DBD2] bg-white p-6"
            >
              <span className="font-serif text-2xl font-medium text-[#C58F91] tabular-nums">
                {item.number}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#292526]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5456]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
