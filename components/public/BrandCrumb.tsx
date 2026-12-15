import Link from "next/link";

export function BrandCrumb({
  brand,
  frame,
}: {
  brand?: { name: string; slug: string };
  frame?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-2 text-stone">
        <li>
          {brand ? (
            <Link href="/brands" className="underline">
              All Brands
            </Link>
          ) : (
            <span className="text-ink">All Brands</span>
          )}
        </li>
        {brand ? (
          <>
            <li aria-hidden="true">&gt;</li>
            <li>
              {frame ? (
                <Link href={`/brands/${brand.slug}`} className="underline">
                  {brand.name}
                </Link>
              ) : (
                <span className="text-ink">{brand.name}</span>
              )}
            </li>
          </>
        ) : null}
        {frame ? (
          <>
            <li aria-hidden="true">&gt;</li>
            <li className="text-ink">{frame}</li>
          </>
        ) : null}
      </ol>
    </nav>
  );
}
