import type { BusinessConfig } from "@/types/business";

export function ServiceCards({ services }: { services: BusinessConfig["services"] }) {
  return (
    <section className="mx-auto max-w-[1400px] px-16 py-20">
      <div className="mb-6 flex items-center gap-2 text-[13px] text-text-secondary before:size-1 before:rounded-full before:bg-text-primary before:content-['']">
        Services
      </div>
      <div className="grid grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.id}
            className="flex h-full flex-col rounded-xl border border-transparent bg-panel p-10 transition-all hover:-translate-y-1 hover:border-border-subtle hover:bg-panel-hover"
          >
            <div className="mb-8 flex size-14 items-center justify-center rounded-md border border-border-subtle bg-elevated">
              <ServiceIcon id={service.id} />
            </div>
            <h3 className="mb-2 text-xl font-medium tracking-tight">
              {service.name}
            </h3>
            <p className="text-base leading-relaxed text-text-secondary">
              {service.description}
            </p>
            <div className="mt-auto pt-6 font-medium">
              {service.price
                ? `From $${service.price}`
                : `Diagnostic $${service.diagnosticPrice}`}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case "display":
      return (
        <div className="h-8 w-5 rounded border-2 border-text-secondary" />
      );
    case "battery":
      return (
        <div className="h-3.5 w-7 rounded-sm border-2 border-text-secondary" />
      );
    case "logic":
      return (
        <div className="size-5 rotate-45 rounded-[0_50%_50%_50%] border-2 border-text-secondary" />
      );
    default:
      return null;
  }
}
