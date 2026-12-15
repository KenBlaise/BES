"use client";

import { FrameCard } from "@/components/frames/FrameCard";
import { brands, searchFrames } from "@/lib/catalog";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export function EyewearShowroom() {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const visible = searchFrames(query);

  return (
    <div className="page-shell py-10 md:py-12">
      <p className="text-xs tracking-[0.22em] text-stone">DIGITAL SHOWROOM</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Eyewear</h1>
      <p className="mt-4 max-w-2xl text-base text-stone md:text-lg">
        Browse what Blaze carries. Heart what you love. Then visit the studio to try them on.
      </p>
      {query ? (
        <p className="mt-6 text-sm text-stone">
          {visible.length} {visible.length === 1 ? "frame" : "frames"} for “{query}”
        </p>
      ) : null}

      {brands.map((brand) => {
        const frames = visible.filter((frame) => frame.brandSlug === brand.slug);
        if (frames.length === 0) return null;
        return (
          <section key={brand.slug} className="mt-12">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-serif text-3xl">{brand.name}</h2>
              <Link href={`/brands/${brand.slug}`} className="text-sm underline">
                View brand
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {frames.map((frame) => (
                <FrameCard key={frame.id} frame={frame} />
              ))}
            </div>
          </section>
        );
      })}

      {visible.length === 0 ? (
        <p className="mt-16 text-stone">No frames match that search.</p>
      ) : null}
    </div>
  );
}
