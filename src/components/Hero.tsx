export default function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[560px] w-full overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1784288196030-ad230afe95ca?w=2400&q=80&auto=format&fit=crop&fm=jpg"
        alt="A Tuscan-style stone farmhouse with a swimming pool set into green hillside terraces"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      {/* Light scrim, confined to the top band behind the nav — not a full dark wash */}
      <div
        className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-black/45 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
