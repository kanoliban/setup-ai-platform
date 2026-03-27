import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { getCurrentBusiness } from "@/lib/get-current-business";
import { BusinessProvider } from "@/components/business-provider";
import { Sidebar } from "@/components/sidebar";
import { Footer } from "@/components/footer";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const business = await getCurrentBusiness();
  return {
    title: `${business.name} | ${business.tagline}`,
    description: business.seo.description,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const business = await getCurrentBusiness();

  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-dvh">
        <BusinessProvider business={business}>
          <Sidebar />
          <div className="ml-60 flex min-h-dvh flex-1 flex-col">
            <main className="flex-1">{children}</main>
            <Footer businessName={business.name} />
          </div>
        </BusinessProvider>
        <Analytics />
      </body>
    </html>
  );
}
