"use client";

import { useState } from "react";
import { PRODUCTS } from "@/lib/constants";

interface DemoFormProps {
    productId?: string;
    showProductSelect?: boolean;
}

export default function DemoForm({
    productId,
    showProductSelect = true,
}: DemoFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        product: productId || "",
        message: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        try {
            const response = await fetch("/api/leads", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error("Failed to submit");
            }

            setIsSuccess(true);
            setFormData({
                name: "",
                email: "",
                phone: "",
                company: "",
                product: productId || "",
                message: "",
            });
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-accent-emerald/10 flex items-center justify-center mx-auto mb-6">
                    <svg
                        className="w-10 h-10 text-accent-emerald"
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
                <h3 className="text-2xl font-bold text-foreground mb-2">
                    Thank You!
                </h3>
                <p className="text-foreground-secondary">
                    We&apos;ll get back to you within 24 hours.
                </p>
                <button
                    onClick={() => setIsSuccess(false)}
                    className="mt-6 text-primary hover:underline"
                >
                    Submit another request
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input"
                        placeholder="John Doe"
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input"
                        placeholder="john@company.com"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Phone */}
                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number *
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="input"
                        placeholder="+91 98765 43210"
                    />
                </div>

                {/* Company */}
                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                        Company Name
                    </label>
                    <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="input"
                        placeholder="Your Company"
                    />
                </div>
            </div>

            {/* Product Selection */}
            {showProductSelect && (
                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                        Interested In *
                    </label>
                    <select
                        name="product"
                        value={formData.product}
                        onChange={handleChange}
                        required
                        className="input"
                    >
                        <option value="">Select a product</option>
                        {PRODUCTS.map((product) => (
                            <option key={product.id} value={product.id}>
                                {product.name}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {/* Message */}
            <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                    Message
                </label>
                <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="input resize-none"
                    placeholder="Tell us about your requirements..."
                />
            </div>

            {/* Error Message */}
            {error && (
                <div className="text-accent-rose text-sm">{error}</div>
            )}

            {/* Submit Button */}
            <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Submitting...
                    </span>
                ) : (
                    "Request Demo"
                )}
            </button>

            <p className="text-xs text-foreground-muted text-center">
                By submitting, you agree to our Privacy Policy and Terms of Service.
            </p>
        </form>
    );
}
