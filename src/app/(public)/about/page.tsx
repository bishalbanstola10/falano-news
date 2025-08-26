"use client";

import { motion, Variants } from "framer-motion";
import Spacer from "@/components/ui/Spacer";

// Shared gradient backgrounds (no images)
const GRADIENTS = [
  "bg-[radial-gradient(90%_80%_at_50%_20%,#1f2937_0%,#0b1220_60%,#0b1220_100%)]",
  "bg-[radial-gradient(90%_80%_at_50%_20%,#0f172a_0%,#111827_65%,#0b1220_100%)]",
  "bg-[radial-gradient(90%_80%_at_50%_20%,#111827_0%,#1f2937_60%,#0b1220_100%)]",
  "bg-[radial-gradient(90%_80%_at_50%_20%,#0b1220_0%,#0f172a_55%,#1f2937_100%)]",
];

// Scroll-triggered variants
const bgVariants: Variants = {
  hidden: { opacity: 0, scale: 1.1, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      // small stagger between heading and paragraph
      staggerChildren: 0.08,
    },
  },
};

const lineVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Block({
  title,
  subtitle,
  gradient,
}: {
  title: string;
  subtitle: string;
  gradient: string;
}) {
  return (
    <section className="relative h-[70vh] min-h-[420px] overflow-hidden rounded-xl">
      {/* Background enters when section hits viewport */}
      <motion.div
        className={`absolute -inset-10 ${gradient}`}
        variants={bgVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.35, once: true }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-black/30" aria-hidden />

      {/* Foreground content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-[80%] px-6">
          <motion.div
            className="max-w-3xl text-white"
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.45, once: true }}
          >
            <motion.h2
              className="text-3xl font-bold md:text-4xl"
              variants={lineVariants}
            >
              {title}
            </motion.h2>
            <motion.p className="mt-3 text-white/90" variants={lineVariants}>
              {subtitle}
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="space-y-12">
      {/* Intro */}
      <section className="mx-auto w-[80%] px-4">
        <h1 className="text-3xl font-bold md:text-4xl text-center">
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

      <Spacer size="md" />
      <Spacer size="md" />
    </div>
  );
}
