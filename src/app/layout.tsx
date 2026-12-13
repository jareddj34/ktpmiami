import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import MotionProvider from "@/components/motion/MotionProvider";

const lato = Lato({
    subsets: ["latin", "latin-ext"],
    weight: ["300", "400", "700", "900"],
    display: "swap",
    variable: "--font-lato",
});

export const metadata: Metadata = {
    title: {
        default: "KTP Miami — Kappa Theta Pi, Sigma Chapter",
        template: "%s · KTP Miami",
    },
    description:
        "Kappa Theta Pi, Sigma Chapter — the professional technology fraternity at the University of Miami.",
    keywords: [
        "KTP",
        "UMiami",
        "Miami",
        "Kappa Theta Pi",
        "Technology",
        "Fraternity",
        "University of Miami",
    ],
};

export const viewport: Viewport = {
    themeColor: "#09142b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={lato.variable}>
            <body className="min-h-screen font-sans">
                <MotionProvider>
                    <SiteNav />
                    <main id="main">{children}</main>
                    <SiteFooter />
                </MotionProvider>
            </body>
        </html>
    );
}
