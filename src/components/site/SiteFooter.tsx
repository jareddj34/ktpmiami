import Link from "next/link";
import { chapter, contactEmail, navLinks, socialLinks } from "@/data/site";
import { PixelIcon } from "@/components/pixel";

export default function SiteFooter() {
    return (
        <footer className="relative overflow-hidden bg-ktp-ink text-white">
            <div className="pixel-grid absolute inset-0 opacity-60" aria-hidden />
            <div className="container relative pb-10 pt-24">
                <div className="grid gap-16 md:grid-cols-12">
                    <div className="md:col-span-5">
                        <p className="eyebrow text-ktp-sky">{chapter.tagline}</p>
                        <p className="mt-4 max-w-sm text-lg leading-relaxed text-white/75">
                            {chapter.name}, {chapter.chapterName} at the {chapter.school}.
                        </p>
                    </div>

                    <nav aria-label="Footer" className="md:col-span-3">
                        <h2 className="eyebrow mb-5 text-white/50">Explore</h2>
                        <ul className="space-y-3">
                            {[{ label: "Home", href: "/" }, ...navLinks].map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="group inline-flex items-center gap-2 text-lg font-bold">
                                        <PixelIcon name="arrow" size={10} className="-translate-x-2 text-ktp-cyan opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="md:col-span-4">
                        <h2 className="eyebrow mb-5 text-white/50">Connect</h2>
                        <ul className="space-y-3">
                            {socialLinks.map((s) => (
                                <li key={s.href}>
                                    <a
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-baseline justify-between gap-4 border-b border-white/15 pb-3 transition-colors hover:border-ktp-cyan"
                                    >
                                        <span className="text-lg font-bold">{s.label}</span>
                                        <span className="truncate text-sm text-white/60 group-hover:text-white">
                                            {s.handle} <span aria-hidden>↗</span>
                                            <span className="sr-only">(opens in a new tab)</span>
                                        </span>
                                    </a>
                                </li>
                            ))}
                            {contactEmail && (
                                <li>
                                    <a href={`mailto:${contactEmail}`} className="text-lg font-bold hover:text-ktp-sky">
                                        {contactEmail}
                                    </a>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>

                <p
                    aria-hidden
                    className="mt-24 select-none text-center font-black leading-none tracking-[-0.06em] text-white/[0.06]"
                    style={{ fontSize: "clamp(6rem, 30vw, 26rem)" }}
                >
                    {chapter.letters}
                </p>

                <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/50 sm:flex-row">
                    <p>
                        &copy; {new Date().getFullYear()} {chapter.name}. All rights reserved.
                    </p>
                    <p className="flex items-center gap-2">
                        <span className="inline-block h-1.5 w-1.5 bg-ktp-cyan" aria-hidden />
                        {chapter.chapterName} · {chapter.school}
                    </p>
                </div>
            </div>
        </footer>
    );
}
