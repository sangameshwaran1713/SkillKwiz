"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

interface FeatureCard {
  id: string;
  title: string;
  icon: string;
  description: string;
  restRotate: number;
  floatDelay: number;
  floatY: number;
}

const FEATURES: FeatureCard[] = [
  {
    id: "skill-library",
    title: "Skill Library",
    icon: "/images/homepage/books.gif",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    restRotate: -2,
    floatDelay: 0,
    floatY: -8,
  },
  {
    id: "secure-testing",
    title: "Secure Testing",
    icon: "/images/homepage/guard.gif",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    restRotate: 0,
    floatDelay: 0.9,
    floatY: -10,
  },
  {
    id: "flexible-pricing",
    title: "Flexible Pricing",
    icon: "/images/homepage/dollar.gif",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    restRotate: 2,
    floatDelay: 1.8,
    floatY: -8,
  },
];

export default function WhyChooseSection() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section className="py-16 md:py-20 text-white relative overflow-hidden">
      {/* Top and bottom blue plexus backgrounds with globe */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top blue background */}
        <div className="absolute top-0 left-0 right-0 h-[42%]">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
        </div>

        {/* Bottom blue background with animated globe */}
        <div className="absolute bottom-0 left-0 right-0 h-[42%]">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex justify-center items-center opacity-55">
            <img
              src="/images/homepage/home_globe.gif"
              alt=""
              className="w-full max-w-2xl h-auto object-contain"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
            Why Choose{" "}
            <span className="text-white">
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>{" "}
            ?
          </h2>
          <p className="text-center max-w-3xl mx-auto mb-12 text-sm md:text-base text-white/95 leading-relaxed">
            Discover our unique value propositions designed to enhance your
            recruitment strategy.
            <br className="hidden sm:block" /> Experience the difference SkillKwiz
            can make in your organization.
          </p>
        </motion.div>

        {/* Responsive 3-column grid — ALL cards & text clearly visible with smooth floating + hover animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-14 md:mb-16">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 32, scale: 0.95 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
                ease: "easeOut",
              }}
              className="flex"
            >
              <motion.article
                animate={
                  shouldReduceMotion
                    ? { y: 0, rotate: 0 }
                    : {
                        y: [0, feature.floatY, 0],
                        rotate: [
                          feature.restRotate,
                          feature.restRotate * 0.35,
                          feature.restRotate,
                        ],
                      }
                }
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -12,
                        rotate: 0,
                        scale: 1.03,
                        transition: {
                          type: "spring",
                          stiffness: 320,
                          damping: 22,
                        },
                      }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.2 }
                    : {
                        y: {
                          duration: 4.5,
                          repeat: Infinity,
                          repeatType: "mirror",
                          ease: "easeInOut",
                          delay: feature.floatDelay,
                        },
                        rotate: {
                          duration: 5.5,
                          repeat: Infinity,
                          repeatType: "mirror",
                          ease: "easeInOut",
                          delay: feature.floatDelay,
                        },
                      }
                }
                className="relative flex flex-col bg-white rounded-2xl p-6 lg:p-7 text-black shadow-xl hover:shadow-2xl border border-[#c3dfff]/70 hover:border-[#00418d]/40 transition-shadow duration-300 w-full z-10 hover:z-20"
              >
                <div className="flex justify-center mb-5">
                  <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden shadow-inner">
                    <img
                      src={feature.icon}
                      alt={feature.title}
                      className="w-14 h-14 object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-700 text-center text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.article>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="text-center relative z-20 pt-2"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-7 text-sm md:text-base text-white/95">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-semibold hover:bg-[#f6c648] hover:scale-105 transition-all shadow-md"
          >
            Get Started
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
