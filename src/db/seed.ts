import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { businesses } from "./schema";

const REVIVE_CONTENT = {
  name: "Revive",
  tagline: "Premium Device Repair",
  domain: "revive.setup-ai.com",
  contact: {
    phone: "(555) 000-0000",
    phoneHref: "tel:+15550000000",
    email: "hello@revive.com",
    fromEmail: "bookings@revive.com",
  },
  location: {
    name: "Revive Lab \u2014 SoHo",
    address: "128 Prince St",
    city: "New York",
    state: "NY",
    stateName: "New York",
    zip: "10012",
    timezone: "America/New_York",
    geo: { latitude: 40.7256, longitude: -73.9975 },
    googleMapsEmbed: "",
    googleMapsLink: "https://maps.google.com",
    jurisdiction: "New York",
  },
  hours: {
    openHour: 9,
    closeHour: 17,
    slotDurationMinutes: 90,
    opensDisplay: "9:00 AM",
    closesDisplay: "5:00 PM",
    opensSchema: "09:00",
    closesSchema: "17:00",
    displayHours: [
      { day: "Mon\u2013Fri", time: "9:00 AM \u2013 5:00 PM" },
      { day: "Sat", time: "10:00 AM \u2013 4:00 PM" },
      { day: "Sun", time: "Closed" },
    ],
  },
  services: [
    {
      id: "display",
      name: "Display Assembly",
      description:
        "Complete OLED/LCD replacement. Restores True Tone functionality and original touch responsiveness.",
      price: 129,
    },
    {
      id: "battery",
      name: "Battery Subsystem",
      description:
        "High-capacity cell replacement. Eliminates unexpected shutdowns and restores peak performance.",
      price: 79,
    },
    {
      id: "logic",
      name: "Logic Board",
      description:
        "Micro-soldering and liquid damage recovery. Advanced component-level repair for critical failures.",
      price: null,
      diagnosticPrice: 49,
    },
  ],
  process: [
    { step: 1, title: "Drop Off", description: "Bring your device to any Revive location. Our concierge team will perform a quick initial assessment and log your device into our secure queue.", duration: "10-15 MINS" },
    { step: 2, title: "Diagnose", description: "Specialized technicians perform a comprehensive 40-point inspection to identify the root cause. You receive a detailed report and fixed quote via SMS/Email.", duration: "1-2 HOURS" },
    { step: 3, title: "Repair", description: "We execute the repair using precision Grade-A components in an ESD-safe environment. Every device is calibrated to factory specifications after assembly.", duration: "SAME DAY" },
    { step: 4, title: "Pick Up", description: "A final QA specialist verifies all functions. You are notified that your device is ready for collection, backed by our 12-month standard warranty.", duration: "EST. 5 PM" },
  ],
  faq: [
    { question: "What does the Revive Limited Warranty cover?", answer: "Our warranty covers all parts and labor for 12 months. This includes defects in materials and workmanship for any component replaced by our technicians.", category: "Warranty" },
    { question: "How long does a standard display repair take?", answer: "Most display repairs are completed same-day, typically within 1-2 hours of your scheduled appointment.", category: "Turnaround" },
    { question: "Are diagnostic fees refundable if I proceed with repair?", answer: "Yes. The $49 diagnostic fee is credited toward your repair if you choose to proceed. If you decline the repair, the diagnostic fee is non-refundable.", category: "Pricing" },
    { question: "Can I track my repair status in real-time?", answer: "Yes. After drop-off, you receive a link to track your repair through every stage \u2014 from diagnostics to quality assurance to ready for pickup.", category: "Turnaround" },
  ],
  sustainability: {
    stats: [
      { value: "840k", label: "Components Recycled" },
      { value: "12.4t", label: "CO2 Emissions Offset" },
      { value: "98%", label: "Plastic-Free Packaging" },
    ],
    headline: "Repair is an act of conservation.",
    description:
      "We believe the most sustainable device is the one you already own. By extending hardware lifecycles, we reduce the demand for new manufacturing and the resulting environmental impact.",
  },
  reviews: { rating: 4.8, count: 312, url: "https://google.com/maps" },
  trust: {
    warrantyDays: 365,
    signals: [
      { title: "12-Month Warranty", description: "All parts and labor guaranteed" },
      { title: "Certified Technicians", description: "Apple and Samsung certified" },
      { title: "Grade-A Parts", description: "OEM-equivalent components only" },
    ],
  },
  seo: {
    description: "Precision device repair in New York. Same-day screen, battery, and logic board repairs with 12-month warranty. Book online.",
    shortDescription: "Premium device repair \u2014 same-day service, 12-month warranty.",
  },
};

async function seed() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql);

  console.log("Seeding Revive business...");

  await db.insert(businesses).values({
    slug: "revive",
    themeId: "revive",
    content: REVIVE_CONTENT,
  });

  console.log("Done. Revive business seeded.");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
