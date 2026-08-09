export default function About() {
  return (
    <section id="about" className="bg-surface px-6 py-24 sm:px-10 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:h-full">
          <img
            src="https://images.unsplash.com/photo-1767022039942-673d63a299ef?w=1200&q=80&auto=format&fit=crop&fm=jpg"
            alt="A table set on a villa terrace overlooking the Troodos foothills"
            loading="lazy"
            width={1200}
            height={900}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
            How We Work
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
            Eleven villas, not eleven thousand
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            We keep the portfolio small on purpose. Every villa here has been
            walked through room by room, more than once, by someone from our
            small team, not approved from a photo set an owner emailed over.
            If the pool heater is unreliable or the road up needs a
            higher-clearance car, we tell you before you book, not after
            you&apos;ve arrived at 11pm with the kids asleep in the back seat.
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Most of the owners we work with we&apos;ve known for years. That
            matters more than it sounds. It means we can call directly when a
            guest needs an extra cot or the air conditioning trips a fuse,
            and get an answer in minutes rather than routing a message
            through three platforms and a call centre.
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            We turn down more villas than we take on. A villa that photographs
            well but sits fifty minutes from anything, or one where the owner
            wants to manage bookings themselves and just needs a listing,
            isn&apos;t a fit for what we&apos;re building. If it&apos;s on this site, someone
            here has slept there.
          </p>
        </div>
      </div>
    </section>
  );
}
