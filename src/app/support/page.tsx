import Link from "next/link";
import { FaqAccordion } from "@/components/support/faq-accordion";
import { getCurrentBusiness } from "@/lib/get-current-business";

export default async function SupportPage() {
  const business = await getCurrentBusiness();
  return (
    <div className="mx-auto max-w-[1000px] px-16 py-20">
      <header className="mb-16">
        <h1 className="text-[56px] font-medium leading-[1.1] tracking-[-1.5px]">
          How can we help?
        </h1>
        <p className="mt-4 text-xl text-text-secondary">
          Search our knowledge base or connect with a technical expert.
        </p>
      </header>

      <FaqAccordion />

      <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-panel p-10">
        <div>
          <h2 className="mb-1 text-[32px] font-medium tracking-tight">
            Still have questions?
          </h2>
          <p className="text-base text-text-secondary">
            Chat with a {business.name} specialist for immediate technical
            assistance.
          </p>
        </div>
        <Link
          href={`tel:${business.contact.phoneHref}`}
          className="rounded-sm bg-text-primary px-7 py-3.5 text-[15px] font-medium text-black transition-opacity hover:opacity-90"
        >
          Start Live Chat
        </Link>
      </div>
    </div>
  );
}
