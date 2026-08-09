"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function toISODate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function formatDisplay(d: Date) {
  return d.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function isSameMonth(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

function buildMonthGrid(viewDate: Date) {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  // Monday-first weekday index (0 = Monday ... 6 = Sunday)
  const leadingBlanks = (firstOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < leadingBlanks; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(new Date(year, month, day));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

type DatePickerProps = {
  id: string;
  name: string;
  value: string;
  onChange: (isoDate: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  ariaInvalid?: boolean;
  ariaDescribedBy?: string;
  minDate?: Date;
  maxDate?: Date;
};

export default function DatePicker({
  id,
  name,
  value,
  onChange,
  onBlur,
  placeholder = "Select a date…",
  ariaInvalid,
  ariaDescribedBy,
  minDate,
  maxDate,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [today] = useState(() => startOfDay(minDate ?? new Date()));
  const lastDay = maxDate ?? new Date(2028, 11, 31);
  const selected = value ? startOfDay(new Date(value + "T00:00:00")) : null;
  const [viewDate, setViewDate] = useState(() =>
    startOfDay(selected ?? today)
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
        onBlur?.();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const atMinMonth = isSameMonth(viewDate, today) || viewDate < today;
  const atMaxMonth = isSameMonth(viewDate, lastDay) || viewDate > lastDay;

  const goToPrevMonth = () => {
    setViewDate((d) => {
      const next = new Date(d.getFullYear(), d.getMonth() - 1, 1);
      return next < new Date(today.getFullYear(), today.getMonth(), 1)
        ? new Date(today.getFullYear(), today.getMonth(), 1)
        : next;
    });
  };

  const goToNextMonth = () => {
    setViewDate((d) => {
      const next = new Date(d.getFullYear(), d.getMonth() + 1, 1);
      return next > new Date(lastDay.getFullYear(), lastDay.getMonth(), 1)
        ? new Date(lastDay.getFullYear(), lastDay.getMonth(), 1)
        : next;
    });
  };

  const selectDate = (d: Date) => {
    // No onBlur() here: it would validate against the pre-selection value,
    // since this state update hasn't re-rendered yet. setField's own
    // error-clearing (on the onChange it triggers) already covers this.
    onChange(toISODate(d));
    setOpen(false);
    triggerRef.current?.focus();
  };

  const cells = buildMonthGrid(viewDate);

  return (
    <div ref={containerRef} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-describedby={ariaDescribedBy}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex h-12 w-full items-center justify-between rounded-none border bg-background px-4 text-left text-sm text-foreground outline-none transition-colors focus-visible:border-ring",
          ariaInvalid ? "border-destructive" : "border-border"
        )}
      >
        <span className={selected ? "text-foreground" : "text-muted-foreground"}>
          {selected ? formatDisplay(selected) : placeholder}
        </span>
        <Calendar className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose a preferred date"
          className="absolute left-0 top-[calc(100%+8px)] z-30 w-[288px] max-w-[calc(100vw-3rem)] border border-border bg-background p-4 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={goToPrevMonth}
              disabled={atMinMonth}
              aria-label="Previous month"
              className="flex size-8 items-center justify-center text-foreground transition-colors hover:text-accent-text disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronLeft className="size-4" />
            </button>
            <p className="font-display text-sm font-semibold text-foreground">
              {viewDate.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
            </p>
            <button
              type="button"
              onClick={goToNextMonth}
              disabled={atMaxMonth}
              aria-label="Next month"
              className="flex size-8 items-center justify-center text-foreground transition-colors hover:text-accent-text disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-7 gap-1">
            {WEEKDAYS.map((wd) => (
              <div
                key={wd}
                className="flex h-8 items-center justify-center text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground"
              >
                {wd}
              </div>
            ))}
            {cells.map((cell, i) => {
              if (!cell) return <div key={`blank-${i}`} />;
              const disabled = cell < today || cell > lastDay;
              const isSelected = selected && cell.getTime() === selected.getTime();
              const isToday = cell.getTime() === today.getTime();
              return (
                <button
                  key={cell.toISOString()}
                  type="button"
                  disabled={disabled}
                  onClick={() => selectDate(cell)}
                  aria-current={isToday ? "date" : undefined}
                  aria-pressed={isSelected || undefined}
                  className={cn(
                    "flex h-9 w-full items-center justify-center text-sm transition-colors",
                    disabled
                      ? "cursor-not-allowed text-muted-foreground/40"
                      : "text-foreground hover:bg-accent-dim",
                    isSelected && !disabled && "bg-foreground text-background hover:bg-foreground",
                    isToday && !isSelected && !disabled && "underline decoration-accent-text underline-offset-4"
                  )}
                >
                  {cell.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
