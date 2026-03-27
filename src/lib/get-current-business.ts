import { headers } from "next/headers";
import { getBusinessBySlug } from "./get-business";
import type { BusinessConfig } from "@/types/business";

export async function getCurrentBusiness(): Promise<BusinessConfig> {
  const headersList = await headers();
  const slug = headersList.get("x-business-slug") || "revive";
  return getBusinessBySlug(slug);
}
