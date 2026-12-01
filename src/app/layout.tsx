import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { assetUrl } from "@/lib/assets";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://codenmood.site"),
  title: "CODE & MOOD (코드앤무드) — AI & Social Product Startup",
  description:
    "코드앤무드(CODE & MOOD)는 위치 기반 취향 커뮤니티 앱(OOMU)과 도메인 특화 AI 추천 엔진(Saju & Mind AI)을 직접 설계·운영하는 소프트웨어 스타트업입니다.",
  keywords: [
    "CODE & MOOD",
    "코드앤무드",
    "OOMU",
    "우무",
    "Saju Mind AI",
    "AI Startup",
    "Social Discovery",
    "Flutter",
    "FastAPI",
    "안심향",
  ],
  authors: [{ name: "Simhyang Ahn", url: "https://github.com/ahn-works" }],
  openGraph: {
    title: "CODE & MOOD — AI & Social Product Startup",
    description:
      "Building AI-Powered Social Products that Connect People Through Shared Tastes.",
    url: "https://codenmood.site",
    siteName: "CODE & MOOD",
    type: "website",
    locale: "ko_KR",
    alternateLocale: ["en_US"],
  },
  icons: {
    icon: [
      { url: assetUrl("/assets/favicon.png"), sizes: "512x512", type: "image/png" },
      { url: assetUrl("/assets/favicon-32.png"), sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: assetUrl("/assets/apple-touch-icon.png"), sizes: "180x180" }],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CODE & MOOD (코드앤무드)",
  url: "https://codenmood.site",
  email: "contact@codenmood.site",
  telephone: "+82-502-6827-5011",
  founder: {
    "@type": "Person",
    name: "Simhyang Ahn",
    jobTitle: "Founder & Lead Product Engineer",
  },
  sameAs: ["https://github.com/ahn-works"],
  description:
    "Product-driven AI & social startup designing location-based social communities (OOMU) and domain-specific AI recommendation engines.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="bg-[#FAFAFA] text-slate-900 dark:bg-[#09090B] dark:text-zinc-100 antialiased selection:bg-emerald-500/20 selection:text-emerald-600 dark:selection:text-emerald-300 transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
