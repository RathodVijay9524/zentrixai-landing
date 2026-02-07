import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DemoForm from "@/components/DemoForm";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Contact Us - Get in Touch",
    description:
        "Contact ZentrixAI for demos, support, partnership inquiries, or any questions about our ERP solutions.",
};

export default function ContactPage() {
    return (
        <>
            <Navbar />

            <main className="pt-24">
                {/* Hero */}
                <section className="section bg-background relative overflow-hidden">
                    {/* Background */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="blob-cyan top-0 left-0 opacity-30" />
                        <div className="absolute inset-0 dots-pattern opacity-30" />
                    </div>

                    <div className="container-custom relative z-10">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
                                Contact Us
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                                We&apos;d Love to{" "}
                                <span className="gradient-text">Hear From You</span>
                            </h1>
                            <p className="text-xl text-foreground-secondary">
                                Have questions? Need a demo? Looking to partner? Reach out and
                                we&apos;ll get back to you within 24 hours.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {/* Contact Info */}
                            <div>
                                <h2 className="text-2xl font-bold text-foreground mb-8">
                                    Get in Touch
                                </h2>

                                <div className="space-y-6">
                                    {/* Email */}
                                    <div className="card flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-white flex-shrink-0">
                                            <svg
                                                className="w-6 h-6"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-1">Email</h3>
                                            <a
                                                href={`mailto:${COMPANY.email}`}
                                                className="text-foreground-secondary hover:text-primary transition-colors"
                                            >
                                                {COMPANY.email}
                                            </a>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="card flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-white flex-shrink-0">
                                            <svg
                                                className="w-6 h-6"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                                            <a
                                                href={`tel:${COMPANY.phone}`}
                                                className="text-foreground-secondary hover:text-primary transition-colors"
                                            >
                                                {COMPANY.phone}
                                            </a>
                                        </div>
                                    </div>

                                    {/* Office */}
                                    <div className="card flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-white flex-shrink-0">
                                            <svg
                                                className="w-6 h-6"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                                />
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-1">Office</h3>
                                            <p className="text-foreground-secondary">
                                                123 Tech Park, HSR Layout
                                                <br />
                                                Bangalore, Karnataka 560102
                                            </p>
                                        </div>
                                    </div>

                                    {/* Working Hours */}
                                    <div className="card flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-white flex-shrink-0">
                                            <svg
                                                className="w-6 h-6"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-1">
                                                Working Hours
                                            </h3>
                                            <p className="text-foreground-secondary">
                                                Mon - Sat: 9:00 AM - 6:00 PM
                                                <br />
                                                Support: 24/7
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div className="card">
                                <h2 className="text-2xl font-bold text-foreground mb-6">
                                    Send Us a Message
                                </h2>
                                <DemoForm showProductSelect={true} />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Map Placeholder */}
                <section className="h-96 bg-background-secondary relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                <svg
                                    className="w-8 h-8 text-primary"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                </svg>
                            </div>
                            <p className="text-foreground-secondary">
                                Bangalore, India
                            </p>
                        </div>
                    </div>
                    <div className="absolute inset-0 grid-pattern opacity-30" />
                </section>
            </main>

            <Footer />
        </>
    );
}
