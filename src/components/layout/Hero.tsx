"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex flex-row items-center justify-center isolate bg-neutral-900 text-white h-screen md:mb-24 overflow-hidden">
      <div className="mx-auto px-4 py-16 text-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-3xl font-bold leading-tight md:text-6xl"
        >
          फलानो न्युजमा स्वागत छ।
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="mt-4 max-w-2xl mx-auto text-neutral-200 text-2xl"
        >
          फलानो न्युजले भ्रष्टाचार, ढिलासुस्ति, अनियमितता र राष्ट्रिय सराेकारका
          बिषयहरुमा खराे बहस गर्दै आईरहेकाे छ।
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          className="mt-6 flex gap-4 justify-center"
        >
          <Link
            href="/news"
            className="inline-flex items-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-neutral-900 hover:opacity-90"
          >
            समाचार
          </Link>
          <Link
            href="/videos"
            className="inline-flex items-center rounded-md border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
          >
            भिडियो
          </Link>
        </motion.div>

        {/* Floating decorative circle in background (optional) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2, scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-white/10 blur-3xl"
        />
      </div>
    </section>
  );
}
