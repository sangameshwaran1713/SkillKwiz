"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface SkillCardItem {
  id: string;
  src: string;
  alt: string;
  phase: 0 | 1;
  floatDelay: number;
  floatDistance: number;
  /** Subtle extra sway around the PNG's already pre-tilted angle */
  tiltBase: number;
}

const LEFT_CARDS: SkillCardItem[] = [
  {
    id: "skills-2",
    src: "/images/homepage/skills_2.png",
    alt: "Professional in tech environment facing digital grid",
    phase: 0,
    floatDelay: 0,
    floatDistance: -10,
    tiltBase: -1,
  },
  {
    id: "skills-1",
    src: "/images/homepage/skills_1.png",
    alt: "Professional coding at workstation at night",
    phase: 1,
    floatDelay: 1.2,
    floatDistance: 10,
    tiltBase: 1.5,
  },
];

const RIGHT_CARDS: SkillCardItem[] = [
  {
    id: "skills-3",
    src: "/images/homepage/skills_3.png",
    alt: "Professional with glasses working on digital tablet",
    phase: 1,
    floatDelay: 0.6,
    floatDistance: -10,
    tiltBase: -1.5,
  },
  {
    id: "skills-4",
    src: "/images/homepage/skills_4.png",
    alt: "Business professional reviewing verified skill data",
    phase: 0,
    floatDelay: 1.8,
    floatDistance: 10,
    tiltBase: 1,
  },
];

const PHASES = [
  {
    label: "Secure Benchmarking",
    headingLine1: "Authenticate Skills,",
    headingLine2: "Simplify Hiring",
    description:
      "SkillKwiz seeks to benchmark people’s skills in their chosen profession. We conduct skill testing in secure centers with candidate authentication. The skill reports will be available to you, so you no longer have to conduct lengthy technical interviews.",
  },
  {
    label: "Verified Reports",
    headingLine1: "Authenticate Skills,",
    headingLine2: "Simplify Hiring",
    description:
      "SkillKwiz ensures professionals are evaluated accurately in their chosen fields. Our secure testing centers provide authenticated skill assessments, giving you instant access to verified reports—eliminating the need for lengthy technical interviews.",
  },
];

interface AnimatedCardProps {
  card: SkillCardItem;
  isHighlighted: boolean;
  shouldReduceMotion: boolean;
  onSelect: () => void;
  index: number;
  offsetClass?: string;
}

function AnimatedSkillCard({
  card,
  isHighlighted,
  shouldReduceMotion,
  onSelect,
  index,
  offsetClass = "",
}: AnimatedCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      aria-label={`Highlight: ${card.alt}`}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className={`group relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d] focus-visible:ring-offset-2 rounded-2xl cursor-pointer ${offsetClass}`}
    >
      <motion.div
        animate={
          shouldReduceMotion
            ? { scale: isHighlighted ? 1.03 : 0.97, opacity: 1 }
            : {
                y: [0, card.floatDistance, 0],
                rotate: [card.tiltBase, card.tiltBase * -1, card.tiltBase],
                scale: isHighlighted ? 1.05 : 0.96,
                opacity: 1,
              }
        }
        whileHover={shouldReduceMotion ? undefined : { scale: 1.07, rotate: 0 }}
        transition={
          shouldReduceMotion
            ? { duration: 0.25 }
            : {
                y: {
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                  delay: card.floatDelay,
                },
                rotate: {
                  duration: 6,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                  delay: card.floatDelay,
                },
                scale: { duration: 0.45, ease: "easeOut" },
                opacity: { duration: 0.3 },
              }
        }
        className={`relative w-full aspect-[350/521] transition-all duration-300 ${
          isHighlighted
            ? "drop-shadow-[0_18px_28px_rgba(0,65,141,0.28)]"
            : "drop-shadow-[0_10px_18px_rgba(15,23,42,0.16)]"
        }`}
      >
        <Image
          src={card.src}
          alt={card.alt}
          fill
          sizes="(max-width: 768px) 44vw, (max-width: 1280px) 22vw, 220px"
          className="object-contain select-none pointer-events-none"
        />
      </motion.div>
    </motion.button>
  );
}

export default function AuthenticateSkillsSection() {
  const [activePhase, setActivePhase] = useState<0 | 1>(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActivePhase((prev) => (prev === 0 ? 1 : 0));
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  const currentContent = PHASES[activePhase];

  return (
    <section
      className="py-16 md:py-24 bg-white overflow-x-clip"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          {/* Left pair — both images side-by-side & staggered so EVERY image is clearly visible */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 sm:gap-5 items-center">
            {LEFT_CARDS.map((card, i) => (
              <AnimatedSkillCard
                key={card.id}
                card={card}
                index={i}
                isHighlighted={activePhase === card.phase}
                shouldReduceMotion={shouldReduceMotion}
                onSelect={() => setActivePhase(card.phase)}
                offsetClass={i === 0 ? "-mt-4 sm:-mt-6" : "mt-6 sm:mt-10"}
              />
            ))}
          </div>

          {/* Center content with smooth animated transitions between both messages */}
          <div className="lg:col-span-4 text-center px-2 sm:px-4 z-10 order-first lg:order-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider uppercase rounded-full bg-[#c3dfff]/70 text-[#00418d]">
                  {currentContent.label}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4 leading-tight">
                  {currentContent.headingLine1}
                  <br />
                  {currentContent.headingLine2}
                </h2>
                <p className="text-gray-700 leading-relaxed min-h-[120px] max-w-md mx-auto">
                  {currentContent.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Phase controls so users can inspect either animation state anytime */}
            <div className="flex items-center justify-center gap-3 mt-6">
              {PHASES.map((phase, idx) => {
                const isActive = activePhase === idx;
                return (
                  <button
                    key={phase.label}
                    type="button"
                    onClick={() => setActivePhase(idx as 0 | 1)}
                    aria-label={`Show ${phase.label}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-8 bg-[#f73e5d]"
                        : "w-2.5 bg-[#00418d]/25 hover:bg-[#00418d]/50"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right pair — both images side-by-side & staggered so EVERY image is clearly visible */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 sm:gap-5 items-center">
            {RIGHT_CARDS.map((card, i) => (
              <AnimatedSkillCard
                key={card.id}
                card={card}
                index={i + 2}
                isHighlighted={activePhase === card.phase}
                shouldReduceMotion={shouldReduceMotion}
                onSelect={() => setActivePhase(card.phase)}
                offsetClass={i === 0 ? "mt-6 sm:mt-10" : "-mt-4 sm:-mt-6"}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
