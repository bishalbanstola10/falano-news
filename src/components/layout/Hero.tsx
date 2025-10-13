"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center isolate overflow-hidden bg-neutral-900 text-white h-[85vh] md:h-screen md:mb-24">
      {/* Background Blobs Container 
        👇 ADD THE NEW CLASSES HERE 
      */}
      <div className="absolute inset-0 -z-10 hidden md:block">
        {/* First Blob */}
        <motion.div
          animate={{
            x: ["-20%", "20%", "-20%"],
            y: ["-20%", "30%", "-20%"],
          }}
          transition={{
            duration: 25,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className="absolute left-[10%] top-[10%] h-[300px] w-[300px] rounded-full bg-purple-500/30 blur-3xl"
        />
        {/* Second Blob */}
        <motion.div
          animate={{
            x: ["20%", "-30%", "20%"],
            y: ["30%", "-10%", "30%"],
          }}
          transition={{
            duration: 30,
            ease: "easeInOut",
            repeat: Infinity,
            delay: 5,
          }}
          className="absolute bottom-[10%] right-[10%] h-[400px] w-[400px] rounded-full bg-blue-500/30 blur-3xl"
        />
      </div>

      {/* Your Centered Content (no changes below) */}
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
          className="mx-auto mt-4 max-w-2xl text-2xl text-neutral-200"
        >
          फलानो न्युजमा स्वागत छ। फलानो न्युजले भ्रष्टाचार, ढिलासुस्ती,
          अनियमितता र राष्ट्रिय सरोकारका विषयहरूमा खरो बहस गर्दै आइरहेको छ।
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          className="mt-6 flex justify-center gap-4"
        >
          <Link
            href="/news"
            className="inline-flex items-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-neutral-900 hover:opacity-90 !cursor-pointer"
          >
            समाचार
          </Link>
          <Link
            href="/videos"
            className="inline-flex items-center rounded-md border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 !cursor-pointer"
          >
            भिडियो
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
