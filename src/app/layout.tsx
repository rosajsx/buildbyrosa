import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Nav from "@/components/Nav";
import { LangProvider } from "@/context/LangContext";

// `opsz` gives the display cut automatically at headline sizes.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const SITE_TITLE = "Lucas Rosa — build by rosa";
const SITE_DESCRIPTION =
  "Desenvolvedor front-end com foco em React e React Native. Constrói interfaces rápidas, acessíveis e com atenção ao detalhe — do mobile ao desktop.";

export const metadata: Metadata = {
  metadataBase: new URL("https://buildbyrosa.com"),
  title: { default: SITE_TITLE, template: "%s | build by rosa" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "build by rosa",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t=localStorage.getItem('theme');if(t==='light')document.documentElement.classList.add('light');else if(t==='dark')document.documentElement.classList.add('dark');})();` }} />
      </head>
      <body>
        <LangProvider>
          <Nav />
          {children}
          <Analytics />
          <SpeedInsights />
        </LangProvider>
      </body>
    </html>
  );
}
