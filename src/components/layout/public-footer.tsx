import Link from "next/link";
import { cacheLife } from "next/cache";
import { Info, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { BRAND, ROUTES } from "@/lib/constants";
import { cn, FOCUS_RING } from "@/lib/utils";

const FOOTER_NAV_ITEMS = [
  { label: "Home", href: ROUTES.home },
  { label: "Medicines", href: ROUTES.medicines },
  { label: "Order Guide", href: ROUTES.orderGuide },
  { label: "Store Profile", href: ROUTES.storeProfile },
  { label: "Stock Update History", href: ROUTES.stockHistory },
  { label: "Help", href: ROUTES.help },
] as const;

const STOREFRONT_DISCLOSURE =
  "Demo storefront - live inventory, pharmacy contact details and ordering are not connected.";

/** Cache stable copyright-year annotations under Cache Components prerendering. */
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

/** Shared public footer with working route links and honest verification notices. */
export async function PublicFooter() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="inline-flex min-h-11 items-center gap-2.5">
              <span
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm"
                aria-hidden="true"
              >
                <Plus className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <span
                translate="no"
                className="text-sm font-semibold tracking-tight text-foreground sm:text-base"
              >
                {BRAND.name}
              </span>
            </div>

            <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-muted">
              Find medicine information and connect with your local pharmacy.
            </p>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-border bg-background p-3.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-muted">{STOREFRONT_DISCLOSURE}</p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-3">
            <h2 className="text-sm font-semibold text-foreground">Public navigation</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {FOOTER_NAV_ITEMS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(
                      "inline-flex min-h-11 min-w-11 items-center rounded-lg text-sm text-muted transition-colors duration-150 hover:text-primary",
                      FOCUS_RING,
                    )}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-foreground">Pharmacy information</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Pharmacy identity, licence and pharmacist details are pending verification.
            </p>
            <div className="mt-3">
              <Badge variant="neutral">Details pending verification</Badge>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              <Link
                href={ROUTES.qrPoster}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-lg font-medium text-primary underline-offset-4 transition-colors hover:underline",
                  FOCUS_RING,
                )}
              >
                View printable counter QR poster
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {BRAND.name}. Demo storefront.
          </p>
          <p>Informational demo only.</p>
        </div>
      </Container>
    </footer>
  );
}


