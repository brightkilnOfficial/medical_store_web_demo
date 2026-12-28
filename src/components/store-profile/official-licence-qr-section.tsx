import Image from "next/image";
import { QrCode, ShieldOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { STORE_PROFILE_CONFIG } from "@/lib/store-config";

/** Shows an original authority-issued QR only when supplied; never generates a fake one. */
export function OfficialLicenceQrSection() {
  const { imageUrl, altText, sourceNote } = STORE_PROFILE_CONFIG.officialLicenceQr;

  return (
    <section
      aria-labelledby="official-licence-qr-heading"
      className="border-t border-border bg-surface py-12 sm:py-16"
    >
      <Container>
        <SectionHeading
          as="h2"
          id="official-licence-qr-heading"
          title="Official licence QR"
          description="Space reserved for the original QR issued with a verified government drug licence."
        />

        <Card as="section" aria-label="Official licence QR status" className="mt-8 max-w-3xl">
          {imageUrl ? (
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="inline-flex shrink-0 items-center justify-center self-start rounded-xl border border-border bg-white p-3">
                <Image
                  src={imageUrl}
                  alt={altText ?? "Original authority-issued drug licence QR code"}
                  width={196}
                  height={196}
                  unoptimized
                />
              </div>
              <div className="min-w-0">
                <Badge variant="neutral" dot>
                  Original authority QR supplied
                </Badge>
                <CardTitle as="h3" className="mt-3 text-lg">
                  Authority-issued licence QR
                </CardTitle>
                <CardDescription className="mt-2">
                  {sourceNote ??
                    "Verify this QR using the official licensing authority channel before relying on it."}
                </CardDescription>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="neutral" dot>
                  Unavailable - demo placeholder
                </Badge>
                <Badge variant="danger" className="text-red-700">Not a valid official QR</Badge>
              </div>
              <CardTitle as="h3" className="mt-4 text-lg">
                No authority-issued licence QR has been supplied
              </CardTitle>
              <CardDescription className="mt-2 max-w-[65ch]">
                An original QR issued by the licensing authority will be shown here only when it is
                supplied and verified. No QR is generated for the fictional Form 20 or Form 21
                demonstration records, and any QR visible inside the third-party sample document
                images above is not an official QR for BrightKiln PharmaCare. This page does not
                claim government verification.
              </CardDescription>
              <div
                aria-hidden="true"
                className="mt-5 flex h-40 w-40 items-center justify-center rounded-xl border-2 border-dashed border-border-strong bg-background text-muted"
              >
                <div className="flex flex-col items-center gap-2">
                  <QrCode className="h-10 w-10" strokeWidth={1.25} />
                  <ShieldOff className="h-5 w-5" strokeWidth={1.5} />
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Placeholder shown in place of an official licence QR.
              </p>
            </>
          )}
        </Card>
      </Container>
    </section>
  );
}
