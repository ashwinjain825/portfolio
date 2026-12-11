import type { Metadata, Viewport } from "next";
import {
  Inter,
  JetBrains_Mono,
  Silkscreen,
  Space_Grotesk,
} from "next/font/google";
import "@/styles/globals.scss";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://ashwinjain825.web.app"
  ),
  title: "Ashwin Jain — AI & Data Science Developer Portfolio",
  description:
    "Personal developer portfolio of Ashwin Jain — B.Tech Artificial Intelligence & Data Science undergraduate at IIITDM Kurnool, open-source Python library author (bigcalc, SeekerKit), full-stack developer, and competitive programmer.",
  keywords: [
    "Ashwin Jain",
    "IIITDM Kurnool",
    "AI and Data Science",
    "Software Developer",
    "From4",
    "bigcalc",
    "SeekerKit",
    "SyncSwitch",
    "UR1ens",
    "Competitive Programming",
  ],
  authors: [{ name: "Ashwin Jain", url: "https://github.com/ashwinjain825" }],
  openGraph: {
    title: "Ashwin Jain — AI & Data Science Developer Portfolio",
    description:
      "Building practical software, open-source Python libraries, geospatial grids, and IoT systems. B.Tech AI & Data Science at IIITDM Kurnool.",
    type: "website",
    locale: "en_IN",
    siteName: "Ashwin Jain Portfolio",
    images: [
      {
        url: "/images/ashwin-jain.jpg",
        width: 960,
        height: 1120,
        alt: "Ashwin Jain",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashwin Jain — AI & Data Science Developer Portfolio",
    description:
      "Software developer, PyPI package author, and competitive programmer at IIITDM Kurnool.",
  },
};

export const viewport: Viewport = {
  themeColor: "#090b0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${silkscreen.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
