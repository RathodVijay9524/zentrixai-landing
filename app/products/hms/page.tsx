"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import Link from "next/link";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } }
};

// 10-Phase Evolution Data
const phases = [
  { phase: "0", title: "Core HMS Foundation", desc: "EMR, Appointments, Lab, Billing, Insurance, RBAC", color: "from-blue-500 to-blue-600" },
  { phase: "1", title: "Lock Engine & Data Safety", desc: "System locks, admin overrides, audit trails, HTTP 423 enforcement", color: "from-indigo-500 to-indigo-600" },
  { phase: "2", title: "Sample Lifecycle + TAT", desc: "Append-only status events, SLA breaches, technician throughput", color: "from-violet-500 to-violet-600" },
  { phase: "3", title: "Report Governance", desc: "PDF gating, reprint governance, distribution controls, NABL/ISO compliance", color: "from-purple-500 to-purple-600" },
  { phase: "4", title: "Finance Governance", desc: "Approval workflows, append-only ledger, reconciliation engine", color: "from-fuchsia-500 to-fuchsia-600" },
  { phase: "5", title: "Operations Dashboard", desc: "Advanced search, KPIs, SLA tracking, tenant-scoped analytics", color: "from-pink-500 to-pink-600" },
  { phase: "6", title: "Dynamic Governance", desc: "Owner-configurable policies, credit controls, notification settings", color: "from-rose-500 to-rose-600" },
  { phase: "7", title: "Clinical Correctness", desc: "EMR-Billing consistency, insurance settlement, doctor analytics", color: "from-orange-500 to-orange-600" },
  { phase: "8", title: "AI Governance Engine", desc: "Rule engine, signal lifecycle, explainability, kill switches", color: "from-amber-500 to-amber-600" },
  { phase: "9", title: "Predictive Intelligence", desc: "Upcoming risks, ETA logic, confidence scoring, proactive alerts", color: "from-yellow-500 to-yellow-600" },
  { phase: "10", title: "Guided Self-Healing", desc: "Human-in-the-loop, approval engine, rollback support, full audit", color: "from-emerald-500 to-emerald-600" }
];

// Architecture Layers
const architectureLayers = [
  { layer: "01", title: "Core Operations", desc: "EMR, Lab, Billing, Pharmacy", icon: "🏥", color: "from-blue-500 to-cyan-400" },
  { layer: "02", title: "Audit & Ledger", desc: "Immutable records, version control", icon: "📋", color: "from-indigo-500 to-blue-400" },
  { layer: "03", title: "Event Backbone", desc: "Durable outbox, retry logic", icon: "⚡", color: "from-violet-500 to-indigo-400" },
  { layer: "04", title: "AI Intelligence", desc: "Predictive signals, explainability", icon: "🧠", color: "from-purple-500 to-violet-400" },
  { layer: "05", title: "Governance", desc: "Kill switches, budgets, sandbox", icon: "🛡️", color: "from-fuchsia-500 to-purple-400" },
  { layer: "06", title: "Auto-Actions", desc: "Human-approved automation", icon: "⚙️", color: "from-pink-500 to-fuchsia-400" },
  { layer: "07", title: "Command Center", desc: "Dashboards, approvals, control", icon: "📊", color: "from-rose-500 to-pink-400" }
];

// Features
const features = [
  { title: "Multi-Tenant Architecture", desc: "Each hospital = isolated tenant. Complete data separation with shared infrastructure efficiency.", icon: "🏢", color: "bg-blue-500/10 text-blue-500" },
  { title: "AI-Powered Predictions", desc: "Predict risks 30-60 mins before failure. Lab SLA breaches, finance leaks, insurance denials.", icon: "🔮", color: "bg-purple-500/10 text-purple-500" },
  { title: "Human-in-the-Loop", desc: "AI suggests, humans approve. No silent automation. Full control with approval engine.", icon: "👤", color: "bg-emerald-500/10 text-emerald-500" },
  { title: "Immutable Audit Trail", desc: "Every action logged, versioned, defensible. NABL/ISO compliant with append-only ledgers.", icon: "📜", color: "bg-amber-500/10 text-amber-500" },
  { title: "Auto-Healing System", desc: "Detect → Suggest → Approve → Execute → Audit. Rollback support for safe corrections.", icon: "🔄", color: "bg-cyan-500/10 text-cyan-500" },
  { title: "Enterprise Security", desc: "JWT + MFA, role-based access, subscription enforcement, entitlement controls.", icon: "🔐", color: "bg-rose-500/10 text-rose-500" }
];

// Compliance badges
const complianceBadges = [
  { name: "NABL", fullName: "National Accreditation Board" },
  { name: "ISO 15189", fullName: "Medical Labs Standard" },
  { name: "ISO 27001", fullName: "Information Security" },
  { name: "HIPAA", fullName: "Data Privacy" },
  { name: "GDPR", fullName: "EU Compliance" },
  { name: "HL7 FHIR", fullName: "Health Data Exchange" }
];

