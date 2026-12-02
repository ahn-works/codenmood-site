import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { assetUrl } from "@/lib/assets";
import { CONTENT } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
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

const ogImageUrl = assetUrl("/assets/og-startup.png");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title:
    "CODE & MOOD (코드앤무드) — 위치 기반 취향 모임 OOMU · 사주 심리 AI 추천 엔진",
  description:
    "코드앤무드(CODE & MOOD)는 위치 기반 취향 소모임·소셜 매칭 앱 OOMU(우무)와 만세력 기반 사주·심리 LLM 추천 API 엔진을 직접 설계·운영하는 AI 소셜 스타트업입니다.",
  keywords: [
    "코드앤무드",
    "CODE & MOOD",
    "우무",
    "OOMU",
    "동네 모임 앱",
    "위치 기반 소모임",
    "취향 모임 커뮤니티",
    "소셜 매칭 앱",
    "소개팅 앱",
    "호스트 승인제 모임",
    "사주 AI",
    "AI 사주 분석",
    "만세력 AI",
    "심리 성향 분석 AI",
    "AI 궁합 추천",
    "LLM 추천 API",
    "Saju Mind AI",
    "PhotoRoll Galaxy",
    "갤럭시 배경화면 자동 변경",
    "AI 스타트업",
    "Flutter",
    "FastAPI",
    "안심향",
  ],
  authors: [{ name: "Simhyang Ahn", url: "https://github.com/ahn-works" }],
  creator: "CODE & MOOD",
  publisher: "CODE & MOOD",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION
      ? {
          other: {
            "naver-site-verification":
              process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION,
          },
        }
      : {}),
  },
  openGraph: {
    title: "CODE & MOOD (코드앤무드) — AI & Social Product Startup",
    description:
      "위치 기반 취향 모임 앱 OOMU(우무)와 만세력·LLM 기반 사주 심리 AI 추천 엔진을 만드는 스타트업.",
    url: SITE_URL,
    siteName: "CODE & MOOD",
    type: "website",
    locale: "ko_KR",
    alternateLocale: ["en_US"],
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "CODE & MOOD — AI & Social Product Startup (OOMU · Saju & Mind AI · PhotoRoll)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CODE & MOOD (코드앤무드) — AI & Social Product Startup",
    description:
      "위치 기반 취향 모임 앱 OOMU(우무) & 사주·심리 AI 추천 엔진 스타트업.",
    images: [ogImageUrl],
  },
  icons: {
    icon: [
      { url: assetUrl("/assets/favicon.png"), sizes: "512x512", type: "image/png" },
      { url: assetUrl("/assets/favicon-32.png"), sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: assetUrl("/assets/apple-touch-icon.png"), sizes: "180x180" }],
  },
};

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "CODE & MOOD (코드앤무드)",
      alternateName: ["코드앤무드", "CODE & MOOD"],
      url: SITE_URL,
      logo: `${SITE_URL}/assets/favicon.png`,
      email: "contact@codenmood.site",
      telephone: "+82-502-6827-5011",
      founder: {
        "@type": "Person",
        name: "Simhyang Ahn",
        alternateName: "안심향",
        jobTitle: "Founder & Lead Product Engineer",
      },
      sameAs: ["https://github.com/ahn-works"],
      description:
        "위치 기반 취향 커뮤니티 앱 OOMU와 만세력·LLM 기반 사주·심리 AI 추천 엔진을 직접 설계·운영하는 소프트웨어 스타트업.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "CODE & MOOD (코드앤무드)",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: ["ko-KR", "en-US"],
    },
    {
      "@type": "SoftwareApplication",
      name: "OOMU (우무)",
      applicationCategory: "SocialNetworkingApplication",
      operatingSystem: "iOS, Android, Web",
      url: "https://ahn-works.github.io/datating_test/",
      author: { "@id": `${SITE_URL}/#organization` },
      description:
        "GPS 반경 기반 동네 취향 소모임 탐색과 호스트 승인제, 노쇼 방지, 실시간 채팅을 지원하는 소셜 매칭 플랫폼.",
    },
    {
      "@type": "SoftwareApplication",
      name: "Saju & Mind AI Engine",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Cloud API (FastAPI)",
      author: { "@id": `${SITE_URL}/#organization` },
      description:
        "만세력 오행 알고리즘과 파인튜닝 LLM, Vector DB를 결합한 성향 분석 및 소셜 궁합 시너지 추천 API 엔진.",
    },
    {
      "@type": "SoftwareApplication",
      name: "PhotoRoll Galaxy",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Android",
      softwareVersion: "1.0.0",
      url: "https://github.com/ahn-works/photoroll",
      author: { "@id": `${SITE_URL}/#organization` },
      description:
        "Kotlin 네이티브 기반 갤럭시 홈·잠금화면 다이내믹 사진 로테이션 안드로이드 애플리케이션.",
    },
    {
      "@type": "FAQPage",
      mainEntity: CONTENT.ko.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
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
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
      </head>
      <body className="bg-[#FAFAFA] text-slate-900 dark:bg-[#09090B] dark:text-zinc-100 antialiased selection:bg-emerald-500/20 selection:text-emerald-600 dark:selection:text-emerald-300 transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
