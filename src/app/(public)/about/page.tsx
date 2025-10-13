"use client";

import { motion, Variants, useScroll, useTransform } from "framer-motion";
import React, { useRef } from "react";

// A simple Spacer component placeholder
const Spacer = ({ size }: { size: "xl" }) => {
  const height = size === "xl" ? "h-24" : "h-12";
  return <div className={height} />;
};

// Shared gradient backgrounds
const GRADIENTS = [
  "bg-[radial-gradient(90%_80%_at_50%_20%,#1f2937_0%,#0b1220_60%,#0b1220_100%)]",
  "bg-[radial-gradient(90%_80%_at_50%_20%,#0f172a_0%,#111827_65%,#0b1220_100%)]",
  "bg-[radial-gradient(90%_80%_at_50%_20%,#111827_0%,#1f2937_60%,#0b1220_100%)]",
  "bg-[radial-gradient(90%_80%_at_50%_20%,#0b1220_0%,#0f172a_55%,#1f2937_100%)]",
];

// --- VARIANTS FOR DRAMATIC TEXT ENTRY ---

// 1. Text Container (staggered delay after background)
const textContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.3, // Delay for text to appear
      staggerChildren: 0.15,
    },
  },
};

// 2. Individual Text Lines (quick entry)
const lineVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

// --- BLOCK COMPONENT WITH PARALLAX ---

function Block({
  title,
  subtitle,
  gradient,
}: {
  title: string;
  subtitle: string;
  gradient: string;
}) {
  // 1. Create a ref to track the component's position
  const targetRef = useRef(null);

  // 2. useScroll tracks the scroll progress of the target element
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"], // Start tracking when bottom of viewport hits top of element, end when top of viewport hits bottom of element
  });

  // 3. useTransform maps the scroll progress (0 to 1) to a motion value
  // Here, we move the background vertically from -25% to 25%
  const y = useTransform(scrollYProgress, [0, 1], ["-25%", "25%"]);

  return (
    <section
      ref={targetRef}
      className="relative h-[70vh] min-h-[420px] overflow-hidden rounded-2xl shadow-2xl"
    >
      {/* Background with parallax motion */}
      <motion.div
        style={{ y }} // Apply the parallax transformation here
        className={`absolute -inset-20 ${gradient}`} // Increased inset for movement
        aria-hidden
      />

      {/* Dark overlay for contrast */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        aria-hidden
      />

      {/* Foreground content with staggered entry */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-[80%] px-6">
          <motion.div
            className="max-w-3xl text-white"
            variants={textContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.5, once: true }}
          >
            {/* Title */}
            <motion.h2
              className="text-3xl font-bold tracking-tight md:text-5xl"
              variants={lineVariants}
            >
              {title}
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              className="mt-5 text-xl text-white/90"
              variants={lineVariants}
            >
              {subtitle}
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// --- EXPORT COMPONENT (AboutPage) ---

export default function AboutPage() {
  return (
    <div className="space-y-16 py-10">
      {/* Intro */}
      <section className="mx-auto w-[80%] px-4">
        <h1 className="text-center text-4xl font-extrabold text-black-800 md:text-5xl">
          हाम्राबारे
        </h1>
      </section>

      <Block
        title="१) भ्रष्टाचारविरुद्ध"
        subtitle="हामी शक्तिको दुरुपयोग, अनियमितता र ठेक्का–काण्ड जस्ता विषयमा प्रमाणसहित अनुसन्धानात्मक पत्रकारिता गर्छौं। सार्वजनिक पैसाको हिसाब–किताब जनतासामु पारदर्शी बनाउँदैछौं।"
        gradient={GRADIENTS[0]}
      />

      <Block
        title="२) घुसखोरी विरुद्ध"
        subtitle="साना–ठूला घुस, कार्यालयमा हुने अनियमितता, सरकारी सेवामा हुने भ्रष्टाचारदेखि उच्च तहसम्मका घुसकाण्डसम्म — तथ्य, डेटा र समुदायको आवाजसहित प्रस्तुत गर्छौं। हाम्रो उद्देश्य उत्तेजना होइन, सन्दर्भ बुझ्दै समाधान खोज्नु हो।"
        gradient={GRADIENTS[1]}
      />

      <Block
        title="३) तत्काल महत्त्वका घटनामा केन्द्रित"
        subtitle="आकस्मिक वा ठूलो प्रभाव पार्ने घटनामा छिटो तर पुष्टि भएको जानकारीलाई प्राथमिकता दिन्छौं। हल्लाभन्दा तथ्य र विश्वसनीय स्रोतहरू हाम्रो आधार हो।"
        gradient={GRADIENTS[2]}
      />

      <Block
        title="४) जनताप्रति जवाफदेही"
        subtitle="हाम्रो उत्तरदायित्व जनताप्रति हो। कुनै गुप्त एजेन्डा छैन—सम्पादकीय स्वतन्त्रता, नैतिक मापदण्ड र पारदर्शिता हाम्रो निर्देशिका हो।"
        gradient={GRADIENTS[3]}
      />

      <Spacer size="xl" />
    </div>
  );
}
