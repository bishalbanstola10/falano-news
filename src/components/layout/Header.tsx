"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import MobileSidebar from "./MobileSideBar";

const links = [
  { href: "/", label: "गृहपृष्ठ" },
  { href: "/news", label: "समाचार" },
  { href: "/videos", label: "भिडियो" },
  { href: "/about", label: "हाम्रो बारेमा" },
  { href: "/contact", label: "सम्पर्क" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="top-0 z-30 border-b bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto flex w-[80%] max-w-full items-center justify-between px-4 py-4">
          {/* Brand with logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/falano-logo.png"
              alt="Falano News logo"
              width={64}
              height={64}
              className="h-16 w-16"
              priority
            />
            <span className="text-xl font-bold text-gray-900">Falano News</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:block">
            <ul className="flex items-center space-x-6 text-lg font-medium">
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`hover:text-blue-600 ${
                        active ? "text-blue-600" : "text-gray-700"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden rounded p-2 text-gray-700 hover:bg-gray-100"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            {/* Simple hamburger icon */}
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M3 6h18M3 12h18M3 18h18"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <MobileSidebar open={open} onClose={() => setOpen(false)} links={links} />
    </>
  );
}
