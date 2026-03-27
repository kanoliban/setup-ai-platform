import { eq } from "drizzle-orm";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import type { BusinessConfig } from "@/types/business";

export async function getBusinessBySlug(slug: string): Promise<BusinessConfig> {
  const row = await db.query.businesses.findFirst({
    where: eq(businesses.slug, slug),
  });

  if (!row) {
    throw new Error(`Business not found: ${slug}`);
  }

  return row.content as BusinessConfig;
}

export async function getBusinessByDomain(domain: string): Promise<BusinessConfig> {
  const row = await db.query.businesses.findFirst({
    where: eq(businesses.customDomain, domain),
  });

  if (!row) {
    throw new Error(`Business not found for domain: ${domain}`);
  }

  return row.content as BusinessConfig;
}

export async function getBusinessWithMeta(slug: string) {
  const row = await db.query.businesses.findFirst({
    where: eq(businesses.slug, slug),
  });

  if (!row) {
    throw new Error(`Business not found: ${slug}`);
  }

  return {
    id: row.id,
    slug: row.slug,
    themeId: row.themeId,
    content: row.content as BusinessConfig,
    calendarId: row.calendarId,
    calendarCredentials: row.calendarCredentials,
    cancelTokenSecret: row.cancelTokenSecret,
  };
}
