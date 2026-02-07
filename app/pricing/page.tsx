import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PRODUCTS, COMPANY } from "@/lib/constants";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Pricing - Flexible Plans for Every Business",
    description:
        "Transparent pricing for ZentrixAI ERP solutions. Choose the plan that fits your business needs.",
};

const PLANS = [
    {
        name: "Starter",
        description: "Perfect for small businesses getting started",
        price: "₹2,999",
        period: "/month",
        features: [
            "Up to 5 users",
            "Basic modules",
            "Email support",
            "5GB storage",
            "Daily backups",
        ],
        cta: "Start Free Trial",
        popular: false,
    },
    {
        name: "Professional",
        description: "For growing businesses that need more",
        price: "₹7,999",
        period: "/month",
        features: [
            "Up to 25 users",
            "All modules included",
            "Priority support",
            "50GB storage",
            "Real-time backups",
            "API access",
            "Custom reports",
        ],
        cta: "Start Free Trial",
        popular: true,
    },
    {
        name: "Enterprise",
        description: "For large organizations with complex needs",
        price: "Custom",
        period: "",
        features: [
            "Unlimited users",
            "All modules + advanced",
            "24/7 dedicated support",
            "Unlimited storage",
            "On-premise option",
            "White labeling",
            "Custom integrations",
            "SLA guarantee",
        ],
        cta: "Contact Sales",
        popular: false,
    },
];

export default function PricingPage() {
    return (
        <>
            <Navbar />

            <main className="pt-24">
                {/* Hero */}
                <section className="section bg-background">
                    <div className="container-custom">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
                                Simple Pricing
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                                Plans That{" "}
                                <span className="gradient-text">Grow With You</span>
                            </h1>
                            <p className="text-xl text-foreground-secondary">
                                Transparent pricing with no hidden fees. Start free and scale as you grow.
                            </p>
                        </div>

                        {/* Pricing Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {PLANS.map((plan, index) => (
                                <div
                                    key={index}
                                    className={`relative rounded-2xl p-8 transition-all duration-300 ${plan.popular
                                            ? "bg-gradient-to-b from-primary/10 to-background border-2 border-primary shadow-xl scale-105"
                                            : "bg-card border border-border hover:border-primary/50 hover:shadow-lg"
                                        }`}
                                >
                                    {plan.popular && (
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                            <span className="px-4 py-1 rounded-full bg-primary text-white text-sm font-semibold">
                                                Most Popular
                                            </span>
                                        </div>
                                    )}

                                    <div className="mb-6">
                                        <h3 className="text-2xl font-bold text-foreground mb-2">
                                            {plan.name}
                                        </h3>
                                        <p className="text-foreground-secondary text-sm">
                                            {plan.description}
                                        </p>
                                    </div>

                                    <div className="mb-6">
                                        <span className="text-4xl font-bold text-foreground">
                                            {plan.price}
                                        </span>
                                        <span className="text-foreground-muted">{plan.period}</span>
                                    </div>

                                    <ul className="space-y-3 mb-8">
                                        {plan.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-center gap-3">
                                                <svg
                                                    className="w-5 h-5 text-accent-emerald flex-shrink-0"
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
                                                <span className="text-foreground-secondary">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <Link
                                        href="#demo"
                                        className={`block text-center py-3 px-6 rounded-full font-semibold transition-all ${plan.popular
                                                ? "btn-primary"
                                                : "btn-secondary"
                                            }`}
                                    >
                                        {plan.cta}
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Product-Specific Pricing */}
                <section className="section bg-background-secondary">
                    <div className="container-custom">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                Industry-Specific Pricing
                            </h2>
                            <p className="text-lg text-foreground-secondary">
                                Each product is priced based on industry requirements and scale.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {PRODUCTS.map((product) => (
                                <div key={product.id} className="card text-center">
                                    <span className="text-4xl mb-4 block">{product.icon}</span>
                                    <h3 className="text-xl font-bold text-foreground mb-2">
                                        {product.name}
                                    </h3>
                                    <p className="text-foreground-secondary text-sm mb-4">
                                        Starting from
                                    </p>
                                    <p className="text-2xl font-bold gradient-text mb-4">
                                        ₹1,999/mo
                                    </p>
                                    <Link
                                        href={`/products/${product.id}`}
                                        className="text-primary hover:underline text-sm font-medium"
                                    >
                                        Learn More →
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="section bg-background">
                    <div className="container-custom">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                Frequently Asked Questions
                            </h2>
                        </div>

                        <div className="max-w-3xl mx-auto space-y-4">
                            {[
                                {
                                    q: "Is there a free trial?",
                                    a: "Yes! All plans come with a 14-day free trial. No credit card required.",
                                },
                                {
                                    q: "Can I switch plans later?",
                                    a: "Absolutely. You can upgrade or downgrade at any time. Changes take effect immediately.",
                                },
                                {
                                    q: "What payment methods do you accept?",
                                    a: "We accept all major credit/debit cards, UPI, net banking, and bank transfers for annual plans.",
                                },
                                {
                                    q: "Is my data secure?",
                                    a: "Yes, we use bank-grade encryption and comply with industry security standards. Your data is backed up daily.",
                                },
                                {
                                    q: "Do you offer discounts for annual billing?",
                                    a: "Yes! Pay annually and get 2 months free on any plan.",
                                },
                            ].map((faq, index) => (
                                <details
                                    key={index}
                                    className="group card cursor-pointer"
                                >
                                    <summary className="flex items-center justify-between font-semibold text-foreground list-none">
                                        {faq.q}
                                        <svg
                                            className="w-5 h-5 text-foreground-muted group-open:rotate-180 transition-transform"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </summary>
                                    <p className="mt-4 text-foreground-secondary">{faq.a}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="section relative overflow-hidden">
                    <div className="absolute inset-0 gradient-bg opacity-90" />
                    <div className="container-custom relative z-10 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            Still Have Questions?
                        </h2>
                        <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                            Our team is here to help you choose the right plan for your business.
                        </p>
                        <div className="flex items-center justify-center gap-4 flex-wrap">
                            <Link
                                href="/contact"
                                className="bg-white text-primary font-semibold px-8 py-4 rounded-full hover:bg-white/90 transition-colors"
                            >
                                Contact Sales
                            </Link>
                            <a
                                href={`mailto:${COMPANY.email}`}
                                className="text-white border border-white/30 font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-colors"
                            >
                                Email Us
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
