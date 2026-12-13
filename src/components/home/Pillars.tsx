"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { MaskReveal } from "@/components/motion";
import { PixelIcon } from "@/components/pixel";
import { pillars } from "@/data/site";
import { cn } from "@/lib/utils";

/** One visual identity per pillar — same layout grammar, different mood. */
const THEMES = [
    { bg: "bg-ktp-navy", text: "text-white", sub: "text-white/80", accent: "text-ktp-sky", flip: false },
    { bg: "bg-ktp-sky", text: "text-ktp-ink", sub: "text-ktp-ink/80", accent: "text-ktp-navy", flip: true },
    { bg: "bg-ktp-ink", text: "text-white", sub: "text-white/80", accent: "text-ktp-cyan", flip: false },
    { bg: "bg-white", text: "text-ktp-ink", sub: "text-ktp-muted", accent: "text-ktp-navy", flip: true },
    { bg: "bg-ktp-paper", text: "text-ktp-ink", sub: "text-ktp-muted", accent: "text-ktp-blue", flip: false },
];

/**
 * Desktop (and motion allowed): the section pins and the five pillars slide
 * past horizontally as you scroll. Mobile / reduced motion: a simple stack.
 */
export default function Pillars() {
    const ref = useRef<HTMLElement>(null);
    const reduce = useReducedMotion();
    const [wide, setWide] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1024px)");
        const update = () => setWide(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    const pinned = wide && !reduce;
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
    const n = pillars.length;
    const x = useTransform(scrollYProgress, [0.05, 0.95], ["0%", `-${((n - 1) / n) * 100}%`]);

    return (
        <section
            ref={ref}
            aria-labelledby="pillars-title"
            className="relative bg-ktp-ink"
            style={pinned ? { height: `${n * 100}vh` } : undefined}
        >
            <h2 id="pillars-title" className="sr-only">
                Our five pillars
            </h2>
            <div className={cn(pinned && "sticky top-0 h-screen overflow-hidden")}>
                <motion.ol
                    style={pinned ? { x, width: `${n * 100}vw` } : undefined}
                    className={cn("flex", pinned ? "h-full flex-row" : "flex-col")}
                >
                    {pillars.map((p, i) => (
                        <PillarPanel key={p.name} index={i} pinned={pinned} />
                    ))}
                </motion.ol>

                {pinned && <Progress progress={scrollYProgress} />}
            </div>
        </section>
    );
}

function PillarPanel({ index, pinned }: { index: number; pinned: boolean }) {
    const p = pillars[index];
    const t = THEMES[index % THEMES.length];
    return (
        <li
            className={cn(
                "relative flex overflow-hidden",
                t.bg,
                t.text,
                pinned ? "h-full w-screen items-center" : "min-h-[90svh] items-center py-24"
            )}
            aria-label={p.name}
        >
            {index % 2 === 0 && <div className="pixel-grid absolute inset-0 opacity-70" aria-hidden />}
            <div className={cn("container relative grid items-center gap-10 lg:grid-cols-12", pinned && "pt-16")}>
                <div className={cn("lg:col-span-6", t.flip && "lg:order-2 lg:col-start-7")}>
                    <PixelIcon name={p.icon} size={44} className={t.accent} />
                    <h3
                        className="mt-6 font-black leading-[0.9] tracking-[-0.04em]"
                        style={{ fontSize: "clamp(2.75rem, 6vw, 6rem)" }}
                    >
                        {p.name}
                    </h3>
                    <p className="mt-6 max-w-xl text-xl font-bold leading-snug md:text-2xl">{p.description}</p>
                    <ul className={cn("mt-6 max-w-xl space-y-2.5 text-base leading-relaxed md:text-lg", t.sub)}>
                        {p.examples.map((e) => (
                            <li key={e} className="flex gap-3">
                                <span aria-hidden className={cn("mt-[0.6em] inline-block h-1.5 w-1.5 shrink-0 bg-current", t.accent)} />
                                {e}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={cn("relative lg:col-span-5", t.flip ? "lg:order-1" : "lg:col-start-8")}>
                    <MaskReveal direction={t.flip ? "right" : "left"} className={cn("relative w-full overflow-hidden", p.imageWide ? "aspect-[3/2] max-w-2xl lg:max-w-none" : "aspect-[4/5] max-w-md lg:max-w-none")}>
                        <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width:1024px) 38vw, 90vw" className="object-cover" />
                    </MaskReveal>
                    <span
                        aria-hidden
                        className={cn("absolute -bottom-4 h-8 w-8", t.flip ? "-right-4" : "-left-4", index % 2 ? "bg-ktp-navy" : "bg-ktp-cyan")}
                    />
                </div>
            </div>
        </li>
    );
}

function Progress({ progress }: { progress: MotionValue<number> }) {
    const width = useTransform(progress, [0.05, 0.95], ["0%", "100%"]);
    return (
        <div className="absolute inset-x-0 bottom-8" aria-hidden>
            <div className="container flex items-center gap-4">
                <div className="relative h-1 flex-1 bg-white/15 mix-blend-difference">
                    <motion.div style={{ width }} className="absolute inset-y-0 left-0 bg-white" />
                </div>
            </div>
        </div>
    );
}
