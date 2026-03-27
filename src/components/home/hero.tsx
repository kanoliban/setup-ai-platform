import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_50%,rgba(164,80,0,0.1)_0%,transparent_60%)]" />
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-[1.2fr_1fr] items-center gap-20 px-16 py-32">
        <div className="max-w-[560px]">
          <h1 className="mb-6 text-[64px] font-medium leading-[1.05] tracking-[-2px] text-balance">
            Experience the next evolution in repair.
          </h1>
          <p className="mb-10 text-xl text-text-secondary">
            Precision engineering meets expert service. We restore your devices
            to factory condition with unprecedented speed and care.
          </p>
          <Link
            href="/book"
            className="inline-flex items-center rounded-sm border border-white/10 bg-white/[0.08] px-9 py-3.5 text-[15px] font-medium text-text-primary transition-colors hover:bg-white/[0.12]"
          >
            Learn More
          </Link>
        </div>

        <div className="flex justify-center" style={{ perspective: "1000px" }}>
          <div
            className="relative h-[560px] w-[280px] rounded-[44px] border border-border-focus bg-gradient-to-b from-[#222] to-black shadow-[0_40px_80px_rgba(0,0,0,0.9)]"
            style={{ transform: "rotateY(-15deg) rotateX(5deg)" }}
          >
            <div className="absolute inset-[10px] rounded-[36px] bg-gradient-to-br from-white/5 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
