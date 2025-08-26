"use client";

import { usePathname } from "next/navigation";

export default function MainWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <main
      className={
        isHome
          ? "mx-auto w-full lg:w-[90%]" // Home = wide
          : "mx-auto max-w-6xl px-4 py-8" // Others = narrow
      }
    >
      {children}
    </main>
  );
}
