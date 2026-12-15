import { HeartButton } from "@/components/frames/HeartButton";
import { availabilityLabel } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export type FrameCardFrame = {
  id: string;
  slug: string;
  brand: string;
  model: string;
  color: string;
  price: number | null;
  image: string;
  availability?: string;
};

export function FrameCard({ frame }: { frame: FrameCardFrame }) {
  return (
    <article className="group">
      <Link href={`/eyewear/${frame.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-white">
          <Image
            src={frame.image}
            alt={`${frame.brand} ${frame.model} in ${frame.color}`}
            fill
            className="object-contain p-4"
            sizes="(min-width: 1280px) 20vw, (min-width: 768px) 33vw, 50vw"
          />
          <HeartButton frameId={frame.id} className="absolute right-3 top-3" />
        </div>
        <div className="mt-4 space-y-1">
          <p className="text-xs tracking-[0.18em] text-stone uppercase">{frame.brand}</p>
          <p className="text-lg">{frame.model}</p>
          <p className="text-sm text-stone">{frame.color}</p>
          {frame.availability ? (
            <p className="text-xs tracking-wide text-wood">
              {availabilityLabel(frame.availability)}
            </p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
