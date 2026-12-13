"use client";

/**
 * "Where We Work": scroll-driven convergence.
 *
 * Interaction adapted from Skiper UI's "skiper31" component
 * (https://skiper-ui.com/registry/skiper31.json). As you scroll, letters and
 * company logos start scattered outward from the center and settle into
 * place. Rewritten for KTP with framer-motion only. The original's Lenis
 * smooth-scroll dependency was left out on purpose (no scroll hijacking).
 * See docs/REDESIGN.md for the licensing note.
 *
 * Company data lives in src/data/companies.ts. Sigma companies and KTP's
 * national alumni network are kept apart, and labeled apart, on purpose.
 */
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { nationalCompanies, sigmaCompanies, type Company } from "@/data/companies";
import { Reveal } from "@/components/motion";

const HEADLINE = "Where we work";
/** Rows alternate 7 / 6 for a staggered, brick-like grid. */
const ROW_SIZES = [7, 6];

const rows = (list: Company[]) => {
    const out: Company[][] = [];
    for (let start = 0, i = 0; start < list.length; i++) {
        const size = ROW_SIZES[i % ROW_SIZES.length];
        out.push(list.slice(start, start + size));
        start += size;
    }
    return out;
};

export default function WhereWeWork() {
    const textRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);
    const reduce = !!useReducedMotion();
    const { scrollYProgress: textProgress } = useScroll({ target: textRef, offset: ["start end", "center center"] });
    const { scrollYProgress: logoProgress } = useScroll({ target: logoRef, offset: ["start end", "center center"] });

    const chars = HEADLINE.split("");
    const charCenter = Math.floor(chars.length / 2);

    return (
        <section aria-labelledby="work-title" className="relative overflow-hidden bg-white">
            <div ref={textRef} className="flex min-h-[60vh] items-center justify-center px-4 pt-section md:min-h-[70vh]">
                <h2
                    id="work-title"
                    aria-label={HEADLINE}
                    className="text-center font-black uppercase leading-none tracking-[-0.04em] text-ktp-navy"
                    style={{ fontSize: "clamp(2.75rem, 10vw, 10rem)", perspective: "600px" }}
                >
                    {chars.map((c, i) => (
                        <Char key={i} char={c} offset={i - charCenter} progress={textProgress} reduce={reduce} />
                    ))}
                </h2>
            </div>

            <div ref={logoRef} className="container flex flex-col items-center gap-20 pb-section">
                {sigmaCompanies.length > 0 && (
                    <CompanyGroup
                        title="Sigma members and alumni"
                        intro="Where brothers from our chapter have interned and work."
                        companies={sigmaCompanies}
                        progress={logoProgress}
                        reduce={reduce}
                    />
                )}
                <CompanyGroup
                    title="The KTP national network"
                    intro="Kappa Theta Pi has chapters across the country. Alumni from those chapters work at companies like these, and joining Sigma connects you to that network."
                    companies={nationalCompanies}
                    progress={logoProgress}
                    reduce={reduce}
                />
            </div>
        </section>
    );
}

function CompanyGroup({
    title,
    intro,
    companies,
    progress,
    reduce,
}: {
    title: string;
    intro: string;
    companies: Company[];
    progress: MotionValue<number>;
    reduce: boolean;
}) {
    return (
        <div className="flex w-full flex-col items-center">
            <Reveal className="max-w-xl text-center">
                <h3 className="text-2xl font-black tracking-tight text-ktp-ink md:text-3xl">{title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ktp-muted">{intro}</p>
            </Reveal>
            <div className="mt-12 flex w-full flex-col items-center gap-3 md:gap-4">
                {rows(companies).map((row, r) => (
                    <ul key={r} className="flex flex-wrap justify-center gap-3 md:gap-4 lg:flex-nowrap">
                        {row.map((c, i) => (
                            <Name key={c.name} company={c} offset={i - (row.length - 1) / 2} row={r} progress={progress} reduce={reduce} />
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    );
}

function Char({ char, offset, progress, reduce }: { char: string; offset: number; progress: MotionValue<number>; reduce: boolean }) {
    const x = useTransform(progress, [0, 1], [offset * 50, 0]);
    const rotateX = useTransform(progress, [0, 1], [offset * 50, 0]);
    const opacity = useTransform(progress, [0, 0.6], [0.15, 1]);
    return (
        <motion.span aria-hidden className="inline-block" style={reduce ? undefined : { x, rotateX, opacity }}>
            {char === " " ? "\u00A0" : char}
        </motion.span>
    );
}

function Name({
    company,
    offset,
    row,
    progress,
    reduce,
}: {
    company: Company;
    offset: number;
    row: number;
    progress: MotionValue<number>;
    reduce: boolean;
}) {
    const x = useTransform(progress, [0, 1], [offset * 70, 0]);
    const y = useTransform(progress, [0, 1], [Math.abs(offset) * 40 + row * 24, 0]);
    const rotate = useTransform(progress, [0, 1], [offset * 10, 0]);
    const scale = useTransform(progress, [0, 1], [0.8, 1]);
    return (
        <motion.li
            style={reduce ? undefined : { x, y, rotate, scale }}
            className="flex h-16 w-[8.5rem] shrink-0 items-center justify-center border border-ktp-line bg-white px-4 py-3 md:h-20 md:w-40 md:px-5"
        >
            <Image
                src={company.logo}
                alt={company.name}
                width={company.width}
                height={company.height}
                unoptimized
                className="h-full w-auto max-w-full object-contain"
            />
        </motion.li>
    );
}
