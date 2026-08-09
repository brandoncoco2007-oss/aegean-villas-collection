export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] w-full flex-col justify-end overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1632798593118-2c512cd0ab01?w=1200&q=80&auto=format&fit=crop&fm=jpg"
        alt="A restored stone villa with a courtyard pool set into a hillside among olive trees"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      {/* Light scrim, confined to the top band behind the nav — not a full dark wash */}
      <div
        className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-black/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 px-6 pb-20 sm:px-10 sm:pb-24">
        <h1 className="font-display max-w-3xl text-4xl font-semibold leading-[1.1] text-white sm:text-6xl">
          Aegean Villas Collection
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          Eleven private villas across the Limassol coast, the Paphos
          peninsula, and the Troodos foothills.
        </p>
      </div>
    </section>
  );
}
