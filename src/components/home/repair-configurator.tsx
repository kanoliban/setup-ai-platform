"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useBusiness } from "@/components/business-provider";

const BRANDS = [
  { id: "apple", label: "A" },
  { id: "samsung", label: "S" },
  { id: "google", label: "G" },
];

export function RepairConfigurator() {
  const business = useBusiness();
  const [selectedBrand, setSelectedBrand] = useState("apple");
  const [selectedService, setSelectedService] = useState<string>(
    business.services[0].id
  );

  const activeService = business.services.find(
    (s) => s.id === selectedService
  );
  const price = activeService
    ? activeService.price ?? ("diagnosticPrice" in activeService ? (activeService as { diagnosticPrice: number }).diagnosticPrice : 0)
    : 0;

  return (
    <section className="border-t border-border-subtle">
      <div className="mx-auto max-w-[1400px] px-16 py-20">
        <div className="grid grid-cols-[1fr_440px] gap-20">
          <div className="flex items-center justify-center rounded-3xl bg-panel">
            <div className="h-[200px] w-[320px] rounded-3xl border-2 border-border-focus" />
          </div>

          <div>
            <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-text-secondary">
              Standard Edition
            </span>
            <h2 className="mb-2 text-[32px] font-medium tracking-tight">
              Repair Configurator
            </h2>
            <p className="mb-10 text-base text-text-secondary">
              Select your parameters to view real-time pricing.
            </p>

            <div className="mb-8">
              <span className="mb-3 block text-xs font-medium uppercase tracking-wider text-text-secondary">
                Brand
              </span>
              <div className="flex gap-3">
                {BRANDS.map((brand) => (
                  <button
                    key={brand.id}
                    onClick={() => setSelectedBrand(brand.id)}
                    className={cn(
                      "flex size-9 items-center justify-center rounded-sm bg-elevated text-sm",
                      selectedBrand === brand.id
                        ? "border-2 border-text-primary"
                        : "border-2 border-transparent"
                    )}
                  >
                    {brand.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <span className="mb-3 block text-xs font-medium uppercase tracking-wider text-text-secondary">
                Service
              </span>
              <div className="flex flex-col gap-3">
                {business.services
                  .filter((s) => s.price !== null)
                  .map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className={cn(
                        "flex justify-between rounded-sm border px-5 py-5 text-left transition-colors",
                        selectedService === service.id
                          ? "border-text-primary bg-panel"
                          : "border-border-subtle bg-base hover:bg-panel"
                      )}
                    >
                      <span>{service.name}</span>
                      <span className="text-text-secondary">
                        ${service.price}
                      </span>
                    </button>
                  ))}
              </div>
            </div>

            <Link
              href="/book"
              className="block w-full rounded-sm bg-text-primary py-[18px] text-center text-[16px] font-medium text-[#000] transition-opacity hover:opacity-90"
            >
              Book Repair — ${price}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
