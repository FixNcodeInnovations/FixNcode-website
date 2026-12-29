import { company, workshopPin } from "@/assets/siteData";
import "./globals.css";
import "./workshop.css";
import Navbar from "./Components/Navbar";
import BackToTop from "./Components/BackToTop";
import WhatsAppButton from "./Components/WhatsAppButton";
import Footer from "./Components/Footer";

export const metadata = {
  title: "FixNCode Innovations | Survey Repairs & Calibration in Lilongwe",
  description:
    "Survey equipment repair and calibration in Lilongwe, Malawi. We service total stations, auto levels and GPS/GNSS receivers and also offer software development.",
  keywords:
    "software development, web development, mobile apps, IT consulting, survey equipment repairs, graphic design, FixNCode, Malawi, Lilongwe",
  authors: [{ name: "FixNCode Innovations" }],
  creator: "FixNCode Innovations",
  publisher: "FixNCode Innovations",
  robots: { index: true, follow: true },
  icons: {
    icon: "/fixncode.svg",
    shortcut: "/fixncode.svg",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://fix-ncode-website.vercel.app",
    siteName: "FixNCode Innovations",
    title: "FixNCode Innovations | Survey Repairs & Calibration in Lilongwe",
    description:
      "Survey equipment repair and calibration in Lilongwe, Malawi. We service total stations, auto levels and GPS/GNSS receivers and also offer software development.",
    images: [{ url: "/photos/auto-level.jpg", width: 1020, height: 765, alt: "FixNCode Innovations" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FixNCode Innovations | Survey Repairs & Calibration in Lilongwe",
    description: "Survey equipment repair and calibration in Lilongwe, Malawi. We service total stations, auto levels and GPS/GNSS receivers and also offer software development.",
    images: ["/photos/auto-level.jpg"],
    creator: "@FixNcodeMW",
  },
  metadataBase: new URL("https://fix-ncode-website.vercel.app"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "FixNCode Innovations",
              url: "https://fix-ncode-website.vercel.app",
              logo: "https://fix-ncode-website.vercel.app/fixncode.svg",
              description:
                "Survey equipment repair and calibration in Lilongwe, Malawi. We service total stations, auto levels and GPS/GNSS receivers and also offer software development.",
              geo: { "@type": "GeoCoordinates", ...workshopPin },
              hasMap: company.mapUrl,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Lilongwe",
                streetAddress: "Behind Simama Hotel, next to the National Library",
                addressCountry: "MW",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+265-993-698-100",
                contactType: "customer service",
                email: "fixncodeinnovations@gmail.com",
              },
              sameAs: [
                "https://www.facebook.com/fixncodeinnovations",
                "https://twitter.com/FixNcodeMW",
                "https://www.linkedin.com/in/fixncode-innovations/",
                "https://www.instagram.com/fixncode_innovations",
              ],
            }),
          }}
        />
      </head>
      <body>
        <Navbar />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </body>
    </html>
  );
}
