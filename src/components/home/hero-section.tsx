import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ROUTES } from "@/lib/constants";
import { MedicineSearch } from "@/components/home/medicine-search";

/** Homepage hero: search-first layout inspired by Indian pharmacy storefronts. */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bk-hero-surface border-b border-border"
    >
      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1
            id="hero-heading"
            className="text-[2rem] font-bold leading-[1.12] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.5rem]"
          >
            Your Trusted Local Pharmacy, Just a Search Away.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">
            Find medicines by brand name, generic name or salt composition. Check
            availability and connect with your pharmacy.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-2xl sm:mt-10">
          <MedicineSearch />

          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href={ROUTES.medicines}
              className={buttonVariants({ variant: "outline", size: "md" })}
            >
              <span>Browse Medicines</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <p className="text-center text-xs leading-relaxed text-muted">
              Sample suggestions are demo data. Live availability is not connected.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
