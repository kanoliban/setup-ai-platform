import Link from "next/link";
import { getCurrentBusiness } from "@/lib/get-current-business";

export default async function SustainabilityPage() {
  const business = await getCurrentBusiness();
  return (
    <>
      <section className="border-b border-border-subtle bg-[radial-gradient(circle_at_90%_10%,rgba(230,122,21,0.08)_0%,transparent_50%)] px-16 pb-20 pt-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-6 flex items-center gap-2 text-[13px] text-text-secondary before:size-1 before:rounded-full before:bg-accent-amber before:content-['']">
            Our Responsibility
          </div>
          <div className="max-w-[800px]">
            <h1 className="text-[64px] font-medium leading-[1.05] tracking-[-2px] text-balance">
              {business.sustainability.headline}
            </h1>
            <p className="mt-8 text-[22px] leading-relaxed text-text-secondary">
              {business.sustainability.description}
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="grid grid-cols-3 gap-px border border-border-subtle bg-border-subtle">
          {business.sustainability.stats.map((stat) => (
            <div key={stat.label} className="bg-base px-10 py-16 text-center">
              <div
                className="mb-2 text-[72px] font-medium tracking-[-3px]"
                style={{
                  background: "linear-gradient(145deg, #A45000 0%, #E67A15 40%, #FFB347 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {stat.value}
              </div>
              <div className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-16 py-20">
        <div className="grid grid-cols-2 items-start gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border-subtle bg-panel">
            <div className="absolute -left-[50px] -top-[50px] size-[300px] rounded-full bg-[radial-gradient(circle,rgba(230,122,21,0.15)_0%,transparent_70%)] blur-[40px]" />
            <div className="flex size-full items-center justify-center">
              <div className="flex size-[300px] items-center justify-center rounded-full border border-border-subtle">
                <div className="size-[200px] rounded-full border-2 border-dashed border-accent-amber opacity-40" />
              </div>
            </div>
            <div className="absolute inset-0 flex items-end bg-gradient-to-b from-transparent from-60% to-black/80 p-10">
              <h3 className="text-xl font-medium">
                Closed-loop component recovery program.
              </h3>
            </div>
          </div>

          <div>
            <div className="mb-6 flex items-center gap-2 text-[13px] text-text-secondary before:size-1 before:rounded-full before:bg-accent-amber before:content-['']">
              Impact Strategy
            </div>
            <h2 className="mb-2 text-[32px] font-medium tracking-tight">
              Zero Waste Initiative
            </h2>
            <p className="mb-10 text-base leading-relaxed text-text-secondary">
              Every repair at {business.name} is integrated into a larger
              ecological framework. We don&apos;t just fix devices; we manage the
              entire lifecycle of the parts we replace.
            </p>

            <div className="mb-6 rounded-md border border-border-subtle bg-panel p-8">
              <h4 className="mb-2 text-base font-medium">
                Circular Supply Chain
              </h4>
              <p className="text-sm text-text-secondary">
                Damaged displays and logic boards are sent to specialized
                reclamation centers to extract rare-earth minerals for future
                hardware production.
              </p>
            </div>

            <div className="mb-10 rounded-md border border-border-subtle bg-panel p-8">
              <h4 className="mb-2 text-base font-medium">
                Renewable Energy Operations
              </h4>
              <p className="text-sm text-text-secondary">
                All {business.name} service hubs are powered by 100% renewable
                energy, ensuring our internal processes are as clean as the
                products we maintain.
              </p>
            </div>

            <Link
              href="#"
              className="inline-flex items-center gap-3 rounded-sm border border-border-subtle px-7 py-3.5 text-sm font-medium text-text-primary transition-all hover:border-accent-amber hover:bg-[rgba(230,122,21,0.05)]"
            >
              Read 2024 Impact Report
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="relative border-t border-border-subtle px-16 py-32 text-center">
        <h2 className="mb-2 text-[32px] font-medium tracking-tight">
          Join the circular movement.
        </h2>
        <p className="mx-auto mb-10 max-w-[600px] text-base text-text-secondary">
          Start your repair today and contribute to a more sustainable
          technological future.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/book"
            className="rounded-sm border border-border-subtle bg-text-primary px-7 py-3.5 text-sm font-medium text-black"
          >
            Book a Repair
          </Link>
          <Link
            href="#"
            className="rounded-sm border border-border-subtle px-7 py-3.5 text-sm font-medium text-text-primary"
          >
            Recycle Device
          </Link>
        </div>
      </section>
    </>
  );
}
