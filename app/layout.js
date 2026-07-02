import "./globals.css";

export const metadata = {
  title: "FixNCode Innovations - Innovating Digital Solutions",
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
    title: "FixNCode Innovations - Innovating Digital Solutions",
    description:
      "Custom software, mobile apps, cloud solutions, survey equipment repairs, and IT services from Lilongwe, Malawi.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "FixNCode Innovations" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FixNCode Innovations - Innovating Digital Solutions",
    description: "Custom software, mobile apps, and IT services from Lilongwe, Malawi.",
    images: ["/og-image.png"],
    creator: "@FixNcodeMW",
  },
  alternates: { canonical: "https://www.fixncodeinnovations.com" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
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
      <body className="antialiased">{children}</body>
    </html>
  );
}
