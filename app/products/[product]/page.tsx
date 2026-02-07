import { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import { FeatureIcons } from "@/components/Features";
import CTASection from "@/components/CTASection";
import { PRODUCTS } from "@/lib/constants";
import Link from "next/link";

// Feature configurations for each product
const PRODUCT_FEATURES: Record<string, { icon: React.ReactNode; title: string; description: string }[]> = {
    hms: [
        { icon: FeatureIcons.users, title: "Patient Management", description: "Complete patient lifecycle management from registration to discharge with digital health records." },
        { icon: FeatureIcons.clock, title: "Appointment Scheduling", description: "Smart scheduling with automated reminders, slot management, and queue optimization." },
        { icon: FeatureIcons.database, title: "Lab Integration", description: "Seamless lab order management, result tracking, and automated report generation." },
        { icon: FeatureIcons.document, title: "Pharmacy & Inventory", description: "Real-time stock tracking, expiry alerts, and automated reorder points." },
        { icon: FeatureIcons.chart, title: "Billing & Insurance", description: "GST-compliant billing, insurance claim management, and payment gateway integration." },
        { icon: FeatureIcons.sparkles, title: "AI Analytics", description: "Predictive analytics for patient flow, resource optimization, and revenue insights." },
    ],
    school: [
        { icon: FeatureIcons.users, title: "Student Information System", description: "Complete student lifecycle from admission to alumni with academic history tracking." },
        { icon: FeatureIcons.clock, title: "Attendance Management", description: "Biometric integration, app-based marking, and automated parent notifications." },
        { icon: FeatureIcons.chart, title: "Fee Management", description: "Flexible fee structures, online payment collection, and automated receipt generation." },
        { icon: FeatureIcons.document, title: "Exam & Results", description: "Customizable grading, online exams, report card generation, and performance analytics." },
        { icon: FeatureIcons.globe, title: "Parent Portal", description: "Real-time updates on attendance, grades, homework, and school announcements." },
        { icon: FeatureIcons.cog, title: "Transport & Library", description: "Vehicle tracking, route optimization, library catalog, and issue/return management." },
    ],
    petrol: [
        { icon: FeatureIcons.chart, title: "Sales Dashboard", description: "Real-time sales tracking across all pumps with nozzle-wise and shift-wise reports." },
        { icon: FeatureIcons.database, title: "Tank Monitoring", description: "Live fuel level tracking, variance alerts, and automated stock reconciliation." },
        { icon: FeatureIcons.clock, title: "Shift Management", description: "Digital shift handover, meter readings capture, and cash reconciliation." },
        { icon: FeatureIcons.users, title: "Credit & Fleet", description: "Fleet card management, credit limits, and automated payment reminders." },
        { icon: FeatureIcons.document, title: "GST Compliance", description: "Auto-generated GST returns, e-invoicing, and regulatory compliance reports." },
        { icon: FeatureIcons.globe, title: "Multi-Outlet", description: "Centralized monitoring of multiple outlets with consolidated reporting." },
    ],
    hotel: [
        { icon: FeatureIcons.globe, title: "Booking Engine", description: "Direct bookings, OTA integration, and real-time availability sync across channels." },
        { icon: FeatureIcons.users, title: "Front Desk", description: "Quick check-in/out, room assignment, guest preferences, and billing management." },
        { icon: FeatureIcons.clock, title: "Housekeeping", description: "Real-time room status, task assignment, maintenance tracking, and inspection checklists." },
        { icon: FeatureIcons.document, title: "Restaurant POS", description: "Table management, kitchen display, menu engineering, and F&B billing." },
        { icon: FeatureIcons.chart, title: "Revenue Management", description: "Dynamic pricing, occupancy forecasting, and competitor rate intelligence." },
        { icon: FeatureIcons.sparkles, title: "Guest Experience", description: "Pre-arrival communications, feedback collection, and loyalty program management." },
    ],
};

interface PageProps {
    params: Promise<{ product: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { product: productId } = await params;
    const product = PRODUCTS.find((p) => p.id === productId);

    if (!product) {
        return { title: "Product Not Found" };
    }

    return {
        title: `${product.name} - ${product.tagline}`,
        description: product.description,
        openGraph: {
            title: `${product.name} | ZentrixAI`,
            description: product.description,
        },
    };
}

export function generateStaticParams() {
    return PRODUCTS.map((product) => ({
        product: product.id,
    }));
}

export default async function ProductPage({ params }: PageProps) {
    const { product: productId } = await params;
    const product = PRODUCTS.find((p) => p.id === productId);

    if (!product) {
        notFound();
    }

    const features = PRODUCT_FEATURES[productId] || [];

    return (
        <>
            <Navbar />

            <main>
                {/* Hero */}
                <Hero
                    title={`${product.name} -`}
                    highlightedText={product.tagline}
                    subtitle={product.description}
                    primaryCTA={{ label: "Request Demo", href: "#demo" }}
                    secondaryCTA={{ label: "Login", href: product.subdomain }}
                    productColor={product.color}
                />

                {/* Features */}
                <Features
                    title="Powerful Features"
                    subtitle={`Everything you need to run your ${product.name.toLowerCase()} efficiently`}
                    features={features}
                />

                {/* Feature List Section */}
                <section className="section bg-background">
                    <div className="container-custom">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            {/* Left Content */}
                            <div>
                                <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
                                    Complete Solution
                                </span>
                                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                    Everything You Need in One Platform
                                </h2>
                                <p className="text-lg text-foreground-secondary mb-8">
                                    Our comprehensive {product.name} solution covers every aspect of your operations,
                                    eliminating the need for multiple disconnected tools.
                                </p>

                                <ul className="space-y-4">
                                    {product.features.map((feature, index) => (
                                        <li key={index} className="flex items-center gap-3">
                                            <div className="w-6 h-6 rounded-full bg-accent-emerald/10 flex items-center justify-center flex-shrink-0">
                                                <svg
                                                    className="w-4 h-4 text-accent-emerald"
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
                                            </div>
                                            <span className="text-foreground">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-8 flex items-center gap-4">
                                    <Link href="#demo" className="btn-primary">
                                        Get Started
                                    </Link>
                                    <a
                                        href={product.subdomain}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-secondary"
                                    >
                                        Login to {product.shortName}
                                    </a>
                                </div>
                            </div>

                            {/* Right Visual */}
                            <div className="relative">
                                <div className="aspect-square max-w-md mx-auto relative">
                                    {/* Background Blobs */}
                                    <div className={`absolute inset-0 bg-gradient-to-br from-${product.color}/20 to-transparent rounded-3xl`} />
                                    <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-primary/20 blur-3xl" />
                                    <div className="absolute bottom-1/4 right-1/4 w-24 h-24 rounded-full bg-accent-cyan/20 blur-3xl" />

                                    {/* Central Icon */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-40 h-40 rounded-3xl glass flex items-center justify-center text-8xl animate-float shadow-2xl">
                                            {product.icon}
                                        </div>
                                    </div>

                                    {/* Orbiting Elements */}
                                    <div className="absolute inset-0 animate-spin-slow">
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 rounded-xl glass flex items-center justify-center">
                                            <span className="text-2xl">📊</span>
                                        </div>
                                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-12 rounded-xl glass flex items-center justify-center">
                                            <span className="text-2xl">💰</span>
                                        </div>
                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-xl glass flex items-center justify-center">
                                            <span className="text-2xl">📱</span>
                                        </div>
                                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-xl glass flex items-center justify-center">
                                            <span className="text-2xl">⚙️</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <CTASection
                    title={`Ready to Transform Your ${product.name.split(" ")[0]}?`}
                    subtitle={`Join hundreds of ${product.name.toLowerCase().replace(" erp", "").replace(" pms", "")}s that trust ZentrixAI for their daily operations.`}
                    productId={productId}
                />
            </main>

            <Footer />
        </>
    );
}
