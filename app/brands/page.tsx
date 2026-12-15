import { BrandCrumb } from "@/components/public/BrandCrumb";
import { brands } from "@/lib/catalog";
import Image from "next/image";
import Link from "next/link";

const PLACEHOLDERS = ["Brand", "Brand", "Brand", "Brand", "Brand", "Brand"];

export default function BrandsPage() {
  return (
    <div className="page-shell py-12 md:py-16">
      <BrandCrumb />
      <h1 className="mt-8 text-2xl font-medium leading-tight text-charcoal md:text-3xl">
        Curated Eyewear
      </h1>
      <p className="mt-2 text-lg text-charcoal/70">Every frame, hand selected.</p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((brand) => (
          <Link
            key={brand.slug}
            href={`/brands/${brand.slug}`}
            aria-label={brand.name}
            className="flex min-h-44 items-center justify-center border border-charcoal/10 bg-cream px-8 py-10"
          >
            <Image
              src={brand.logo}
              alt={brand.name}
              width={640}
              height={240}
              className="h-16 w-auto object-contain"
            />
          </Link>
        ))}
        {PLACEHOLDERS.map((label, index) => (
          <div
            key={index}
            className="flex min-h-44 items-center justify-center border border-dashed border-charcoal/20 bg-ivory px-8 py-10 text-sm tracking-[0.18em] text-stone"
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
