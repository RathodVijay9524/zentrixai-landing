// ZentrixAI Product Constants and Configuration

export const COMPANY = {
    name: "ZentrixAI",
    tagline: "AI-Powered Enterprise Solutions",
    description: "Transform your business with intelligent ERP solutions designed for modern enterprises.",
    domain: "https://zentrixai.cloud",
    email: "contact@zentrixai.cloud",
    phone: "+91-9876543210",
};

export const PRODUCTS = [
    {
        id: "hms",
        name: "Hospital ERP",
        shortName: "HMS",
        tagline: "Complete Healthcare Management",
        description: "Streamline your hospital operations with AI-powered patient management, billing, inventory, and analytics.",
        color: "hms",
        icon: "🏥",
        subdomain: "https://hms.zentrixai.cloud",
        features: [
            "Patient Registration & Records",
            "Appointment Scheduling",
            "Lab & Diagnostic Management",
            "Pharmacy & Inventory",
            "Billing & Insurance",
            "AI-Powered Analytics",
        ],
        painPoints: [
            { problem: "Paper-based records getting lost", solution: "Digital EMR with cloud backup" },
            { problem: "Long patient wait times", solution: "Smart queue management system" },
            { problem: "Inventory stockouts", solution: "AI-powered demand forecasting" },
            { problem: "Complex billing errors", solution: "Automated billing with GST compliance" },
        ],
    },
    {
        id: "school",
        name: "School ERP",
        shortName: "SCHOOL",
        tagline: "Smart Education Management",
        description: "Empower your educational institution with comprehensive student, staff, and academic management.",
        color: "school",
        icon: "🎓",
        subdomain: "https://school.zentrixai.cloud",
        features: [
            "Student Information System",
            "Attendance & Leave Management",
            "Fee Collection & Accounting",
            "Exam & Results Management",
            "Parent Communication Portal",
            "Transport & Library Management",
        ],
        painPoints: [
            { problem: "Manual attendance tracking errors", solution: "Biometric & app-based attendance" },
            { problem: "Fee collection chaos", solution: "Online payment with auto-receipts" },
            { problem: "Poor parent communication", solution: "Real-time updates via app & SMS" },
            { problem: "Exam result delays", solution: "Instant digital report cards" },
        ],
    },
    {
        id: "petrol",
        name: "Petrol Pump ERP",
        shortName: "PETROL",
        tagline: "Fuel Retail Excellence",
        description: "Modernize your fuel retail business with real-time sales tracking, inventory, and compliance management.",
        color: "petrol",
        icon: "⛽",
        subdomain: "https://petrol.zentrixai.cloud",
        features: [
            "Real-time Sales Dashboard",
            "Fuel Inventory Management",
            "Shift & Nozzle Management",
            "Credit & Fleet Management",
            "GST Compliance & Reporting",
            "Multi-outlet Monitoring",
        ],
        painPoints: [
            { problem: "Fuel theft and leakage", solution: "Real-time tank monitoring sensors" },
            { problem: "Shift handover disputes", solution: "Digital shift closure with photos" },
            { problem: "Credit payment defaults", solution: "Automated credit limit alerts" },
            { problem: "GST filing headaches", solution: "Auto-generated GST returns" },
        ],
    },
    {
        id: "hotel",
        name: "Hotel PMS",
        shortName: "HOTEL",
        tagline: "Hospitality Made Simple",
        description: "Deliver exceptional guest experiences with integrated reservations, operations, and revenue management.",
        color: "hotel",
        icon: "🏨",
        subdomain: "https://hotel.zentrixai.cloud",
        features: [
            "Reservation & Booking Engine",
            "Front Desk Operations",
            "Housekeeping Management",
            "Restaurant & POS Integration",
            "Revenue Management",
            "Guest Experience Platform",
        ],
        painPoints: [
            { problem: "Overbooking disasters", solution: "Real-time availability sync" },
            { problem: "Slow check-in/check-out", solution: "Mobile & kiosk self-service" },
            { problem: "Housekeeping delays", solution: "Real-time room status updates" },
            { problem: "Revenue leakage", solution: "Dynamic pricing optimization" },
        ],
    },
];
export const NAV_LINKS = [
    { label: "Products", href: "#products", hasDropdown: true },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
];

export const STATS = [
    { value: "500+", label: "Happy Clients" },
    { value: "50L+", label: "Transactions Daily" },
    { value: "99.9%", label: "Uptime SLA" },
    { value: "24/7", label: "Support" },
];

export const TESTIMONIALS = [
    {
        quote: "ZentrixAI transformed our hospital operations. Patient wait times reduced by 60%.",
        author: "Dr. Rajesh Kumar",
        role: "Director, City Hospital",
        product: "hms",
    },
    {
        quote: "The best school ERP we've used. Parents love the real-time updates.",
        author: "Mrs. Priya Sharma",
        role: "Principal, Delhi Public School",
        product: "school",
    },
    {
        quote: "Our fuel shrinkage dropped to nearly zero after implementing ZentrixAI.",
        author: "Mr. Anil Agarwal",
        role: "Owner, Agarwal Petroleum",
        product: "petrol",
    },
    {
        quote: "Revenue increased 25% with dynamic pricing. Highly recommended!",
        author: "Mr. Vikram Singh",
        role: "GM, Royal Palace Hotel",
        product: "hotel",
    },
];

export const API_ENDPOINTS = {
    leads: "/api/leads",
};
