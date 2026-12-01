import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "wouter";
import { Instagram, Mail, MapPin } from "lucide-react";
import logo from "@/assets/dnd-cafe-logo-badge.png";

// ===== Reopening config =====
// DnD Cafe reopens at its new location at the start of Saturday, Dec 5, 2026 (Toronto time).
const REOPEN_AT_MS = Date.parse("2026-12-05T00:00:00-05:00");
const NEW_ADDRESS = "6923 Steeles Ave W, Unit 2";
const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=6923+Steeles+Ave+W+Unit+2+Etobicoke+ON+M9W+6K7";

const INSTAGRAM_URL = "https://www.instagram.com/dndcafe.to/";
const EMAIL = "dndcafe.to@gmail.com";

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function CountdownPage({ now }: { now: number }) {
  const diff = Math.max(0, REOPEN_AT_MS - now);
  const units = [
    { value: Math.floor(diff / 86_400_000), label: "Days" },
    { value: Math.floor(diff / 3_600_000) % 24, label: "Hours" },
    { value: Math.floor(diff / 60_000) % 60, label: "Minutes" },
    { value: Math.floor(diff / 1_000) % 60, label: "Seconds" },
  ];

  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-16 text-foreground"
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, rgba(147,83,26,0.05) 0, rgba(147,83,26,0.05) 1px, transparent 1px, transparent 14px)",
      }}
    >
      {/* elegant double-line frame, like a cafe menu card */}
      <div className="pointer-events-none absolute inset-3 rounded-xl border border-primary/25" />
      <div className="pointer-events-none absolute inset-5 rounded-lg border border-primary/15" />
      {/* soft glow behind the logo */}
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/50 blur-3xl" />

      <div className="animate-fade-up relative z-10 mx-auto flex w-full max-w-xl flex-col items-center text-center">
        <img
          src={logo}
          alt="DnD Cafe logo"
          className="h-40 w-40 rounded-full object-cover shadow-xl ring-1 ring-border md:h-44 md:w-44"
        />
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Diriye &amp; Delights
        </p>

        <h1 className="mt-6 font-display text-4xl font-bold leading-tight md:text-5xl">
          We&rsquo;re Moving!
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          Our doors are closed while we put the finishing touches on our new
          place. Same coffee, same people &mdash; a brand new space to enjoy
          it in. We can&rsquo;t wait to welcome you back.
        </p>

        <div className="mt-10 flex items-stretch justify-center gap-3">
          {units.map((u) => (
            <div
              key={u.label}
              className="flex w-[4.5rem] flex-col items-center rounded-xl bg-primary py-3 text-primary-foreground shadow-lg shadow-primary/20 md:w-20"
            >
              <span className="font-display text-3xl font-bold tabular-nums md:text-4xl">
                {pad(u.value)}
              </span>
              <span className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] opacity-80">
                {u.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-10 font-display text-xl md:text-2xl">
          Doors open Saturday, December 5
        </p>
        {NEW_ADDRESS && (
          <div className="mt-3 flex flex-col items-center gap-1">
            <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" /> {NEW_ADDRESS}
            </p>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-primary hover:underline"
            >
              Get directions
            </a>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
          >
            <Instagram className="h-4 w-4" /> @dndcafe.to
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
          >
            <Mail className="h-4 w-4" /> {EMAIL}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function RelocationGate({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (Date.now() >= REOPEN_AT_MS) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // Until reopening, every public page shows the countdown.
  // /admin stays reachable so staff can still sign in during the closure.
  const gated = now < REOPEN_AT_MS && !location.startsWith("/admin");
  if (gated) return <CountdownPage now={now} />;
  return <>{children}</>;
}
