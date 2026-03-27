import { getCurrentBusiness } from "@/lib/get-current-business";

export default async function LocationsPage() {
  const business = await getCurrentBusiness();
  return (
    <div className="flex h-dvh flex-col">
      <header className="flex h-20 items-center justify-between border-b border-border-subtle bg-base px-10">
        <div className="flex items-center gap-6">
          <input
            type="text"
            placeholder="City or zip code"
            className="w-80 rounded-sm border border-border-subtle bg-panel px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:border-border-focus focus:outline-none"
            readOnly
          />
          <button className="flex items-center gap-2 rounded-sm border border-border-subtle bg-panel px-3 py-1.5 text-[13px] text-text-primary">
            All Services
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <button className="px-3 py-1.5 text-[13px] text-text-secondary">
            Distance
          </button>
          <button className="px-3 py-1.5 text-[13px] text-text-secondary">
            Availability
          </button>
        </div>
        <div className="flex items-center gap-2 text-[13px] text-text-secondary">
          <div className="size-1 rounded-full bg-white" />
          1 Lab nearby
        </div>
      </header>

      <main className="grid flex-1 grid-cols-[440px_1fr] overflow-hidden">
        <section className="overflow-y-auto border-r border-border-subtle bg-base p-6">
          <div className="rounded-xl border border-text-primary bg-panel-hover p-6">
            <div className="mb-2 flex justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
                Closest Store
              </span>
              <span className="text-sm text-text-tertiary">0.8 mi</span>
            </div>
            <h3 className="mb-1 text-lg font-medium">{business.location.name}</h3>
            <p className="text-sm text-text-secondary">
              {business.location.address}, {business.location.city},{" "}
              {business.location.state} {business.location.zip}
            </p>
            <div className="mt-5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">
                Next Available Appointments
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {["10:30 AM", "11:15 AM", "1:00 PM"].map((time) => (
                  <button
                    key={time}
                    className="rounded-sm border border-border-subtle bg-base p-1.5 text-center text-xs text-text-secondary hover:border-text-secondary hover:text-text-primary"
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="relative overflow-hidden bg-[#090909]"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, #1a1a1a 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        >
          <div className="absolute left-[40%] top-[30%] flex size-8 -rotate-45 items-center justify-center rounded-[50%_50%_50%_0] bg-text-primary shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            <div className="size-2 rotate-45 rounded-full bg-base" />
          </div>

          <div className="absolute bottom-8 right-8 flex flex-col gap-2">
            <button className="flex size-10 items-center justify-center rounded-sm border border-border-subtle bg-panel text-xl text-white">
              +
            </button>
            <button className="flex size-10 items-center justify-center rounded-sm border border-border-subtle bg-panel text-xl text-white">
              −
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
