import { getCurrentBusiness } from "@/lib/get-current-business";
import { Hero } from "@/components/home/hero";
import { ServiceCards } from "@/components/home/service-cards";
import { RepairConfigurator } from "@/components/home/repair-configurator";

export default async function Home() {
  const business = await getCurrentBusiness();

  return (
    <>
      <Hero />
      <ServiceCards services={business.services} />
      <RepairConfigurator />
    </>
  );
}
