"use client";

import { createContext, useContext } from "react";
import type { BusinessConfig } from "@/types/business";

const BusinessContext = createContext<BusinessConfig | null>(null);

export function BusinessProvider({
  business,
  children,
}: {
  business: BusinessConfig;
  children: React.ReactNode;
}) {
  return (
    <BusinessContext.Provider value={business}>
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness(): BusinessConfig {
  const ctx = useContext(BusinessContext);
  if (!ctx) {
    throw new Error("useBusiness must be used within a BusinessProvider");
  }
  return ctx;
}
