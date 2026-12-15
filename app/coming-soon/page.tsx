import { NotifyForm } from "@/components/public/NotifyForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blaze Eyewear Studio — Coming Soon",
  description: "Blaze Eyewear Studio is opening in Snellville, GA.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Blaze Eyewear Studio — Coming Soon",
    description: "Blaze Eyewear Studio is opening in Snellville, GA.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Blaze Eyewear Studio",
      },
    ],
  },
};

export default async function ComingSoonPage({
  searchParams,
}: {
  searchParams: Promise<{ joined?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="flex min-h-dvh flex-col items-center bg-ivory px-6 pb-16 pt-24">
      <p className="fixed inset-x-0 top-0 z-40 border-b border-charcoal/10 bg-ivory/95 py-2 text-center text-xs tracking-[0.28em] text-stone backdrop-blur-md">
        OPENING SPRING 2027
      </p>
      <div className="lockup">
        <div className="logo-mark">
          <img
            src="/bes-logo.png"
            alt="Blaze Eyewear Studio"
            width={1024}
            height={576}
            className="block h-36 w-auto sm:h-44"
          />
          <span className="logo-shimmer" aria-hidden="true" />
        </div>
        <h1 className="ignite-line mt-1 text-center font-serif text-4xl italic leading-tight text-[#FB5B04] md:text-5xl">
          Ignite your style
        </h1>
      </div>
      <p className="mt-4 max-w-md text-center leading-7 text-charcoal/80">
        A new eyewear experience is coming to Snellville.
      </p>
      <p className="mt-2 text-center text-sm text-charcoal/70">
        2250 Scenic Hwy N, Suite F, Snellville, GA
      </p>
      <ul className="mt-12 grid w-full max-w-3xl grid-cols-3 gap-3 text-center sm:gap-10">
        <li>
          <GlassesMark />
          <p className="mt-3 text-xs font-medium leading-4 text-charcoal sm:text-base">Curated Eyewear</p>
          <p className="mt-1 text-[11px] leading-4 text-charcoal/70 sm:text-sm">Distinctive frames.</p>
        </li>
        <li>
          <StyleMark />
          <p className="mt-3 text-xs font-medium leading-4 text-charcoal sm:text-base">Personal Style</p>
          <p className="mt-1 text-[11px] leading-4 text-charcoal/70 sm:text-sm">Uniquely yours.</p>
        </li>
        <li>
          <ServiceMark />
          <p className="mt-3 text-xs font-medium leading-4 text-charcoal sm:text-base">Expert Service</p>
          <p className="mt-1 text-[11px] leading-4 text-charcoal/70 sm:text-sm">Precision in every fit.</p>
        </li>
      </ul>
      <div className="mt-14 w-full max-w-md text-center">
        <h2 className="font-serif text-2xl text-charcoal">Be the first to know.</h2>
        <p className="mt-2 text-sm text-charcoal/70">Opening updates and exclusive offers.</p>
        <NotifyForm initialDone={params.joined === "1"} />
      </div>
      <footer className="mt-14 flex flex-col items-center gap-4">
        <nav className="flex items-center gap-5 text-stone" aria-label="Social and contact">
          <a href="https://www.instagram.com/blazeeyewearstudio" aria-label="Instagram" className="hover:text-charcoal">
            <InstagramIcon />
          </a>
          <a href="https://www.facebook.com/blazeeyewearstudio" aria-label="Facebook" className="hover:text-charcoal">
            <FacebookIcon />
          </a>
          <a href="mailto:info@blazeeyewearstudio.com" aria-label="Email" className="hover:text-charcoal">
            <MailIcon />
          </a>
          <a
            href="https://maps.google.com/?q=2250+Scenic+Hwy+N+Suite+F+Snellville+GA"
            aria-label="Get directions"
            className="hover:text-charcoal"
          >
            <PinIcon />
          </a>
        </nav>
        <p className="text-xs text-stone">© 2026 Blaze Eyewear Studio</p>
      </footer>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M14 9h2.5V6h-2.5C11.6 6 10 7.6 10 10v2H8v3h2v7h3v-7h2.2l.8-3H13v-2c0-.6.4-1 1-1z"
        fill="currentColor"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="11" r="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function GlassesMark() {
  return (
    <svg viewBox="0 0 48 24" className="mx-auto h-7 w-auto" aria-hidden="true">
      <circle cx="12" cy="12" r="7.5" fill="none" stroke="#FB5B04" strokeWidth="2" />
      <circle cx="36" cy="12" r="7.5" fill="none" stroke="#FB5B04" strokeWidth="2" />
      <path d="M19.5 12h9" fill="none" stroke="#FB5B04" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function StyleMark() {
  return (
    <svg viewBox="6 3 20 19" className="mx-auto h-7 w-auto" aria-hidden="true">
      <path
        d="M16 4.5l1.7 6.3 6.3 1.7-6.3 1.7L16 20.5l-1.7-6.3-6.3-1.7 6.3-1.7z"
        fill="none"
        stroke="#FB5B04"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="23.5" cy="8" r="1.7" fill="#FB5B04" />
    </svg>
  );
}

function ServiceMark() {
  return (
    <svg viewBox="0 0 32 32" className="mx-auto h-7 w-auto" aria-hidden="true">
      <circle cx="16" cy="16" r="10" fill="none" stroke="#FB5B04" strokeWidth="1.8" />
      <path
        d="M11.2 16.4l3.1 3.1 6.6-6.8"
        fill="none"
        stroke="#FB5B04"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

