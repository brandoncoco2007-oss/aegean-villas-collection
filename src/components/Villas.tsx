import { villas } from "@/lib/villas";

export default function Villas() {
  return (
    <section id="villas" className="px-6 py-24 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
            The Collection
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
            Six of the eleven, to start
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Every villa below is one we visit ourselves at least once a year.
            Sleeping counts are the number we&apos;d actually put people in, not
            the number a listing site would print.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {villas.map((villa) => (
            <article key={villa.slug} className="flex flex-col">
              <div className="aspect-[4/5] w-full overflow-hidden bg-surface">
                <img
                  src={villa.image}
                  alt={villa.alt}
                  loading="lazy"
                  width={1200}
                  height={1500}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <h3 className="font-display mt-5 text-xl font-semibold text-foreground">
                {villa.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {villa.location} &middot; Sleeps {villa.sleeps}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {villa.description}
              </p>
              <a
                href={`/?villa=${encodeURIComponent(villa.name)}#enquire`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text underline decoration-accent-border underline-offset-4 transition-colors hover:text-foreground"
              >
                View Villa
                <span aria-hidden="true">&rarr;</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
