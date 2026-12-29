import "./globals.css";
import Navbar from "./Components/Navbar";
import BackToTop from "./Components/BackToTop";
import WhatsAppButton from "./Components/WhatsAppButton";
import Footer from "./Components/Footer";

export const metadata = {
  title: "FixNCode Innovations | Software & Survey Equipment Repair",
  description:
    "FixNCode is a software development company specializing in web development, mobile apps, IT consulting, survey equipment repairs, and graphic design in Lilongwe, Malawi.",
  keywords:
    "software development, web development, mobile apps, IT consulting, survey equipment repairs, graphic design, FixNCode, Malawi, Lilongwe",
  authors: [{ name: "FixNCode Innovations" }],
  creator: "FixNCode Innovations",
  publisher: "FixNCode Innovations",
  robots: { index: true, follow: true },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.fixncodeinnovations.com",
    siteName: "FixNCode Innovations",
    title: "FixNCode Innovations | Software & Survey Equipment Repair",
    description:
      "Custom software, mobile apps, cloud solutions, survey equipment repairs, and IT services from Lilongwe, Malawi.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "FixNCode Innovations" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FixNCode Innovations | Software & Survey Equipment Repair",
    description: "Custom software, mobile apps, and IT services from Lilongwe, Malawi.",
    images: ["/og-image.png"],
    creator: "@FixNcodeMW",
  },
  metadataBase: new URL("https://www.fixncodeinnovations.com"),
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
              "@type": "Organization",
              name: "FixNCode Innovations",
              url: "https://www.fixncodeinnovations.com",
              logo: "https://www.fixncodeinnovations.com/logo.png",
              description:
                "FixNCode is a software development company that specializes in creating innovative solutions for businesses.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Lilongwe",
                addressRegion: "Airwing",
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
