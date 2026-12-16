const HIGHLIGHTS = [
  {
    title: "One Connected Environment",
    description: "A unified digital experience for the school community.",
  },
  {
    title: "Designed for Education",
    description: "Built around the needs of modern educational institutions.",
  },
  {
    title: "Technology with Purpose",
    description:
      "Making everyday educational experiences simpler and more accessible.",
  },
];

export default function IntroductionSection() {
  return (
    <section id="what-is-8am" className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-3xl">
          <p className="mb-2 text-sm font-bold tracking-wider text-[#B48200]">
            INTRODUCING 8AM
          </p>
          <h2 className="display-md mb-4 font-bold text-[#222222]">
            Bringing Every School Community Closer Together.
          </h2>
          <p className="mb-4 text-base leading-relaxed text-[#57534E]">
            8am is designed to create a more connected educational environment
            by bringing schools and families together through technology. It
            offers a unified digital experience that helps educational
            institutions move beyond traditional ways of managing everyday
            activities.
          </p>
          <p className="text-base leading-relaxed text-[#57534E]">
            With a focus on simplicity, accessibility, and connectivity, 8am
            aims to make the school experience more organized for everyone
            involved.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {HIGHLIGHTS.map((highlight) => (
            <article
              key={highlight.title}
              className="rounded-2xl border border-[#E8E2D3] bg-[#F8F7F2] p-5"
            >
              <h3 className="mb-2 text-base font-semibold text-[#222222]">
                {highlight.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#57534E]">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
