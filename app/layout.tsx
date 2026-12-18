import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ashmi Jayasinghe | Portfolio",
  description: "Explore Ashmi Jayasinghe's projects, skills, and education in Business Analytics and Software Engineering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              history.scrollRestoration = "manual";
              if (location.hash) {
                history.replaceState(null, "", location.pathname + location.search);
              }
              try {
                const key = "portfolio-opening-seen";
                if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !sessionStorage.getItem(key)) {
                  sessionStorage.setItem(key, "1");
                  const root = document.documentElement;
                  root.dataset.portfolioOpening = String(performance.now());
                  setTimeout(() => { delete root.dataset.portfolioOpening; }, 2450);
                }
              } catch {
                // Continue without the opening animation if storage is unavailable.
              }
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
