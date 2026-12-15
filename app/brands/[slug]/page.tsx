import { FrameCard } from "@/components/frames/FrameCard";
import { BrandCrumb } from "@/components/public/BrandCrumb";
import { framesForBrand, getBrand } from "@/lib/catalog";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();
  const frames = framesForBrand(brand.slug);

  return (
    <div className="page-shell py-12 md:py-16">
      <BrandCrumb brand={{ name: brand.name, slug: brand.slug }} />
      <h1 className="mt-8">
        <Image
          src={brand.logo}
          alt={brand.name}
          width={640}
          height={240}
          className="h-16 w-auto object-contain md:h-20"
        />
      </h1>
      <p className="mt-4 text-stone">{frames.length} frames</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {frames.map((frame) => (
          <FrameCard key={frame.id} frame={frame} />
        ))}
      </div>
    </div>
  );
}
