import { TEAM_MEMBERS } from "../data/salonData";

export function TeamSection() {
  return (
    <section
      aria-labelledby="team-heading"
      className="border-b border-[#E6DBD2] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B626C]">
              Studio Specialists · Sample Profiles
            </p>
            <h2
              id="team-heading"
              className="mt-3 font-serif text-3xl font-semibold text-[#292526] sm:text-4xl"
            >
              Meet the Beauty Team
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#5C5456] sm:text-sm">
            The profiles below are fictional demonstration profiles showing how a salon can
            present its specialists and areas of focus cleanly without clutter.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <article
              key={member.id}
              className="flex flex-col overflow-hidden rounded-sm border border-[#E6DBD2] bg-[#F7F1EA]/50"
            >
              {/* Refined Editorial Portrait Plate (clearly stylized demonstration portrait) */}
              <div
                role="img"
                aria-label={`Stylized studio portrait emblem for fictional profile ${member.name}`}
                className="relative flex aspect-[4/3] w-full flex-col items-center justify-center p-6"
                style={{ backgroundColor: member.accentBg }}
              >
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#C58F91] bg-white/85">
                  <span className="font-serif text-3xl font-semibold tracking-wider text-[#8B626C]">
                    {member.monogram}
                  </span>
                </div>
                <span className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C5456]">
                  Profile 0{index + 1} · Fictional Demo
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B626C]">
                  {member.demoLabel}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#292526]">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#292526]/80">
                  Specialty: {member.specialty}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5456]">{member.intro}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
