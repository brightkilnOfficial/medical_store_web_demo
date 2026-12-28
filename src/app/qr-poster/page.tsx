import type { Metadata } from "next";
import { headers } from "next/headers";
import { Suspense } from "react";
import { QrPoster } from "@/components/qr-poster/qr-poster";
import { resolveRequestOrigin } from "@/lib/poster-origin";

export const metadata: Metadata = {
  title: "Counter QR Poster",
  description:
    "Printable BrightKiln PharmaCare counter QR poster linking to the live storefront homepage.",
};

async function QrPosterFromRequest() {
  const requestOrigin = resolveRequestOrigin(await headers());
  return <QrPoster initialOrigin={requestOrigin} />;
}

/** Public printable counter poster; origin is resolved per request, never hardcoded. */
export default function QrPosterPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[720px] px-4 py-16 text-center text-sm text-muted" role="status">
          Preparing counter QR poster...
        </div>
      }
    >
      <QrPosterFromRequest />
    </Suspense>
  );
}
