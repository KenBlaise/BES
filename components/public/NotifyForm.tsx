"use client";

import { CSSProperties, FormEvent, useEffect, useRef, useState } from "react";

export function NotifyForm({ initialDone = false }: { initialDone?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "done" | "error">(
    initialDone ? "done" : "idle",
  );
  const [sparkAim, setSparkAim] = useState(-35);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== "done") return;
    const svg = doneRef.current?.querySelector("svg");
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const radians = (18 * Math.PI) / 180;
    const localX = (60 * rect.width) / 132;
    const localY = (-11 * rect.width) / 132;
    const tipX = centerX + localX * Math.cos(radians) - localY * Math.sin(radians);
    const tipY = centerY + localX * Math.sin(radians) + localY * Math.cos(radians);
    const aim = Math.atan2(-tipY, window.innerWidth - tipX) * (180 / Math.PI);
    setSparkAim(Math.round(aim * 10) / 10);
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("pending");
    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(response.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="mt-6 flex flex-col items-center" ref={doneRef}>
        <svg viewBox="0 0 132 58" className="signup-glass signup-tilt" aria-hidden="true">
          <defs>
            <clipPath id="signup-lens-clip">
              <path d="M8 16H50C58 16 60 24 58 32C54 48 34 52 20 48C6 44 4 28 8 16Z" />
              <path d="M124 16H82C74 16 72 24 74 32C78 48 98 52 112 48C126 44 128 28 124 16Z" />
            </clipPath>
          </defs>
          <path className="signup-fill" d="M8 16H50C58 16 60 24 58 32C54 48 34 52 20 48C6 44 4 28 8 16Z" />
          <path
            className="signup-rim signup-rim-left"
            d="M8 16H50C58 16 60 24 58 32C54 48 34 52 20 48C6 44 4 28 8 16Z"
            pathLength="1"
          />
          <g className="signup-wink">
            <path className="signup-fill" d="M124 16H82C74 16 72 24 74 32C78 48 98 52 112 48C126 44 128 28 124 16Z" />
            <path
              className="signup-rim signup-rim-right"
              d="M124 16H82C74 16 72 24 74 32C78 48 98 52 112 48C126 44 128 28 124 16Z"
              pathLength="1"
            />
          </g>
          <path className="signup-wink-line" d="M74 18Q100 12 126 18" />
          <g
            className="signup-sparks"
            transform="translate(126 18)"
            style={{ "--spark-aim": `${sparkAim}deg` } as CSSProperties}
          >
            <path className="signup-spark signup-spark-a" d="M4 0Q9 -2 14 0" />
            <path className="signup-spark signup-spark-b" d="M4 0Q9 -2 14 0" />
            <path className="signup-spark signup-spark-c" d="M4 0Q9 -2 14 0" />
          </g>
          <path className="signup-bridge" d="M56 24Q66 14 76 24" pathLength="1" />
          <g clipPath="url(#signup-lens-clip)">
            <rect className="signup-glint" x="-4" y="-36" width="16" height="130" />
          </g>
        </svg>
        <p className="signup-note mt-4 text-sm text-charcoal">You’re on the list.</p>
      </div>
    );
  }

  return (
    <div className="mt-4 w-full max-w-md">
      <form method="post" action="/api/notify" onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="notify-email">
          Email address
        </label>
        <input
          id="notify-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="min-h-12 flex-1 border border-charcoal/20 bg-ivory px-3 text-ink outline-none"
        />
        <button
          type="submit"
          disabled={status === "pending"}
          className="inline-flex min-h-12 items-center justify-center bg-[#FB5B04] px-5 text-sm font-medium text-ivory disabled:opacity-60"
        >
          {status === "pending" ? "Sending…" : "Notify Me"}
        </button>
      </form>
      {status === "error" ? (
        <p className="mt-3 text-sm text-charcoal">Something went wrong. Try again.</p>
      ) : null}
    </div>
  );
}
