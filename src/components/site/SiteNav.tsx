"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { chapter, navLinks, socialLinks } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Transparent over each page's dark intro, then a solid blurred bar once the
 * visitor scrolls. Hides while scrolling down, returns when scrolling up.
 */
export default function SiteNav() {
    const pathname = usePathname();
    const [solid, setSolid] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [open, setOpen] = useState(false);
    const lastY = useRef(0);
    const menuButton = useRef<HTMLButtonElement>(null);
    const reduce = useReducedMotion();

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            setSolid(y > 40);
            setHidden(y > 400 && y > lastY.current);
            lastY.current = y;
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close the mobile menu on navigation
    useEffect(() => setOpen(false), [pathname]);

    // Lock page scroll + close on Escape while the mobile menu is open
    useEffect(() => {
        if (!open) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                menuButton.current?.focus();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

    return (
        <>
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:text-ktp-ink"
            >
                Skip to content
            </a>
            <header
                className={cn(
                    "fixed inset-x-0 top-0 z-50 text-white transition-[transform,background-color,backdrop-filter] duration-500 ease-out-expo",
                    solid || open ? "bg-ktp-ink/85 backdrop-blur-md" : "bg-transparent",
                    hidden && !open && "-translate-y-full"
                )}
            >
                <nav aria-label="Main" className="container flex h-16 items-center justify-between md:h-20">
                    <Link href="/" className="group flex items-baseline gap-3" aria-label={`${chapter.name} — home`}>
                        <span className="text-2xl font-black tracking-tight md:text-3xl">{chapter.letters}</span>
                        <span className="hidden text-[0.65rem] font-bold uppercase tracking-[0.22em] text-ktp-sky/80 transition-colors group-hover:text-white sm:inline">
                            {chapter.chapterName} · UM
                        </span>
                    </Link>

                    <ul className="hidden items-center gap-10 md:flex">
                        {navLinks.map((l) => (
                            <li key={l.href}>
                                <Link
                                    href={l.href}
                                    aria-current={isActive(l.href) ? "page" : undefined}
                                    className="group relative flex items-center gap-2 py-2 text-sm font-bold uppercase tracking-[0.18em]"
                                >
                                    <span
                                        aria-hidden
                                        className={cn(
                                            "h-1.5 w-1.5 bg-ktp-cyan transition-transform duration-300",
                                            isActive(l.href) ? "scale-100" : "scale-0 group-hover:scale-100"
                                        )}
                                    />
                                    <span className="transition-opacity group-hover:opacity-80">{l.label}</span>
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link
                                href="/rush"
                                className="border border-white/40 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:border-white hover:bg-white hover:text-ktp-ink"
                            >
                                Join KTP
                            </Link>
                        </li>
                    </ul>

                    <button
                        ref={menuButton}
                        type="button"
                        className="relative -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? "Close menu" : "Open menu"}
                        onClick={() => setOpen((o) => !o)}
                    >
                        <span aria-hidden className="relative block h-3 w-6">
                            <span
                                className={cn(
                                    "absolute left-0 h-0.5 w-6 bg-white transition-transform duration-300",
                                    open ? "top-1.5 rotate-45" : "top-0"
                                )}
                            />
                            <span
                                className={cn(
                                    "absolute left-0 h-0.5 w-6 bg-white transition-transform duration-300",
                                    open ? "top-1.5 -rotate-45" : "top-3"
                                )}
                            />
                        </span>
                    </button>
                </nav>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id="mobile-menu"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Site menu"
                        className="pixel-grid fixed inset-0 z-40 flex flex-col bg-ktp-ink px-6 pb-10 pt-28 text-white md:hidden"
                        initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
                        animate={{ clipPath: "inset(0 0 0% 0)" }}
                        exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <ul className="flex flex-col gap-2">
                            {[{ label: "Home", href: "/" }, ...navLinks].map((l, i) => (
                                <motion.li
                                    key={l.href}
                                    initial={reduce ? false : { opacity: 0, y: 24 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <Link
                                        href={l.href}
                                        onClick={() => setOpen(false)}
                                        aria-current={pathname === l.href ? "page" : undefined}
                                        className="flex items-baseline gap-4 py-1 text-5xl font-black tracking-tight"
                                    >
                                        <span className="text-xs font-bold tracking-[0.2em] text-ktp-cyan">0{i + 1}</span>
                                        {l.label}
                                    </Link>
                                </motion.li>
                            ))}
                        </ul>
                        <div className="mt-auto flex flex-col gap-3 border-t border-white/15 pt-6 text-sm">
                            {socialLinks.map((s) => (
                                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="flex justify-between text-white/80 hover:text-white">
                                    <span className="font-bold uppercase tracking-[0.18em]">{s.label}</span>
                                    <span aria-hidden>↗</span>
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