// Stats
const stats = [
  { value: "10", label: "Evolution Phases", suffix: "" },
  { value: "7", label: "Architecture Layers", suffix: "" },
  { value: "100", label: "% Audit Coverage", suffix: "%" },
  { value: "0", label: "Silent Mutations", suffix: "" }
];

export default function HMSPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
  const [activeLayer, setActiveLayer] = useState(0);

  return (
    <div ref={containerRef} className="relative">
      <Navbar />
      
      <main className="relative overflow-hidden">
        {/* Section 1: Hero - The Hook */}
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background-secondary">
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
              backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
              backgroundSize: '60px 60px'
            }} />
            
            {/* Floating orbs */}
            <motion.div 
              className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-[100px]"
              animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div 
              className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent-cyan/20 blur-[100px]"
              animate={{ x: [0, -40, 0], y: [0, -50, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <motion.div 
            className="container-custom relative z-10"
            style={{ opacity: heroOpacity, y: heroY }}
          >
            <motion.div 
              className="max-w-5xl mx-auto text-center"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              {/* Badge */}
              <motion.div variants={fadeInUp} className="mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 text-sm font-medium">
                  <motion.span 
                    className="w-2 h-2 rounded-full bg-accent-emerald"
                    animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  Enterprise Multi-Tenant HMS
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1 
                variants={fadeInUp}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 tracking-tight"
              >
                <span className="block text-foreground">Hospital Management</span>
                <span className="block gradient-text mt-2">Reimagined with AI</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p 
                variants={fadeInUp}
                className="text-xl md:text-2xl text-foreground-secondary max-w-3xl mx-auto mb-8"
              >
                A production-grade, regulation-ready hospital operating system 
                with 7-layer architecture and human-in-the-loop governance.
              </motion.p>

              {/* Stats Row */}
              <motion.div 
                variants={fadeInUp}
                className="flex flex-wrap justify-center gap-6 mb-10"
              >
                {stats.map((stat, i) => (
                  <motion.div 
                    key={i} 
                    className="glass rounded-2xl px-8 py-4"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="text-4xl font-bold gradient-text">{stat.value}{stat.suffix}</div>
                    <div className="text-sm text-foreground-muted">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="#demo" className="btn-primary text-lg px-10 py-5 animate-glow-pulse">
                    <span>Schedule Enterprise Demo</span>
                    <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <a href="https://hms.zentrixai.cloud" target="_blank" rel="noopener noreferrer" className="btn-secondary text-lg px-10 py-5">
                    <span>Access Platform</span>
                    <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div 
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
              <motion.div 
                className="w-1.5 h-3 rounded-full bg-primary"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </section>

        {/* Section 2: Architecture Stack */}
        <section className="section bg-background-secondary relative overflow-hidden">
          <div className="container-custom">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
                System Architecture
              </motion.span>
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                7-Layer Event-Driven Stack
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-foreground-secondary">
                From core transactions to AI intelligence — built for safety, auditability, and enterprise scale.
              </motion.p>
            </motion.div>

            {/* Interactive Architecture Diagram */}
            <motion.div 
              className="relative max-w-5xl mx-auto"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {/* Connection Line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 md:-translate-x-1/2 rounded-full" />

              {/* Layers */}
              <div className="space-y-4">
                {architectureLayers.map((layer, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className={`relative flex items-center gap-6 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                    onMouseEnter={() => setActiveLayer(index)}
                  >
                    {/* Node */}
                    <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-primary-hover border-2 border-background shadow-lg md:-translate-x-1/2 z-10" />
                    
                    {/* Content */}
                    <div className={`ml-16 md:ml-0 md:w-[45%] ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                      <motion.div 
                        className={`glass rounded-2xl p-6 border-l-4 bg-gradient-to-r ${layer.color} bg-opacity-5 cursor-pointer transition-all duration-300 ${activeLayer === index ? 'scale-105 shadow-xl' : ''}`}
                        whileHover={{ scale: 1.03, y: -5 }}
                      >
                        <div className="flex items-center gap-4 mb-2">
                          <span className="text-3xl">{layer.icon}</span>
                          <span className="text-3xl font-bold bg-gradient-to-r from-primary to-accent-rose bg-clip-text text-transparent">
                            {layer.layer}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold mb-1">{layer.title}</h3>
                        <p className="text-sm text-foreground-secondary">{layer.desc}</p>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 3: Feature Grid */}
        <section className="section relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent-emerald/5" />
          
          <div className="container-custom relative z-10">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-accent-emerald/10 text-accent-emerald text-sm font-semibold mb-4">
                Platform Capabilities
              </motion.span>
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Enterprise-Grade by Design
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-foreground-secondary">
                Every feature built with healthcare safety, regulatory compliance, and operational excellence in mind.
              </motion.p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  className="group relative glass rounded-2xl p-8 hover:border-primary/30 transition-all duration-500"
                  whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
                >
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-foreground-secondary text-sm leading-relaxed">
                    {feature.desc}
                  </p>

                  {/* Hover gradient */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Section 4: AI Governance Spotlight */}
        <section className="section bg-background-secondary relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-r from-accent-rose/5 via-transparent to-primary/5" />
          </div>
          
          <div className="container-custom relative z-10">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {/* Left: Content */}
              <div>
                <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-accent-rose/10 text-accent-rose text-sm font-semibold mb-4">
                  Healthcare-Safe AI
                </motion.span>
                <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  AI That Assists,
                  <br />
                  <span className="text-accent-rose">Never Replaces</span>
                </motion.h2>
                <motion.p variants={fadeInUp} className="text-lg text-foreground-secondary mb-8">
                  Our AI predicts risks before they happen, suggests corrective actions, 
                  and waits for human approval. Full governance, audit, and rollback at every step.
                </motion.p>

                <motion.div variants={staggerContainer} className="space-y-4">
                  {[
                    { icon: "🚫", text: "No autonomous clinical decisions" },
                    { icon: "🚫", text: "No auto-diagnosis or prescriptions" },
                    { icon: "🚫", text: "No silent state mutations" },
                    { icon: "✅", text: "Human-in-the-loop for all actions" }
                  ].map((item, i) => (
                    <motion.div key={i} variants={fadeInUp} className="flex items-center gap-4">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-foreground font-medium">{item.text}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Right: Visual */}
              <motion.div variants={scaleIn} className="relative">
                <div className="glass rounded-3xl p-8 relative overflow-hidden">
                  {/* Background glow */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-accent-rose/20 blur-[100px] rounded-full" />
                  
                  {/* AI Flow Diagram */}
                  <div className="relative z-10 space-y-4">
                    {[
                      { step: "1", label: "Predict", desc: "AI detects upcoming risk" },
                      { step: "2", label: "Suggest", desc: "Action recommended" },
                      { step: "3", label: "Approve", desc: "Human reviews & approves" },
                      { step: "4", label: "Execute", desc: "System performs action" },
                      { step: "5", label: "Audit", desc: "Full trail logged" }
                    ].map((step, i) => (
                      <motion.div 
                        key={i}
                        className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border border-border"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                          {step.step}
                        </div>
                        <div>
                          <div className="font-semibold">{step.label}</div>
                          <div className="text-sm text-foreground-secondary">{step.desc}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Section 5: Compliance Badges */}
        <section className="section relative">
          <div className="container-custom">
            <motion.div 
              className="text-center mb-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold mb-4">
                Regulation-Ready Compliance
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-foreground-secondary">
                Built to meet the strictest healthcare standards globally
              </motion.p>
            </motion.div>

            <motion.div 
              className="flex flex-wrap justify-center gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {complianceBadges.map((badge, i) => (
                <motion.div
                  key={i}
                  variants={scaleIn}
                  className="glass rounded-xl px-6 py-4 text-center hover:border-primary/30 transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="text-lg font-bold text-primary">{badge.name}</div>
                  <div className="text-xs text-foreground-muted">{badge.fullName}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Section 6: Modules Showcase */}
        <section className="section bg-background-secondary">
          <div className="container-custom">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-4">
                Complete Hospital Coverage
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-foreground-secondary">
                12 integrated modules, one unified platform
              </motion.p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {[
                { name: "EMR", icon: "📄", desc: "Medical Records" },
                { name: "Lab", icon: "🔬", desc: "Orders & Results" },
                { name: "Billing", icon: "💵", desc: "Invoices & Claims" },
                { name: "Pharmacy", icon: "💊", desc: "Dispensing" },
                { name: "Appointments", icon: "📅", desc: "Scheduling" },
                { name: "Insurance", icon: "🛡️", desc: "Pre-auth & Claims" },
                { name: "Doctor Portal", icon: "👨‍⚕️", desc: "Consultation" },
                { name: "Nursing", icon: "👩‍⚕️", desc: "Care Plans" },
                { name: "Reception", icon: "🖥️", desc: "Front Desk" },
                { name: "Inventory", icon: "📦", desc: "Stock Mgmt" },
                { name: "AI Engine", icon: "🤖", desc: "Intelligence" },
                { name: "Analytics", icon: "📊", desc: "Dashboards" }
              ].map((module, i) => (
                <motion.div
                  key={i}
                  variants={scaleIn}
                  className="glass rounded-xl p-5 text-center hover:border-primary/30 transition-all duration-300 group cursor-pointer"
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{module.icon}</div>
                  <div className="font-semibold text-sm">{module.name}</div>
                  <div className="text-xs text-foreground-muted">{module.desc}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Section 7: CTA */}
        <CTASection 
          title="Ready for the Future of Hospital Management?"
          subtitle="Join leading hospitals using our AI-assisted, human-supervised platform for safer, more efficient operations."
          productId="hms"
        />
      </main>

      <Footer />
    </div>
  );
}
