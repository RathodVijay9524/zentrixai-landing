"use client";

interface PainPoint {
    problem: string;
    solution: string;
}

interface PainPointsProps {
    title: string;
    subtitle?: string;
    painPoints: PainPoint[];
}

export default function PainPoints({
    title,
    subtitle,
    painPoints,
}: PainPointsProps) {
    return (
        <section className="section bg-background-secondary">
            <div className="container-custom">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                        {title}
                    </h2>
                    {subtitle && (
                        <p className="text-lg text-foreground-secondary">{subtitle}</p>
                    )}
                </div>

                {/* Pain Points Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {painPoints.map((point, index) => (
                        <div
                            key={index}
                            className="card group relative overflow-hidden"
                        >
                            {/* Background Gradient on Hover */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 to-accent-cyan/5" />

                            <div className="relative z-10">
                                {/* Problem */}
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-8 h-8 rounded-full bg-accent-rose/10 flex items-center justify-center flex-shrink-0">
                                        <svg
                                            className="w-4 h-4 text-accent-rose"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <span className="text-xs font-semibold text-accent-rose uppercase tracking-wider">
                                            Problem
                                        </span>
                                        <p className="text-foreground font-medium mt-1">
                                            {point.problem}
                                        </p>
                                    </div>
                                </div>

                                {/* Arrow */}
                                <div className="flex items-center justify-center my-2">
                                    <svg
                                        className="w-6 h-6 text-foreground-muted"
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
                                </div>

                                {/* Solution */}
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-accent-emerald/10 flex items-center justify-center flex-shrink-0">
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
                                    <div>
                                        <span className="text-xs font-semibold text-accent-emerald uppercase tracking-wider">
                                            Solution
                                        </span>
                                        <p className="text-foreground font-medium mt-1">
                                            {point.solution}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
