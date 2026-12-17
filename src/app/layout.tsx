import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionManager } from "@/components/motion/MotionManager";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { allowIndexing, site } from "@/content/site";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";

const display = Manrope({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["500", "600", "700", "800"] });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Higiene e limpeza profissional para empresas`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "higiene profissional",
    "limpeza profissional",
    "produtos de limpeza para empresas",
    "química profissional",
    "papel profissional",
    "doseadores automáticos",
    "DINPQ Portugal",
    "fornecedor de higiene",
    "Santo Tirso",
    "Porto",
    "Lisboa",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_PT", siteName: site.name, url: "/", title: `${site.name} | Higiene e limpeza profissional`, description: site.description },
  twitter: { card: "summary_large_image" },
  robots: allowIndexing
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#08344d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <JsonLd data={organizationLd()} />
        <JsonLd data={websiteLd()} />
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileCtaBar />
        <MotionManager />
      </body>
    </html>
  );
}
