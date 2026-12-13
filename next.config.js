/**
 * Security headers sent with every page (applies on Vercel / `next start`).
 * The site has no logins, forms or third-party embeds, so these are strict
 * without needing a script nonce.
 */
const securityHeaders = [
    // Only load the site over HTTPS for the next 2 years (ignored on http://localhost).
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    // Don't let other sites put this one in a frame (clickjacking).
    { key: "X-Frame-Options", value: "DENY" },
    {
        key: "Content-Security-Policy",
        value: ["frame-ancestors 'none'", "object-src 'none'", "base-uri 'self'", "form-action 'self'"].join("; "),
    },
    // Browsers must respect the declared file type.
    { key: "X-Content-Type-Options", value: "nosniff" },
    // Send only the domain (not the full URL) when visitors follow external links.
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    // The site never needs these browser features.
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
    poweredByHeader: false,
    async headers() {
        return [{ source: "/:path*", headers: securityHeaders }];
    },
};

module.exports = nextConfig;
