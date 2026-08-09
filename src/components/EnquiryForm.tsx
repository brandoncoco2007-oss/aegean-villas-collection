"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import DatePicker, { formatDisplay } from "@/components/ui/date-picker";
import { villas } from "@/lib/villas";

const MAX_ENQUIRY_DATE = new Date(2028, 11, 31);

type Fields = {
  name: string;
  email: string;
  phone: string;
  villa: string;
  dates: string;
  guests: string;
  message: string;
};

const initialFields: Fields = {
  name: "",
  email: "",
  phone: "",
  villa: "",
  dates: "",
  guests: "",
  message: "",
};

// Reject markup characters outright — nothing a villa enquiry needs contains < or >.
const hasMarkup = (v: string) => /[<>]/.test(v);

const validators: Record<keyof Fields, (v: string) => string | null> = {
  name: (v) => {
    if (!v.trim()) return "Please tell us your name.";
    if (v.trim().length < 2 || v.trim().length > 80)
      return "Your name should be between 2 and 80 characters.";
    if (hasMarkup(v) || !/^[\p{L}\p{M}\s'.-]+$/u.test(v.trim()))
      return "Please use letters, spaces, apostrophes and hyphens only.";
    return null;
  },
  email: (v) => {
    if (!v.trim()) return "Please provide an email address so we can reply.";
    if (v.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()))
      return "That email address doesn't look complete, please check it.";
    return null;
  },
  phone: (v) => {
    if (!v.trim()) return "Please provide a phone number.";
    if (!/^\+?[\d\s().-]{7,20}$/.test(v.trim()))
      return "Please enter a valid phone number, e.g. +357 99 555222.";
    return null;
  },
  villa: (v) => {
    if (!villas.some((villa) => villa.name === v))
      return "Please choose a villa from the list.";
    return null;
  },
  dates: (v) => {
    if (!v.trim()) return "Please choose a preferred date.";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || hasMarkup(v))
      return "Please choose a date from the calendar.";
    const chosen = new Date(v + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (chosen < today) return "That date has already passed. Please choose another.";
    if (chosen > MAX_ENQUIRY_DATE)
      return "Please choose a date on or before 31 December 2028.";
    return null;
  },
  guests: (v) => {
    const n = Number(v);
    if (!v.trim()) return "Please tell us how many guests to expect.";
    if (!Number.isInteger(n) || n < 1 || n > 12)
      return "Our villas sleep between 1 and 12. For larger groups, call us.";
    return null;
  },
  message: (v) => {
    if (!v.trim()) return "Please add a short message so we know what you need.";
    if (v.length > 1000) return "Please keep your message under 1,000 characters.";
    if (hasMarkup(v)) return "Please use plain text — no HTML.";
    return null;
  },
};

const FIELD_ORDER: (keyof Fields)[] = [
  "name",
  "email",
  "phone",
  "villa",
  "dates",
  "guests",
  "message",
];

export default function EnquiryForm() {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  // Preselect the villa when arriving via a "View Villa" link (?villa=Name).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("villa");
    if (requested && villas.some((v) => v.name === requested)) {
      // Reading window.location only exists client-side post-hydration —
      // there is no way to know the requested villa during server render.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFields((f) => ({ ...f, villa: requested }));
    }
  }, []);

  const setField = (key: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validateField = (key: keyof Fields) => {
    const error = validators[key](fields[key]);
    setErrors((e) => ({ ...e, [key]: error ?? undefined }));
    return error;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Partial<Record<keyof Fields, string>> = {};
    for (const key of FIELD_ORDER) {
      const error = validators[key](fields[key]);
      if (error) nextErrors[key] = error;
    }
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((k) => nextErrors[k]);
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`#enquiry-${firstInvalid}`)
        ?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const body = new URLSearchParams({
        "form-name": "enquiry",
        name: fields.name.trim(),
        email: fields.email.trim(),
        phone: fields.phone.trim(),
        villa: fields.villa,
        dates: fields.dates
          ? formatDisplay(new Date(fields.dates + "T00:00:00"))
          : "",
        guests: fields.guests.trim(),
        message: fields.message.trim(),
      });
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error("submission failed");
      router.push("/thank-you/");
    } catch {
      // Generic message only — no internals surface to the visitor.
      setStatus("error");
    }
  };

  const errorId = (key: keyof Fields) => `enquiry-${key}-error`;

  const fieldError = (key: keyof Fields) =>
    errors[key] ? (
      <p
        id={errorId(key)}
        role="alert"
        className="mt-2 text-xs leading-relaxed text-destructive"
      >
        {errors[key]}
      </p>
    ) : null;

  const inputProps = (key: keyof Fields) => ({
    name: key,
    value: fields[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? errorId(key) : undefined,
    onBlur: () => validateField(key),
  });

  const inputClass = "h-12 rounded-none border-border bg-background px-4";

  return (
    <form
      ref={formRef}
      name="enquiry"
      method="POST"
      action="/thank-you/"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="mt-12 grid gap-8 sm:grid-cols-2"
    >
      {/* Netlify Forms: identifies the form in the static HTML */}
      <input type="hidden" name="form-name" value="enquiry" />
      {/* Honeypot — hidden from humans, tempting to bots */}
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this field empty:{" "}
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div>
        <Label htmlFor="enquiry-name" className="text-foreground">
          Full Name
        </Label>
        <Input
          id="enquiry-name"
          type="text"
          autoComplete="name"
          maxLength={80}
          required
          className={`mt-2 ${inputClass}`}
          onChange={(e) => setField("name", e.target.value)}
          {...inputProps("name")}
        />
        {fieldError("name")}
      </div>

      <div>
        <Label htmlFor="enquiry-email" className="text-foreground">
          Email Address
        </Label>
        <Input
          id="enquiry-email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          className={`mt-2 ${inputClass}`}
          onChange={(e) => setField("email", e.target.value)}
          {...inputProps("email")}
        />
        {fieldError("email")}
      </div>

      <div>
        <Label htmlFor="enquiry-phone" className="text-foreground">
          Phone Number
        </Label>
        <Input
          id="enquiry-phone"
          type="tel"
          autoComplete="tel"
          maxLength={20}
          required
          className={`mt-2 ${inputClass}`}
          onChange={(e) => setField("phone", e.target.value)}
          {...inputProps("phone")}
        />
        {fieldError("phone")}
      </div>

      <div>
        <Label htmlFor="enquiry-villa" className="text-foreground">
          Villa of Interest
        </Label>
        <select
          id="enquiry-villa"
          required
          className="mt-2 h-12 w-full border border-border bg-background px-4 text-sm text-foreground outline-none transition-colors focus-visible:border-ring"
          onChange={(e) => setField("villa", e.target.value)}
          {...inputProps("villa")}
        >
          <option value="" disabled>
            Select a villa&hellip;
          </option>
          {villas.map((villa) => (
            <option key={villa.slug} value={villa.name}>
              {villa.name}, {villa.location}
            </option>
          ))}
        </select>
        {fieldError("villa")}
      </div>

      <div>
        <Label htmlFor="enquiry-dates" className="text-foreground">
          Preferred Dates
        </Label>
        <div className="mt-2">
          <DatePicker
            id="enquiry-dates"
            name="dates"
            value={fields.dates}
            onChange={(isoDate) => setField("dates", isoDate)}
            onBlur={() => validateField("dates")}
            ariaInvalid={Boolean(errors.dates)}
            ariaDescribedBy={errors.dates ? errorId("dates") : undefined}
            maxDate={MAX_ENQUIRY_DATE}
          />
        </div>
        {fieldError("dates")}
      </div>

      <div>
        <Label htmlFor="enquiry-guests" className="text-foreground">
          Number of Guests
        </Label>
        <Input
          id="enquiry-guests"
          type="number"
          inputMode="numeric"
          min={1}
          max={12}
          required
          className={`mt-2 ${inputClass}`}
          onChange={(e) => setField("guests", e.target.value)}
          {...inputProps("guests")}
        />
        {fieldError("guests")}
      </div>

      <div className="sm:col-span-2">
        <Label htmlFor="enquiry-message" className="text-foreground">
          Message
        </Label>
        <Textarea
          id="enquiry-message"
          rows={5}
          maxLength={1000}
          required
          className="mt-2 min-h-32 rounded-none border-border bg-background px-4 py-3"
          onChange={(e) => setField("message", e.target.value)}
          {...inputProps("message")}
        />
        <p className="mt-2 text-xs text-muted-foreground">
          Tell us who&apos;s travelling and anything we should know. We&apos;ll reply
          with availability and a price.
        </p>
        {fieldError("message")}
      </div>

      <div className="sm:col-span-2">
        {status === "error" && (
          <p role="alert" className="mb-4 text-sm text-destructive">
            Something went wrong sending your enquiry. Please try again, or
            call us on +357 99 555222.
          </p>
        )}
        <Button
          type="submit"
          disabled={status === "submitting"}
          className="h-12 w-full rounded-none border border-foreground bg-foreground px-8 text-sm font-normal uppercase tracking-[0.15em] text-background hover:bg-transparent hover:text-foreground sm:w-auto"
        >
          {status === "submitting" ? "Sending…" : "Send Enquiry"}
        </Button>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Your details are used only to respond to this enquiry. See our{" "}
          <a
            href="/privacy/"
            className="underline decoration-accent-border underline-offset-4 hover:text-accent-text"
          >
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}
