"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import DemoForm from "./DemoForm";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  showForm?: boolean;
  productId?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const benefitVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export default function CTASection({
  title = "Ready to Transform Your Business?",
  subtitle = "Get started with a free demo and see how ZentrixAI can revolutionize your operations.",
  showForm = true,
  productId,
}: CTASectionProps) {
  const benefits = [
    "Free personalized demo",
    "No credit card required",
    "Expert consultation included",
    "Quick 15-minute setup",
  ];

  return (
    <section id="demo" className="relative section overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 gradient-bg opacity-90" />
        <div className="absolute inset-0 grid-pattern opacity-10" />

        {/* Animated Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 rounded-full bg-white/10"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-24 h-24 rounded-2xl bg-white/10"
          animate={{
            y: [0, 15, 0],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/4 w-16 h-16 rounded-xl bg-white/5"
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute top-1/3 right-1/3 w-20 h-20 rounded-full bg-white/5"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="text-white"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
              variants={itemVariants}
            >
              {title}
            </motion.h2>
            <motion.p
              className="text-xl text-white/80 mb-8"
              variants={itemVariants}
            >
              {subtitle}
            </motion.p>

            {/* Benefits */}
            <ul className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  className="flex items-center gap-3"
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={benefitVariants}
                >
                  <motion.div
                    className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center"
                    whileHover={{ scale: 1.2, backgroundColor: "rgba(255,255,255,0.3)" }}
                  >
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </motion.div>
                  <span className="text-white/90">{benefit}</span>
                </motion.li>
              ))}
            </ul>

            {!showForm && (
              <motion.div variants={itemVariants}>
                <Link
                  href="#demo"
                  className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-8 py-4 rounded-full hover:bg-white/90 transition-colors shadow-lg shadow-black/20"
                >
                  Request Demo
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>
              </motion.div>
            )}
          </motion.div>

          {/* Right Form */}
          {showForm && (
            <motion.div
              className="bg-card rounded-2xl p-8 shadow-2xl relative overflow-hidden"
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            >
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full opacity-50" />

              <h3 className="text-2xl font-bold text-foreground mb-6 relative">
                Request a Demo
              </h3>
              <DemoForm productId={productId} showProductSelect={!productId} />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
