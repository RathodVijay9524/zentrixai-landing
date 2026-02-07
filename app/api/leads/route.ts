import { NextResponse } from "next/server";

interface LeadData {
    name: string;
    email: string;
    phone: string;
    company?: string;
    product: string;
    message?: string;
}

export async function POST(request: Request) {
    try {
        const data: LeadData = await request.json();

        // Validate required fields
        if (!data.name || !data.email || !data.phone || !data.product) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            return NextResponse.json(
                { error: "Invalid email format" },
                { status: 400 }
            );
        }

        // Use environment variable for backend URL, fallback to local for development
        const backendUrl = process.env.BACKEND_API_URL || "http://localhost:9090";

        // POST to Spring Boot backend
        const response = await fetch(`${backendUrl}/api/public/enquiry`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Failed to submit to backend");
        }

        const result = await response.json();

        return NextResponse.json(
            {
                id: result.id,
                message: "Demo request received. We'll contact you within 24 hours.",
            },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Error processing lead:", error);
        return NextResponse.json(
            { error: error.message || "Failed to process request" },
            { status: 500 }
        );
    }
}
