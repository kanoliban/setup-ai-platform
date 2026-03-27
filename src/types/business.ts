export interface BusinessConfig {
  name: string;
  tagline: string;
  domain: string;
  contact: {
    phone: string;
    phoneHref: string;
    email: string;
    fromEmail: string;
  };
  location: {
    name: string;
    address: string;
    city: string;
    state: string;
    stateName: string;
    zip: string;
    timezone: string;
    geo: { latitude: number; longitude: number };
    googleMapsEmbed: string;
    googleMapsLink: string;
    jurisdiction: string;
  };
  hours: {
    openHour: number;
    closeHour: number;
    slotDurationMinutes: number;
    opensDisplay: string;
    closesDisplay: string;
    opensSchema: string;
    closesSchema: string;
    displayHours: Array<{ day: string; time: string }>;
  };
  services: Array<{
    id: string;
    name: string;
    description: string;
    price: number | null;
    diagnosticPrice?: number;
  }>;
  process: Array<{
    step: number;
    title: string;
    description: string;
    duration: string;
  }>;
  faq: Array<{
    question: string;
    answer: string;
    category: string;
  }>;
  sustainability: {
    stats: Array<{ value: string; label: string }>;
    headline: string;
    description: string;
  };
  reviews: {
    rating: number;
    count: number;
    url: string;
  };
  trust: {
    warrantyDays: number;
    signals: Array<{ title: string; description: string }>;
  };
  seo: {
    description: string;
    shortDescription: string;
  };
}
