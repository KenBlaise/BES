import { AdminGate } from "@/components/public/AdminGate";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blaze Eyewear Studio",
  robots: { index: false, follow: false },
};

export default async function PreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="flex min-h-dvh items-center justify-center bg-ivory px-6">
      <AdminGate initialError={params.error === "1"} />
    </div>
  );
}
