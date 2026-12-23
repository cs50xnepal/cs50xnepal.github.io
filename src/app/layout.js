import "./globals.css";
import { site } from "@/data/links";
import { images } from "@/config/images";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NavigationProgress from "@/components/NavigationProgress";
import Script from "next/script";

export const metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  title: { default: `${site.name} | ${site.course}`, template: `%s | ${site.name}` },
  description: site.description,
  keywords: ["CS50x Nepal", "CS50 Nepal", "computer science course Nepal", "programming course Nepal", "IOE Purwanchal Campus", "Nitik Rauniyar", "website developer Nepal"],
  authors: [{ name: "Nitik Rauniyar", url: "https://nitikrauniyar.com.np/" }],
  creator: "Nitik Rauniyar",
  publisher: site.name,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    title: `${site.name} | ${site.course}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [{ url: images.og, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.course}`, description: site.description, images: [images.og] },
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": `${site.url.replace(/\/$/, "")}/#organization`,
        name: site.name,
        url: site.url,
        description: site.description,
        location: { "@type": "Place", name: "IOE Purwanchal Campus, Nepal" },
      },
      {
        "@type": "Person",
        "@id": "https://nitikrauniyar.com.np/#person",
        name: "Nitik Rauniyar",
        url: "https://nitikrauniyar.com.np/",
        jobTitle: "Website Developer",
        sameAs: ["https://nitikrauniyar.com.np/"],
        affiliation: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
      },
      {
        "@type": "Course",
        name: site.course,
        description: site.description,
        url: site.url,
        provider: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(()=>{try{const saved=localStorage.getItem("cs50x-nepal-theme");const dark=saved?saved==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.dataset.theme=dark?"dark":"light"}catch{document.documentElement.dataset.theme="light"}})()`,
          }}
        />
      </head>
      <body>
        <NavigationProgress />
        <Navbar />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
