"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import AnimatedBackground from "./AnimatedBackground";

interface HeroProps {
  title: string;
  highlightedText?: string;
  subtitle: string;
  primaryCTA?: {
    label: string;
    href: string;
  };
  secondaryCTA?: {
    label: string;
    href: string;
  };
  showStats?: boolean;
  productColor?: string;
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

const statsVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function Hero({
  title,
  highlightedText,
  subtitle,
  primaryCTA = { label: "Request Demo", href: "#demo" },
  secondaryCTA,
  showStats = false,
  productColor,
}: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const stats = [
    { value: "500+", label: "Happy Clients", suffix: "" },
    { value: "50L+", label: "Daily Transactions", suffix: "" },
    { value: "99.9", label: "Uptime SLA", suffix: "%" },
    { value: "24/7", label: "Support", suffix: "" },
  ];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated Background */}
      <AnimatedBackground variant="hero" />

      {/* Content */}
      <motion.div
        className="container-custom relative z-10"
        style={{ y, opacity }}
      >
        <motion.div
          className="max-w-5xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-8 cursor-default"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(124, 58, 237, 0.3)" }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-accent-emerald"
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm font-medium text-foreground-secondary">
                AI-Powered Enterprise Solutions
              </span>
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6"
            variants={itemVariants}
          >
            {title}{" "}
            {highlightedText && (
              <span className="relative inline-block">
                <span className="gradient-text">{highlightedText}</span>
              </span>
            )}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg sm:text-xl text-foreground-secondary max-w-2xl mx-auto mb-10 px-4 break-words"
            variants={itemVariants}
          >
            {subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Link
                href={primaryCTA.href}
                className="btn-primary text-lg px-8 py-4 animate-glow-pulse"
              >
                {primaryCTA.label}
                <svg
                  className="w-5 h-5 ml-2"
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

            {secondaryCTA && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Link href={secondaryCTA.href} className="btn-secondary text-lg px-8 py-4">
                  {secondaryCTA.label}
                </Link>
              </motion.div>
            )}
          </motion.div>

          {/* Stats */}
          {showStats && (
            <motion.div
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="glass rounded-2xl p-6 text-center group cursor-default"
                  variants={statsVariants}
                  whileHover={{
                    y: -8,
                    boxShadow: "0 20px 40px rgba(124, 58, 237, 0.2)",
                    transition: { duration: 0.3 },
                  }}
                >
                  <motion.div
                    className="text-3xl md:text-4xl font-bold gradient-text mb-1"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.5, duration: 0.5 }}
                  >
                    {stat.value}
                    <span className="text-lg">{stat.suffix}</span>
                  </motion.div>
                  <div className="text-sm text-foreground-muted">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          onClick={() => {
            document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className="text-xs text-foreground-muted uppercase tracking-wider">
            Scroll
          </span>
          <svg
            className="w-6 h-6 text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
