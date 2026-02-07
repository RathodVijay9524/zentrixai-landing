"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";

interface ProductCardProps {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  subdomain: string;
}

const colorConfig = {
  hms: {
    gradient: "from-sky-500/20 via-sky-400/10 to-transparent",
    border: "border-sky-500/30",
    borderHover: "group-hover:border-sky-500/60",
    iconBg: "bg-sky-500/10 group-hover:bg-sky-500/20",
    glow: "group-hover:shadow-sky-500/20",
    accent: "text-sky-500",
  },
  school: {
    gradient: "from-green-500/20 via-green-400/10 to-transparent",
    border: "border-green-500/30",
    borderHover: "group-hover:border-green-500/60",
    iconBg: "bg-green-500/10 group-hover:bg-green-500/20",
    glow: "group-hover:shadow-green-500/20",
    accent: "text-green-500",
  },
  petrol: {
    gradient: "from-orange-500/20 via-orange-400/10 to-transparent",
    border: "border-orange-500/30",
    borderHover: "group-hover:border-orange-500/60",
    iconBg: "bg-orange-500/10 group-hover:bg-orange-500/20",
    glow: "group-hover:shadow-orange-500/20",
    accent: "text-orange-500",
  },
  hotel: {
    gradient: "from-purple-500/20 via-purple-400/10 to-transparent",
    border: "border-purple-500/30",
    borderHover: "group-hover:border-purple-500/60",
    iconBg: "bg-purple-500/10 group-hover:bg-purple-500/20",
    glow: "group-hover:shadow-purple-500/20",
    accent: "text-purple-500",
  },
};

export default function ProductCard({
  id,
  name,
  tagline,
  description,
  icon,
  color,
  subdomain,
}: ProductCardProps) {
  const colors = colorConfig[color as keyof typeof colorConfig] || colorConfig.hms;

  // 3D tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseYSpring = useSpring(y, { stiffness: 500, damping: 100 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="group relative h-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className={`relative h-full bg-gradient-to-br ${colors.gradient} bg-card/80 backdrop-blur-sm border ${colors.border} ${colors.borderHover} rounded-2xl p-8 overflow-hidden transition-all duration-500 ${colors.glow}`}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 40px rgba(124, 58, 237, 0.15)",
          y: -8,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Animated gradient border glow */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div
            className={`absolute inset-[-1px] rounded-2xl bg-gradient-to-r ${colors.gradient} opacity-30 blur-sm`}
          />
        </div>

        {/* Shine effect on hover */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          initial={false}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000" />
        </motion.div>

        {/* Icon with 3D pop effect */}
        <motion.div
          className={`relative w-16 h-16 rounded-2xl ${colors.iconBg} flex items-center justify-center text-4xl mb-6 transition-all duration-300 group-hover:scale-110`}
          style={{ translateZ: 30 }}
          whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
        >
          <motion.span
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            {icon}
          </motion.span>
          {/* Icon glow */}
          <div className={`absolute inset-0 rounded-2xl ${colors.iconBg} blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
        </motion.div>

        {/* Content */}
        <div className="relative mb-6" style={{ transform: "translateZ(20px)" }}>
          <motion.span
            className={`text-xs font-semibold uppercase tracking-wider ${colors.accent} transition-colors duration-300`}
          >
            {tagline}
          </motion.span>
          <h3 className="text-2xl font-bold text-foreground mt-2 mb-3 group-hover:text-primary transition-colors duration-300">
            {name}
          </h3>
          <p className="text-foreground-secondary leading-relaxed">
            {description}
          </p>
        </div>

        {/* Actions */}
        <div className="relative flex items-center gap-3" style={{ transform: "translateZ(25px)" }}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href={`/products/${id}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary to-primary-hover rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300"
            >
              Learn More
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>

          <motion.a
            href={subdomain}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-4 py-2.5 text-sm font-medium text-foreground-secondary hover:text-primary border border-border hover:border-primary/50 rounded-full transition-all duration-300 bg-card/50 hover:bg-card"
            whileHover={{ scale: 1.05, x: 3 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </motion.a>
        </div>

        {/* Floating decorative elements */}
        <motion.div
          className="absolute top-4 right-4 w-20 h-20 rounded-full bg-gradient-to-br from-primary/5 to-transparent"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-4 right-8 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/5 to-transparent"
          animate={{
            rotate: [0, 90, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
