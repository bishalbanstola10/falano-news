import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MainWrapper from "@/components/layout/MainWrapper";
import AppProviders from "@/components/providers/ParallaxProvider";

export const metadata: Metadata = {
  title: "Falano News",
  description: "Weekly headlines and videos from Falano News.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh bg-white text-gray-900 antialiased">
        <AppProviders>
          <Header />
          <MainWrapper>{children}</MainWrapper>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
