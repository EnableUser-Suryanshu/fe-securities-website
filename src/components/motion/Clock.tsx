"use client";

import { useSyncExternalStore } from "react";

/** Current time in New Delhi (IST), refreshed every second on the client. */
const fmt = () =>
  new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(new Date());

function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 1000);
  return () => window.clearInterval(id);
}

export function useIstTime() {
  return useSyncExternalStore(subscribe, fmt, () => null);
}

/** Weekday (0 = Sunday) and minutes past midnight in IST. */
function istNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10) };
}

const officeStatus = () => {
  const { day, minutes } = istNow();
  const open = day >= 1 && day <= 5 && minutes >= 9 * 60 && minutes < 18 * 60;
  if (open) return "open";
  // Closed from Friday 6:00 PM until Monday 9:00 AM.
  return (day === 5 && minutes >= 18 * 60) || day === 6 || day === 0 ? "closed-weekend" : "closed";
};

export function NewDelhiClock({ className }: { className?: string }) {
  const time = useIstTime();
  return (
    <span className={className}>
      New Delhi <span className="num font-medium text-ink">{time ?? "IST"}</span>
      {time && <span className="sr-only"> India Standard Time</span>}
    </span>
  );
}

/** Live office status based on published hours: Monday to Friday, 9:00 AM to 6:00 PM IST. */
export function OfficeStatus() {
  const status = useSyncExternalStore(subscribe, officeStatus, () => null);
  const time = useIstTime();
  if (!status) return <span className="text-muted">Monday to Friday, 9:00 AM to 6:00 PM</span>;
  const open = status === "open";
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1">
      <span className="relative inline-flex size-2.5">
        {open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-fe-green opacity-60" />}
        <span className={`relative inline-flex size-2.5 rounded-full ${open ? "bg-fe-green" : "bg-line-strong"}`} />
      </span>
      <span className="font-medium text-ink">
        {open ? "Office open now" : "Office closed now"}
        <span className="font-normal text-muted">
          {" "}
          · {open ? "until 6:00 PM" : status === "closed-weekend" ? "opens Monday 9:00 AM" : "opens 9:00 AM"} · {time} IST
        </span>
      </span>
    </span>
  );
}
