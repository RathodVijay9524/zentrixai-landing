"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Features from "@/components/Features";
import { FeatureIcons } from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import { PRODUCTS, TESTIMONIALS } from "@/lib/constants";
import Link from "next/link";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
};

// Enterprise capabilities data
const enterpriseFeatures = [
  {
    icon: FeatureIcons.sparkles,
    title: "AI-Powered Intelligence",
    description: "Human-in-the-loop AI governance with predictive analytics, explainability, and approval workflows across all modules.",
  },
  {
    icon: FeatureIcons.shield,
    title: "7-Layer Architecture",
    description: "Event-driven stack from core operations to AI governance. Audit trails, immutable ledgers, and auto-healing capabilities.",
  },
  {
    icon: FeatureIcons.database,
    title: "Enterprise Security",
    description: "Multi-tenant isolation, JWT + MFA, role-based access, and subscription enforcement with entitlement controls.",
  },
  {
    icon: FeatureIcons.document,
    title: "Regulation Ready",
    description: "NABL, ISO 15189, ISO 27001, HIPAA, GDPR, and HL7 FHIR compliant. Immutable audit trails for complete traceability.",
  },
  {
    icon: FeatureIcons.chart,
    title: "10-Phase Evolution",
    description: "Production-grade maturity from core ERP to predictive intelligence. Lock engines, governance, and self-healing automation.",
  },
  {
    icon: FeatureIcons.globe,
    title: "Cloud Native Scale",
    description: "Multi-tenant SaaS with 99.9% uptime SLA. Automatic backups, elastic scaling, and disaster recovery built-in.",
  },
];

// Compliance badges
const complianceBadges = [
  { name: "ISO 27001", desc: "Security" },
  { name: "GDPR", desc: "Privacy" },
  { name: "HIPAA", desc: "Healthcare" },
  { name: "NABL", desc: "Accreditation" },
  { name: "ISO 15189", desc: "Medical Labs" },
  { name: "HL7 FHIR", desc: "Health Data" },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero
          title="Enterprise ERP with"
          highlightedText="AI Governance"
          subtitle="Production-grade, regulation-ready platform with 7-layer architecture, human-in-the-loop AI, and immutable audit trails. Built for healthcare, education, retail, and hospitality."
          primaryCTA={{ label: "Request Demo", href: "#demo" }}
          secondaryCTA={{ label: "Explore Products", href: "#products" }}
          showStats={true}
        />

        {/* Trust Bar - Compliance Badges */}
        <section className="py-8 bg-background-secondary border-y border-border">
          <div className="container-custom">
            <motion.div 
              className="text-center mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm text-foreground-muted uppercase tracking-wider font-medium">
                Trusted by Enterprises Worldwide
              </span>
            </motion.div>
            <motion.div 
              className="flex flex-wrap justify-center items-center gap-6 md:gap-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {complianceBadges.map((badge, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="flex flex-col items-center group"
                >
                  <div className="text-lg md:text-xl font-bold text-foreground/80 group-hover:text-primary transition-colors">
                    {badge.name}
                  </div>
                  <div className="text-xs text-foreground-muted">{badge.desc}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="section bg-background">
          <div className="container-custom">
            {/* Header */}
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
                Our Products
              </motion.span>
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Industry-Specific{" "}
                <span className="gradient-text">ERP Solutions</span>
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-foreground-secondary">
                Purpose-built software with enterprise architecture, AI governance, and compliance built into every module.
              </motion.p>
            </motion.div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PRODUCTS.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  tagline={product.tagline}
                  description={product.description}
                  icon={product.icon}
                  color={product.color}
                  subdomain={product.subdomain}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Architecture Overview Section */}
        <section className="section bg-background-secondary relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent-cyan/5" />
          <div className="container-custom relative z-10">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-accent-emerald/10 text-accent-emerald text-sm font-semibold mb-4">
                Platform Architecture
              </motion.span>
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Built for{" "}
                <span className="gradient-text">Enterprise Scale</span>
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-foreground-secondary">
                Every ZentrixAI product runs on our battle-tested 7-layer event-driven architecture.
              </motion.p>
            </motion.div>

            {/* Architecture Layers Visual */}
            <motion.div 
              className="max-w-4xl mx-auto"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <div className="relative">
                {/* Connection line */}
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 md:-translate-x-1/2 rounded-full" />
                
                {[
                  { layer: "07", title: "Command Center", desc: "Dashboards, approvals, human-in-the-loop control", color: "from-rose-500 to-pink-400" },
                  { layer: "06", title: "Auto-Actions", desc: "Human-approved automation with rollback", color: "from-pink-500 to-fuchsia-400" },
                  { layer: "05", title: "AI Governance", desc: "Kill switches, budgets, sandbox policies", color: "from-fuchsia-500 to-purple-400" },
                  { layer: "04", title: "AI Intelligence", desc: "Predictive signals with explainability", color: "from-purple-500 to-violet-400" },
                  { layer: "03", title: "Event Backbone", desc: "Durable outbox, retry logic, audit trails", color: "from-violet-500 to-indigo-400" },
                  { layer: "02", title: "Audit & Ledger", desc: "Immutable records, version control", color: "from-indigo-500 to-blue-400" },
                  { layer: "01", title: "Core Operations", desc: "Transaction-safe ERP backbone", color: "from-blue-500 to-cyan-400" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    variants={fadeInUp}
                    className={`relative flex items-center gap-6 mb-4 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-primary-hover border-2 border-background shadow-lg md:-translate-x-1/2 z-10" />
                    <div className={`ml-16 md:ml-0 md:w-[45%] ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                      <div className={`glass rounded-xl p-4 border-l-4 bg-gradient-to-r ${item.color} bg-opacity-5 hover:scale-105 transition-transform cursor-default`}>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent-rose bg-clip-text text-transparent">{item.layer}</span>
                          <span className="font-semibold">{item.title}</span>
                        </div>
                        <p className="text-sm text-foreground-secondary">{item.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <Features
          title="Why Choose ZentrixAI?"
          subtitle="Enterprise-grade capabilities built into every product. AI governance, compliance, and auditability by design."
          features={enterpriseFeatures}
        />

        {/* Testimonials */}
        <Testimonials
          title="Trusted by Industry Leaders"
          subtitle="See what our customers have to say about their experience with ZentrixAI."
          testimonials={TESTIMONIALS}
        />

        {/* CTA Section */}
        <CTASection
          title="Ready for Enterprise-Grade Operations?"
          subtitle="Join 500+ businesses using our AI-assisted, human-supervised platform with 7-layer architecture and immutable audit trails."
        />
      </main>

      <Footer />
    </>
  );
}
