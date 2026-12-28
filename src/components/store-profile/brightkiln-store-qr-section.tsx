"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, QrCode } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { STORE_PROFILE_CONFIG } from "@/lib/store-config";
import { buildRouteUrl, isCounterPrintReady, normalizeOrigin } from "@/lib/poster-origin";
import { buildQrSvgPath, generateQrMatrix } from "@/lib/qr-code";
import { cn, FOCUS_RING } from "@/lib/utils";

export interface BrightKilnStoreQrSectionProps {
  /** Origin derived from the incoming request headers on the server. */
  initialOrigin: string | null;
}

function subscribeToOrigin(): () => void {
  // The browser origin is fixed for the lifetime of the loaded document.
  return () => {};
}

function getBrowserOrigin(): string | null {
  return typeof window === "undefined" ? null : normalizeOrigin(window.location.origin);
}

/**
 * BrightKiln store QR linking to this public Store Profile page on the live origin.
 * Reuses the Phase O QR encoder and origin resolver; not an official government QR.
 */
export function BrightKilnStoreQrSection({ initialOrigin }: BrightKilnStoreQrSectionProps) {
  const serverOrigin = normalizeOrigin(initialOrigin);
  const browserOrigin = useSyncExternalStore(
    subscribeToOrigin,
    getBrowserOrigin,
    () => serverOrigin,
  );
  const origin = browserOrigin ?? serverOrigin;
  const counterPrintReady = isCounterPrintReady(origin);

  const targetUrl = useMemo(
    () => buildRouteUrl(origin, STORE_PROFILE_CONFIG.storeQrRoute),
    [origin],
  );

  const qr = useMemo(() => {
    if (!targetUrl) return null;
    try {
      const matrix = generateQrMatrix(targetUrl);
      const { path, viewBoxSize } = buildQrSvgPath(matrix, 4);
      return { path, viewBoxSize };
    } catch {
      return null;
    }
  }, [targetUrl]);

  return (
    <section
      aria-labelledby="brightkiln-store-qr-heading"
      className="border-t border-border bg-background py-12 sm:py-16"
    >
      <Container>
        <SectionHeading
          as="h2"
          id="brightkiln-store-qr-heading"
          title="BrightKiln store QR"
          description="A store-generated QR that opens this public Store Profile page on the live storefront."
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card as="section" aria-label="BrightKiln store QR details" className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" dot>
                Store QR
              </Badge>
              <Badge variant="neutral">Not a government verification QR</Badge>
            </div>
            <CardTitle as="h3" className="mt-4 text-lg">
              Scan to open the BrightKiln PharmaCare Store Profile
            </CardTitle>
            <CardDescription className="mt-2 max-w-[60ch]">
              This QR is generated from the live storefront address and points only to the public{" "}
              <span className="font-medium text-foreground">/store-profile</span> page. It does not
              verify a drug licence, pharmacist registration, or government approval.
            </CardDescription>

            {!counterPrintReady && targetUrl ? (
              <div
                role="note"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-warning/30 bg-warning-soft p-3.5 text-sm text-foreground"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
                <p className="min-w-0 leading-relaxed text-muted">
                  Development preview: this QR encodes a local or non-HTTPS address. Do not print or
                  display it at the counter until the storefront is published over HTTPS.
                </p>
              </div>
            ) : null}

            <div className="mt-auto border-t border-border pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Encoded public link
              </p>
              <p className="mt-1.5 break-all font-mono text-sm font-medium text-foreground">
                {targetUrl ?? "Address unavailable"}
              </p>
              <Link
                href={STORE_PROFILE_CONFIG.qrPosterRoute}
                className={cn(
                  "mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline",
                  FOCUS_RING,
                )}
              >
                View printable counter QR poster
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </Card>

          <Card
            as="section"
            aria-label="BrightKiln store QR code"
            className="flex flex-col items-center justify-center bg-white text-center"
          >
            {qr && targetUrl ? (
              <svg
                className="h-auto w-full max-w-[260px]"
                viewBox={`0 0 ${qr.viewBoxSize} ${qr.viewBoxSize}`}
                role="img"
                aria-label={`BrightKiln store QR code linking to ${targetUrl}`}
                shapeRendering="crispEdges"
              >
                <rect width={qr.viewBoxSize} height={qr.viewBoxSize} fill="#ffffff" />
                <path d={qr.path} fill="#0f172a" />
              </svg>
            ) : (
              <div
                role="status"
                className="flex min-h-[220px] flex-col items-center justify-center gap-2 text-sm text-muted"
              >
                <QrCode className="h-8 w-8" aria-hidden="true" />
                Waiting for the live storefront address…
              </div>
            )}
            <p className="mt-4 max-w-[38ch] text-xs leading-relaxed text-muted">
              BrightKiln store QR - links to this public page, not an official authority QR.
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}
