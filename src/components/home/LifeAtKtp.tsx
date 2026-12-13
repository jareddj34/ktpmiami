"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal, SplitText } from "@/components/motion";
import { photo } from "@/data/site";
import { cn } from "@/lib/utils";

// Photos for the two moving rows (the hero/about/pillars already use others).
const ROW_A = [
    "/images/Brotherhood/Brotherhood1.JPEG",
    "/images/Brotherhood/Brotherhood10.JPEG",
    "/images/Brotherhood/Brotherhood11.JPEG",
    "/images/Brotherhood/Brotherhood12.JPEG",
    "/images/Brotherhood/Brotherhood3.JPEG",
    "/images/Brotherhood/Brotherhood8.JPEG",
    "/images/ProfessionalPics/Professional2.JPEG",
];
const ROW_B = [
    "/images/Brotherhood/Brotherhood2.JPEG",
    "/images/Brotherhood/Brotherhood5.JPEG",
    "/images/Brotherhood/Brotherhood6.JPEG",
    "/images/Brotherhood/BrotherhoodFormal2k26.JPG",
    "/images/Brotherhood/Brotherhood7.JPEG",
    "/images/Brotherhood/volleyball.jpg",
    "/images/Brotherhood/BrotherhoodSemiFormal.JPEG",
];
const pick = (srcs: string[]) => srcs.map(photo);

export default function LifeAtKtp() {
    const ref = useRef<HTMLElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const xA = useTransform(scrollYProgress, [0, 1], ["5%", "-30%"]);
    const xB = useTransform(scrollYProgress, [0, 1], ["-30%", "5%"]);

    return (
        <section ref={ref} aria-labelledby="life-title" className="relative overflow-hidden bg-ktp-paper py-section">
            <div className="container grid gap-10 md:grid-cols-12">
                <div className="md:col-span-7">
                    <SplitText as="h2" id="life-title" text="More than a résumé line." className="display-lg max-w-[11ch] text-ktp-ink" />
                </div>
                <Reveal delay={0.2} className="self-end md:col-span-4 md:col-start-9">
                    <p className="text-lg leading-relaxed text-ktp-muted">
                        Formals and climbing gyms, hackathons and cookouts. Every photo here is our members, on a regular
                        week or a big night.
                    </p>
                </Reveal>
            </div>

            {/* Scroll-linked photo rows (static and swipeable with reduced motion) */}
            <div className="mt-20 space-y-4 md:space-y-6" aria-label="Chapter photo gallery" role="group">
                {[
                    { photos: pick(ROW_A), x: xA },
                    { photos: pick(ROW_B), x: xB },
                ].map((row, r) => (
                    <div key={r} className={cn(reduce && "no-scrollbar overflow-x-auto")}>
                        <motion.ul style={reduce ? undefined : { x: row.x }} className="flex w-max gap-4 px-4 md:gap-6">
                            {row.photos.map((p, i) => (
                                <li
                                    key={p.src}
                                    className={cn(
                                        "duotone-hover relative shrink-0 overflow-hidden bg-ktp-line",
                                        p.portrait ? "aspect-[3/4] h-[38vw] md:h-[26vw]" : "aspect-[4/3] h-[38vw] md:h-[26vw]",
                                        i % 3 === 1 && "md:translate-y-8"
                                    )}
                                >
                                    <Image src={p.src} alt={p.alt} fill sizes="(min-width:768px) 36vw, 52vw" className="object-cover" />
                                </li>
                            ))}
                        </motion.ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
