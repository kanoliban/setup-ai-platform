import {
  pgTable,
  serial,
  varchar,
  text,
  jsonb,
  timestamp,
  integer,
  date,
} from "drizzle-orm/pg-core";

export const businesses = pgTable("businesses", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 63 }).unique().notNull(),
  customDomain: varchar("custom_domain", { length: 255 }).unique(),
  themeId: varchar("theme_id", { length: 63 }).default("revive").notNull(),
  content: jsonb("content").notNull(),
  calendarId: varchar("calendar_id", { length: 255 }),
  calendarCredentials: text("calendar_credentials"),
  resendApiKey: varchar("resend_api_key", { length: 255 }),
  cancelTokenSecret: varchar("cancel_token_secret", { length: 255 }),
  stripeSubscriptionId: varchar("stripe_subscription_id", { length: 255 }),
  clerkOrgId: varchar("clerk_org_id", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  businessId: integer("business_id")
    .references(() => businesses.id)
    .notNull(),
  device: varchar("device", { length: 100 }),
  issue: varchar("issue", { length: 100 }),
  date: date("date"),
  timeSlot: varchar("time_slot", { length: 20 }),
  contactName: varchar("contact_name", { length: 200 }),
  contactEmail: varchar("contact_email", { length: 200 }),
  contactPhone: varchar("contact_phone", { length: 50 }),
  calendarEventId: varchar("calendar_event_id", { length: 255 }),
  confirmationCode: varchar("confirmation_code", { length: 20 }),
  status: varchar("status", { length: 20 }).default("confirmed").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
