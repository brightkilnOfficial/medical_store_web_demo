import type { Metadata } from "next";
import Link from "next/link";
import { History } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionHeading } from "@/components/ui/section-heading";
import { DEMO_NOTICE, ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Stock Update History",
  description:
    "Public information about pharmacy stock updates for the BrightKiln PharmaCare demo storefront.",
};

export default function StockHistoryPage() {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeading
        as="h1"
        title="Stock Update History"
        description="Review publicly available information about recent pharmacy stock updates."
      />

      <Card as="section" aria-label="Demo notice" className="mt-8 max-w-3xl">
        <Badge variant="primary" dot>
          Demo placeholder
        </Badge>
        <CardDescription className="mt-4">
          This demo is not connected to a live inventory or stock-audit system.
        </CardDescription>
        <CardDescription className="mt-2">{DEMO_NOTICE}</CardDescription>
        <nav aria-label="Breadcrumb" className="mt-6">
          <Link href={ROUTES.home} className={buttonVariants({ variant: "outline" })}>
            Back to home
          </Link>
        </nav>
      </Card>

      <EmptyState
        className="mt-8 max-w-3xl"
        icon={<History className="h-6 w-6" />}
        title="No verified stock update history is available yet."
        description="Stock update records will appear here when verified pharmacy inventory information is connected."
      />
    </Container>
  );
}
