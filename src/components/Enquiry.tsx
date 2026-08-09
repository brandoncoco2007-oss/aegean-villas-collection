import EnquiryForm from "./EnquiryForm";

export default function Enquiry() {
  return (
    <section id="enquire" className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-28">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
          Enquire
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
          Tell us what you&apos;re after
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          There&apos;s no live calendar to click through. We check availability
          with the owner directly and come back to you with dates and a
          price, usually the same day.
        </p>
      </div>
      <EnquiryForm />
    </section>
  );
}
