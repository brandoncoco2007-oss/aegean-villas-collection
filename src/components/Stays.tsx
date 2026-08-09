const STAYS = [
  {
    quote:
      "The road up to Lofou is narrower than the map makes it look, and I texted the office half convinced we'd taken a wrong turn. We hadn't. Andreas, who owns the place, was waiting on the terrace with a plate of halloumi from the village shop before we'd even got the bags out of the car. The pool was too cold to swim in properly until day three, which nobody had mentioned, but by then we didn't much mind.",
    author: "Rachel M.",
    context: "Stayed at Villa Eleon, June 2026, with her husband and two children",
  },
  {
    quote:
      "We picked Thalassa mainly for the beach access and it delivered exactly that, but what stuck with me was the second night, when the water heater cut out around 9pm. I called the number on the fridge more out of habit than hope. Someone was at the villa within forty minutes with a replacement part. I've stayed in hotels that took longer to answer the phone.",
    author: "Dimitri K.",
    context: "Stayed at Villa Thalassa, August 2025",
  },
  {
    quote:
      "Four of us went for a long weekend expecting to spend most of it out at restaurants and ended up cooking every night instead, mostly because the kitchen at Casa Petra made it hard not to. The bells from the monastery down the hill go off before seven most mornings. Bring earplugs if that sort of thing bothers you. It didn't bother us.",
    author: "Sophie and the usual crowd",
    context: "Stayed at Casa Petra, October 2025",
  },
];

export default function Stays() {
  return (
    <section className="bg-surface px-6 py-24 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
            Selected Stays
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
            What guests tell us afterward
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
          {STAYS.map((stay) => (
            <figure
              key={stay.author}
              className="flex flex-col border-t border-border pt-6"
            >
              <blockquote className="font-display text-lg leading-relaxed text-foreground">
                &ldquo;{stay.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">
                  {stay.author}
                </span>
                <br />
                {stay.context}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
