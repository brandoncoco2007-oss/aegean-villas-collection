export default function Contact() {
  return (
    <section className="border-t border-border bg-surface px-6 py-16 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Reach us directly
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Based in Limassol, operating across the island. We reply within
            24 hours, usually sooner during the day.
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-6 text-sm sm:grid-cols-2 sm:gap-10">
          <div>
            <dt className="font-medium text-foreground">Phone</dt>
            <dd className="mt-1">
              <a
                href="tel:+35799555222"
                className="text-muted-foreground hover:text-accent-text"
              >
                +357 99 555222
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-medium text-foreground">Email</dt>
            <dd className="mt-1">
              <a
                href="mailto:hello@aegeanvillas.com"
                className="text-muted-foreground hover:text-accent-text"
              >
                hello@aegeanvillas.com
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
