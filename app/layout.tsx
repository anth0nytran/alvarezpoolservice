import type { Metadata } from "next";
import { DM_Sans, Montserrat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bodyFont = DM_Sans({
  variable: "--font-app-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const displayFont = Montserrat({
  variable: "--font-app-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const monoFont = JetBrains_Mono({
  variable: "--font-app-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://alvarezpoolservice.com'),
  title: "Pool Maintenance & Repair in Houston, TX | Alvarez Pool Service",
  description: "Houston's trusted pool maintenance & repair service. 12+ years experience, 5-star rated. Serving Houston, Bellaire, Pearland, Memorial, The Heights & Meyerland. Free estimates — call (832) 489-8941.",
  keywords: ['pool maintenance houston', 'pool repair houston tx', 'pool service near me', 'pool cleaning houston', 'pool pump repair', 'green pool recovery houston', 'pool equipment installation', 'pool service bellaire tx', 'pool service pearland', 'swimming pool repair near me', 'alvarez pool service'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Pool Maintenance & Repair | Alvarez Pool Service — Houston TX",
    description: "Expert pool care you can count on. Weekly maintenance, repairs, equipment installation & more. Fast response. Free estimates — call or text anytime.",
    url: 'https://alvarezpoolservice.com',
    siteName: 'Alvarez Pool Service',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/pool/home_hero.jpg',
        width: 1366,
        height: 1025,
        alt: 'Alvarez Pool Service — Trusted Pool Maintenance in Houston TX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Houston Pool Maintenance & Repair | Alvarez Pool Service",
    description: "Professional pool maintenance, repair, and equipment services for Houston and surrounding areas. Fast response, free estimates.",
    images: ['/pool/home_hero.jpg'],
  },
  icons: {
    icon: '/pool/alvarez_pool_logo.svg',
    shortcut: '/pool/alvarez_pool_logo.svg',
    apple: '/pool/alvarez_pool_logo.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const gscVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Alvarez Pool Service",
              "image": "https://alvarezpoolservice.com/pool/alvarez_pool_logo.svg",
              "@id": "https://alvarezpoolservice.com",
              "url": "https://alvarezpoolservice.com",
              "telephone": "+18324898941",
              "description": "Professional pool maintenance, repair, and equipment services for residential clients in Houston and surrounding areas. Fast response and free estimates.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Houston",
                "addressRegion": "TX",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 29.7604,
                "longitude": -95.3698
              },
              "areaServed": [
                { "@type": "City", "name": "Houston" },
                { "@type": "City", "name": "Bellaire" },
                { "@type": "City", "name": "Pearland" },
                { "@type": "City", "name": "Memorial" },
                { "@type": "City", "name": "The Heights" },
                { "@type": "City", "name": "Meyerland" }
              ],
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "5.0",
                "reviewCount": "20",
                "bestRating": "5"
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                "opens": "09:00",
                "closes": "18:00"
              },
              "priceRange": "$$",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Pool Maintenance & Repair Services",
                "itemListElement": [
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Pool Maintenance" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Pool Repair" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Equipment Installation" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Green Pool Recovery" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Pump & Filter Service" } },
                  { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Chemical Balancing" } }
                ]
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Alvarez Pool Service",
              "alternateName": ["Alvarez Pool Service Houston", "AlvarezPoolService.com"],
              "url": "https://alvarezpoolservice.com"
            })
          }}
        />
        {gaId ? (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}></script>
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}');
                `,
              }}
            />
          </>
        ) : null}
        {gscVerification ? (
          <meta name="google-site-verification" content={gscVerification} />
        ) : null}
      </head>
      <body
        className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
