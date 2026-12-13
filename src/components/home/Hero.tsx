"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MaskReveal, SplitText } from "@/components/motion";
import { PixelDissolve, PixelIcon, Caret } from "@/components/pixel";
import { chapter, pillars, photo } from "@/data/site";
import { rush } from "@/data/rush";

// Main image: the newest pledge class (Eta). Swap this line when a new class photo is taken.
const main = photo("/images/GroupShots/EtaClassHero.JPEG");
const flag = photo("/images/ProfessionalPics/FlagPhoto.JPG");
const board = photo("/images/ProfessionalPics/Professional5.JPEG");

// The two small photos floating over the Eta class (flag + hackathon).
// Hidden for now; set to true to bring them back.
const SHOW_FLOATING_PHOTOS = false;

export default function Hero() {
    const ref = useRef<HTMLElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

    // Layers drift at different speeds as the hero leaves the screen
    const yMain = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
    const yFlag = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
    const yBoard = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
    const yType = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
    const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
    const m = (v: unknown) => (reduce ? undefined : v);

    return (
        <section
            ref={ref}
            aria-labelledby="hero-title"
            className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ktp-ink text-white"
        >
            <div className="pixel-grid absolute inset-0 -z-10" aria-hidden />

            {/* Photography layers */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                <motion.div
                    style={{ y: m(yMain) as never }}
                    className="absolute right-0 top-[14%] h-[52%] w-[92%] sm:top-[12%] md:h-[70%] md:w-[62%]"
                >
                    <MaskReveal immediate direction="left" delay={0.2} className="relative h-full w-full">
                        <PixelDissolve className="h-full w-full" cols={16} rows={10} delay={0.6} duration={1}>
                            <Image
                                src={main.src}
                                alt={main.alt}
                                fill
                                priority
                                sizes="(min-width: 768px) 62vw, 92vw"
                                className="object-cover object-[50%_68%] opacity-90"
                            />
                        </PixelDissolve>
                        <div className="absolute inset-0 bg-gradient-to-r from-ktp-ink via-ktp-ink/30 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-t from-ktp-ink via-ktp-ink/50 to-transparent md:hidden" />
                    </MaskReveal>
                </motion.div>

                {SHOW_FLOATING_PHOTOS && (
                    <>
                        <motion.div
                            style={{ y: m(yFlag) as never }}
                            className="absolute bottom-[26%] right-[4%] hidden aspect-[3/4] w-[15vw] max-w-[240px] md:block"
                        >
                            <MaskReveal immediate delay={0.7} className="relative h-full w-full shadow-2xl">
                                <Image src={flag.src} alt={flag.alt} fill sizes="18vw" className="object-cover object-[50%_75%]" />
                            </MaskReveal>
                        </motion.div>

                        <motion.div
                            style={{ y: m(yBoard) as never }}
                            className="absolute right-[30%] top-[9%] hidden aspect-[3/4] w-[11vw] max-w-[170px] lg:block"
                        >
                            <MaskReveal immediate delay={0.95} className="relative h-full w-full">
                                <Image src={board.src} alt={board.alt} fill sizes="11vw" className="object-cover object-[60%_50%]" />
                            </MaskReveal>
                        </motion.div>
                    </>
                )}
            </div>

            {/* Type */}
            <motion.div style={{ y: m(yType) as never, opacity: m(fade) as never }} className="container relative mt-auto pb-10 pt-32 md:pb-14">
                <p className="eyebrow mb-6 flex items-center gap-3 text-ktp-sky">
                    <PixelIcon name="sparkle" size={12} className="text-ktp-cyan" />
                    {chapter.chapterName} · {chapter.school}
                </p>
                <h1 id="hero-title" className="sr-only">
                    {chapter.name} — {chapter.tagline}, {chapter.chapterName} at the {chapter.school}
                </h1>
                <div aria-hidden>
                    <SplitText as="span" immediate delay={0.25} text="Kappa" className="display-xl block" />
                    <SplitText as="span" immediate delay={0.4} text="Theta Pi" className="display-xl block md:pl-[8vw]" />
                </div>

                <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
                    <motion.p
                        initial={reduce ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="max-w-md text-lg leading-relaxed text-white/80"
                    >
                        <strong className="font-bold text-white">The {chapter.tagline.toLowerCase()}</strong> at the{" "}
                        {chapter.school}. {chapter.summary}
                    </motion.p>

                    <motion.div
                        initial={reduce ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.05, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-wrap items-center gap-4"
                    >
                        <Link
                            href="/rush"
                            className="group inline-flex items-center gap-4 bg-white px-7 py-4 text-sm font-black uppercase tracking-[0.16em] text-ktp-ink transition-colors hover:bg-ktp-sky"
                        >
                            {rush.upcoming ? `Rush ${rush.upcoming.semester}` : "How to rush"}
                            <PixelIcon name="arrow" size={12} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link
                            href="/members"
                            className="px-2 py-4 text-sm font-bold uppercase tracking-[0.16em] underline decoration-white/30 underline-offset-8 transition-colors hover:decoration-white"
                        >
                            Meet the members
                        </Link>
                    </motion.div>
                </div>
            </motion.div>

            {/* Pillar ticker */}
            <div className="relative border-t border-white/10 bg-ktp-ink/70 py-4 backdrop-blur-sm">
                <div className="flex w-max animate-marquee gap-10 whitespace-nowrap pr-10 text-xs font-bold uppercase tracking-[0.25em] text-white/60 motion-reduce:animate-none">
                    {[0, 1].map((dup) => (
                        <div key={dup} className="flex gap-10" aria-hidden={dup === 1}>
                            {[...pillars, ...pillars].map((p, i) => (
                                <span key={i} className="flex items-center gap-10">
                                    {p.name}
                                    <span className="inline-block h-1.5 w-1.5 bg-ktp-cyan" aria-hidden />
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
                <p className="absolute right-6 top-1/2 hidden -translate-y-1/2 bg-ktp-ink pl-4 text-xs font-bold uppercase tracking-[0.25em] text-white md:block">
                    Scroll
                    <Caret className="text-ktp-cyan" />
                </p>
            </div>
        </section>
    );
}
