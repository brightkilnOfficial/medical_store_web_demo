export const BRAND = {
  name: "BrightKiln PharmaCare",
  shortName: "BrightKiln",
  region: "Uttar Pradesh, India",
} as const;

export const ROUTES = {
  home: "/",
  medicines: "/medicines",
  storeProfile: "/store-profile",
  stockHistory: "/stock-history",
  orderGuide: "/order-guide",
  help: "/help",
  qrPoster: "/qr-poster",
} as const;

/**
 * Displayed until verified pharmacy, drug licence and pharmacist details
 * are supplied by the store owner. Never replace with fabricated values.
 */
export const DEMO_NOTICE =
  "Demo placeholder: verified pharmacy details, drug licence numbers and pharmacist registration information have not been added yet.";

export const PUBLIC_NAV_ITEMS = [
  { label: "Home", href: ROUTES.home },
  { label: "Medicines", href: ROUTES.medicines },
  { label: "Order Guide", href: ROUTES.orderGuide },
  { label: "Store profile", href: ROUTES.storeProfile },
] as const;

export const PUBLIC_MOBILE_NAV_ITEMS = [
  ...PUBLIC_NAV_ITEMS,
  { label: "Help", href: ROUTES.help },
] as const;




