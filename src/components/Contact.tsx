import { Phone, Mail, MapPin, Clock } from "lucide-react";

const DETAILS = [
  {
    icon: Phone,
    label: "Phone",
    value: "+357 99 555222",
    href: "tel:+35799555222",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@aegeanvillas.com",
    href: "mailto:hello@aegeanvillas.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Limassol, Cyprus",
    href: undefined,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Replies within 24 hours",
    href: undefined,
  },
];

export default function Contact() {
  return (
    <section className="border-t border-border bg-surface px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Contact Us
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
          {DETAILS.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="border-t border-border pt-5">
              <Icon
                className="size-5 text-accent-text"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
                {label}
              </p>
              {href ? (
                <a
                  href={href}
                  className="mt-1 block text-sm text-muted-foreground hover:text-accent-text"
                >
                  {value}
                </a>
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">{value}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
