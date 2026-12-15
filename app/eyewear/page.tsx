import { EyewearShowroom } from "@/components/eyewear/EyewearShowroom";
import { Suspense } from "react";

export default function EyewearPage() {
  return (
    <Suspense>
      <EyewearShowroom />
    </Suspense>
  );
}
