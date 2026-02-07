import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="text-center px-4">
                {/* 404 Text */}
                <h1 className="text-9xl font-bold gradient-text mb-4">404</h1>

                {/* Message */}
                <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
                    Page Not Found
                </h2>
                <p className="text-foreground-secondary mb-8 max-w-md mx-auto">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>

                {/* Actions */}
                <div className="flex items-center justify-center gap-4 flex-wrap">
                    <Link href="/" className="btn-primary">
                        Go Home
                    </Link>
                    <Link href="/contact" className="btn-secondary">
                        Contact Support
                    </Link>
                </div>
            </div>
        </div>
    );
}
