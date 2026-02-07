import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
    title: "About Us - Our Story & Mission",
    description:
        "Learn about ZentrixAI's mission to transform businesses with AI-powered enterprise solutions.",
};

const TEAM = [
    {
        name: "Rahul Sharma",
        role: "CEO & Founder",
        image: "👨‍💼",
    },
    {
        name: "Priya Patel",
        role: "CTO",
        image: "👩‍💻",
    },
    {
        name: "Amit Kumar",
        role: "Head of Product",
        image: "👨‍🔬",
    },
    {
        name: "Neha Gupta",
        role: "Head of Customer Success",
        image: "👩‍🎓",
    },
];

const MILESTONES = [
    { year: "2020", event: "Founded in Bangalore with a vision to democratize AI for SMBs" },
    { year: "2021", event: "Launched Hospital ERP - our first product" },
    { year: "2022", event: "Expanded to School & Petrol Pump ERPs, reached 100+ clients" },
    { year: "2023", event: "Launched Hotel PMS, crossed ₹50L daily transactions" },
    { year: "2024", event: "500+ happy clients across 4 industries" },
];

export default function AboutPage() {
    return (
        <>
            <Navbar />

            <main className="pt-24">
                {/* Hero */}
                <section className="section bg-background relative overflow-hidden">
                    {/* Background */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="blob-purple top-0 right-0 opacity-30" />
                        <div className="absolute inset-0 grid-pattern opacity-20" />
                    </div>

                    <div className="container-custom relative z-10">
                        <div className="max-w-4xl mx-auto text-center">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold mb-4">
                                About ZentrixAI
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                                Empowering Businesses with{" "}
                                <span className="gradient-text">Intelligent Solutions</span>
                            </h1>
                            <p className="text-xl text-foreground-secondary max-w-2xl mx-auto">
                                We believe every business deserves access to world-class technology.
                                Our mission is to make AI-powered enterprise solutions accessible,
                                affordable, and easy to use.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="section bg-background-secondary">
                    <div className="container-custom">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
                            <p className="text-lg text-foreground-secondary">
                                The principles that guide everything we do
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: "🎯",
                                    title: "Customer First",
                                    description:
                                        "Every feature we build, every decision we make, starts with our customers needs.",
                                },
                                {
                                    icon: "🚀",
                                    title: "Innovation",
                                    description:
                                        "We continuously push boundaries to bring cutting-edge technology to traditional industries.",
                                },
                                {
                                    icon: "🤝",
                                    title: "Partnership",
                                    description:
                                        "We see ourselves as partners in your growth, not just another software vendor.",
                                },
                            ].map((value, index) => (
                                <div key={index} className="card text-center">
                                    <span className="text-5xl mb-4 block">{value.icon}</span>
                                    <h3 className="text-xl font-bold text-foreground mb-2">
                                        {value.title}
                                    </h3>
                                    <p className="text-foreground-secondary">{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Story Timeline */}
                <section className="section bg-background">
                    <div className="container-custom">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
                            <p className="text-lg text-foreground-secondary">
                                From a small startup to serving 500+ businesses
                            </p>
                        </div>

                        <div className="max-w-3xl mx-auto">
                            <div className="relative">
                                {/* Timeline Line */}
                                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />

                                {/* Events */}
                                <div className="space-y-8">
                                    {MILESTONES.map((milestone, index) => (
                                        <div key={index} className="relative flex items-start gap-6">
                                            {/* Dot */}
                                            <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-lg z-10 flex-shrink-0">
                                                {milestone.year.slice(2)}
                                            </div>

                                            {/* Content */}
                                            <div className="card flex-1 mt-2">
                                                <span className="text-sm font-semibold text-primary">
                                                    {milestone.year}
                                                </span>
                                                <p className="text-foreground mt-1">{milestone.event}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team */}
                <section className="section bg-background-secondary">
                    <div className="container-custom">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                Meet the Team
                            </h2>
                            <p className="text-lg text-foreground-secondary">
                                The passionate people behind ZentrixAI
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
                            {TEAM.map((member, index) => (
                                <div
                                    key={index}
                                    className="card text-center group"
                                >
                                    <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gradient-to-br from-primary/20 to-accent-cyan/20 flex items-center justify-center text-5xl group-hover:scale-110 transition-transform">
                                        {member.image}
                                    </div>
                                    <h3 className="text-lg font-bold text-foreground">
                                        {member.name}
                                    </h3>
                                    <p className="text-foreground-secondary text-sm">{member.role}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Stats */}
                <section className="section bg-background">
                    <div className="container-custom">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {[
                                { value: "500+", label: "Happy Clients" },
                                { value: "4", label: "Industry Solutions" },
                                { value: "50L+", label: "Daily Transactions" },
                                { value: "15+", label: "States Covered" },
                            ].map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                                        {stat.value}
                                    </div>
                                    <div className="text-foreground-secondary">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="section relative overflow-hidden">
                    <div className="absolute inset-0 gradient-bg opacity-90" />
                    <div className="container-custom relative z-10 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            Want to Join Our Journey?
                        </h2>
                        <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                            Whether as a customer, partner, or team member - we&apos;d love to connect.
                        </p>
                        <div className="flex items-center justify-center gap-4 flex-wrap">
                            <a
                                href={`mailto:${COMPANY.email}`}
                                className="bg-white text-primary font-semibold px-8 py-4 rounded-full hover:bg-white/90 transition-colors"
                            >
                                Get in Touch
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
