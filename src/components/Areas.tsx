const AREAS = [
  {
    name: "The Limassol Coast",
    body: "This is where most of our beachfront villas sit, strung between the marina and Governor's Beach. The old town has narrowed its main streets to cars in the last few years, so a villa a short drive out means you can still park at your own door and walk in for dinner. Traffic on the coastal road backs up around 5pm most weekdays in summer; villas east of the town, past the refinery, mostly avoid it.",
  },
  {
    name: "Paphos, Old Town and Coast",
    body: "The harbour area gets busy with tour groups by mid-morning and empties out again after about 6, which is when it's actually worth walking down for fish. Coral Bay and the coast north of it are quieter and better suited to villas with private pools, since the public beaches there fill up fast in July and August. Renting a car here isn't optional; the bus network stops running early.",
  },
  {
    name: "The Troodos Foothill Villages",
    body: "Ten degrees cooler than the coast most afternoons, which is the whole appeal in August. The villages themselves are small, a few hundred people in places like Lofou or Kalopanayiotis, so a villa here suits guests who want mornings on a terrace and an evening walk to a taverna more than nightlife. The roads up are mostly fine in a normal car, though a couple of the steeper approaches are easier with something higher off the ground.",
  },
];

export default function Areas() {
  return (
    <section id="areas" className="px-6 py-24 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
            Areas
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
            Where the villas are
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 divide-y divide-border sm:grid-cols-3 sm:gap-8 sm:divide-y-0">
          {AREAS.map((area) => (
            <div key={area.name} className="pt-10 first:pt-0 sm:border-t sm:border-border sm:pt-8">
              <h3 className="font-display text-xl font-semibold text-foreground">
                {area.name}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {area.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
