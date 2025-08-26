"use client";

import { ParallaxProvider } from "react-scroll-parallax";
import { ReactQueryProvider } from "@/components/providers/ReactQueryProvider";

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ParallaxProvider>
      <ReactQueryProvider>{children}</ReactQueryProvider>
    </ParallaxProvider>
  );
}
