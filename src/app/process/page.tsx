import { getCurrentBusiness } from "@/lib/get-current-business";

export default async function ProcessPage() {
  const business = await getCurrentBusiness();
  return (
    <div className="mx-auto max-w-[1000px] px-16 py-20">
      <header className="mb-20">
        <span className="mb-4 block text-xs font-semibold uppercase tracking-widest text-text-secondary">
          Our Methodology
        </span>
        <h1 className="text-[56px] font-medium leading-[1.1] tracking-[-1.5px]">
          The Path to <br />
          Restoration.
        </h1>
      </header>

      <div className="relative pl-20">
        <div className="absolute bottom-5 left-8 top-5 w-px bg-border-subtle" />

        {business.process.map((step) => (
          <div key={step.step} className="relative mb-16 last:mb-0">
            <div className="absolute -left-20 top-1/2 flex size-16 -translate-y-1/2 items-center justify-center rounded-full border border-border-subtle bg-base text-2xl font-semibold">
              {String(step.step).padStart(2, "0")}
            </div>
            <div className="grid grid-cols-[1fr_auto] items-center gap-6 rounded-xl border border-border-subtle bg-panel p-10 transition-all hover:translate-x-2 hover:border-border-focus">
              <div className="flex flex-col gap-3">
                <h3 className="text-2xl font-medium tracking-tight">
                  {step.title}
                </h3>
                <p className="leading-relaxed text-text-secondary">
                  {step.description}
                </p>
              </div>
              <div className="flex h-fit items-center justify-center rounded-full border border-border-subtle bg-white/5 px-4 py-2 text-xs font-semibold text-text-secondary">
                {step.duration}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
