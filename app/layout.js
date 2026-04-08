import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AnimatedBackground } from "@/components/layout/animated-background";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://nextgendocs.us"),
  title: {
    default: "NextGenDocs | Dental Marketing for Clinics",
    template: "%s | NextGenDocs",
  },
  description:
    "NextGenDocs helps dentists get more patient bookings with simple, clear digital marketing.",
  keywords: [
    "dental marketing",
    "dentist ads",
    "dental clinic SEO",
    "dental lead generation",
    "dentist digital marketing",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "NextGenDocs | Dental Marketing for Clinics",
    description:
      "A one-page dental marketing website focused on helping dentists get more booked patients.",
    url: "https://nextgendocs.us",
    siteName: "NextGenDocs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NextGenDocs | Dental Marketing for Clinics",
    description:
      "Simple digital marketing for dentists who want more patient bookings.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-[#f6f8ff] font-[family-name:var(--font-body)] text-slate-900 antialiased">
        <div className="relative min-h-screen overflow-x-clip">
          <AnimatedBackground />
          <div className="relative z-10 flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </div>
      </body>
    </html>
  );
}
