"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, Plus, Printer, QrCode } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { BRAND, ROUTES } from "@/lib/constants";
import { buildHomepageUrl, isCounterPrintReady, normalizeOrigin } from "@/lib/poster-origin";
import { buildQrSvgPath, generateQrMatrix } from "@/lib/qr-code";
import { cn, FOCUS_RING } from "@/lib/utils";

export interface QrPosterProps {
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

/** Printable counter poster with a QR pointing to the live storefront homepage. */
export function QrPoster({ initialOrigin }: QrPosterProps) {
  const serverOrigin = normalizeOrigin(initialOrigin);
  // window.location.origin is authoritative, including behind reverse proxies.
  const browserOrigin = useSyncExternalStore(
    subscribeToOrigin,
    getBrowserOrigin,
    () => serverOrigin,
  );
  const origin = browserOrigin ?? serverOrigin;

  const targetUrl = useMemo(() => buildHomepageUrl(origin), [origin]);
  const printReady = isCounterPrintReady(origin);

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
    <>
      <div className="bk-no-print border-b border-border bg-surface">
        <Container className="py-8 sm:py-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <Link
                href={ROUTES.home}
                className={cn(
                  "inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-medium text-muted transition-colors hover:text-primary",
                  FOCUS_RING,
                )}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to home
              </Link>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                Counter QR poster
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={printReady ? "success" : "warning"} dot>
                  {printReady ? "Ready to print" : "Development preview"}
                </Badge>
                <span className="text-sm text-muted">
                  {targetUrl
                    ? "Verify the live storefront address printed on the poster."
                    : "Determining the live storefront address..."}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              <Button
                onClick={() => window.print()}
                disabled={!qr || !printReady}
                leftIcon={<Printer className="h-4 w-4" aria-hidden="true" />}
              >
                Print / Save as PDF
              </Button>
              <p className="max-w-[34ch] text-xs leading-relaxed text-muted sm:text-right">
                {printReady
                  ? "Opens your browser print dialog - choose Save as PDF."
                  : "Printing is disabled until this poster uses a public HTTPS address."}
              </p>
            </div>
          </div>

          {!printReady && targetUrl ? (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-xl border border-warning/30 bg-warning-soft p-4 text-sm text-foreground"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
              <div>
                <p className="font-semibold">Preview only - do not print for counter use</p>
                <p className="mt-1 leading-relaxed text-muted">
                  This QR encodes{" "}
                  <code className="break-all font-mono text-foreground">{targetUrl}</code>, a local or
                  non-HTTPS development address. Deploy the storefront over HTTPS before printing or
                  displaying the poster at the pharmacy counter.
                </p>
              </div>
            </div>
          ) : null}
        </Container>
      </div>

      <Container className="py-8 sm:py-12">
        <div className="mx-auto flex max-w-[720px] flex-col items-center">
          <article
            className="bk-poster"
            aria-label="Printable BrightKiln PharmaCare counter QR poster"
          >
            {!printReady ? (
              <div className="bk-poster-preview-ribbon">
                DEVELOPMENT PREVIEW - NOT FOR COUNTER PRINTING
              </div>
            ) : null}

            <div className="bk-poster-brand">
              <span className="bk-poster-brand-icon" aria-hidden="true">
                <Plus className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span translate="no" className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {BRAND.name}
              </span>
            </div>

            <h1 className="bk-poster-title">Scan to open our storefront</h1>
            <p className="bk-poster-instruction">
              Point your phone camera at the QR code below to open the {BRAND.name} homepage.
            </p>

            {qr && targetUrl ? (
              <div className="bk-poster-qr-frame">
                <svg
                  className="bk-poster-qr"
                  viewBox={`0 0 ${qr.viewBoxSize} ${qr.viewBoxSize}`}
                  role="img"
                  aria-label={`QR code linking to ${targetUrl}`}
                  shapeRendering="crispEdges"
                >
                  <rect width={qr.viewBoxSize} height={qr.viewBoxSize} fill="#ffffff" />
                  <path d={qr.path} fill="#0f172a" />
                </svg>
              </div>
            ) : (
              <div
                role="status"
                className="bk-poster-qr-frame flex items-center justify-center gap-2 text-sm text-muted"
              >
                <QrCode className="h-5 w-5 shrink-0" aria-hidden="true" />
                Waiting for the storefront address...
              </div>
            )}

            <div className="bk-poster-link-block">
              <p className="bk-poster-label">Encoded link - check before printing</p>
              <p className="bk-poster-url">{targetUrl ?? "Address unavailable"}</p>
            </div>

            <p className="bk-poster-disclosure">
              Pharmacy name, licence number, address and phone details are pending verification and
              are intentionally not shown.
            </p>
          </article>

          <p className="bk-no-print mt-5 text-center text-xs leading-relaxed text-muted">
            Check the encoded link above before printing. This page does not download a PDF directly
            - use Print / Save as PDF in your browser.
          </p>
        </div>
      </Container>
    </>
  );
}
