const STAYS = [
  {
    quote:
      "Andreas was on the terrace with a plate of halloumi from the village shop before we'd even got the bags out of the car. The road up to Lofou is narrower than the map makes it look, and I'd texted the office half convinced we'd taken a wrong turn. We hadn't.",
    author: "Rachel M.",
    context: "Villa Eleon, June 2026",
  },
  {
    quote:
      "The water heater cut out around 9pm on our second night. I called the number on the fridge more out of habit than hope, and someone was at the villa within forty minutes with a replacement part.",
    author: "Dimitri K.",
    context: "Villa Thalassa, August 2025",
  },
  {
    quote:
      "Four of us went for a long weekend expecting to eat out most nights and ended up cooking every one instead, mostly because the kitchen made it hard not to. The monastery bells start before seven most mornings. Bring earplugs if that sort of thing bothers you.",
    author: "Sophie T.",
    context: "Casa Petra, October 2025",
  },
];

export default function Stays() {
  return (
    <section className="px-6 py-24 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
            Selected Stays
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
            What guests tell us afterward
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {STAYS.map((stay) => (
            <figure
              key={stay.author}
              className="stay-card flex flex-col border border-border bg-surface px-8 py-9"
            >
              <span
                className="font-display text-5xl leading-none text-accent-text"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <blockquote className="font-display mt-2 flex-1 text-lg italic leading-relaxed text-foreground">
                {stay.quote}
              </blockquote>
              <div className="mt-6 border-t border-border pt-5">
                <figcaption className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
                  {stay.author}
                </figcaption>
                <p className="mt-1 text-xs uppercase tracking-[0.1em] text-muted-foreground">
                  {stay.context}
                </p>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
