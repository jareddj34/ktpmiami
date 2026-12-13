"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "@/components/motion";
import { PixelBubble, PixelIcon, PixelNumber } from "@/components/pixel";
import type { RushEvent, RushStep } from "@/data/rush";
import { cn } from "@/lib/utils";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function parseDate(iso: string) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
}

type Status = "past" | "upcoming" | null;

/** Decides past/upcoming in the browser so it's correct on the day you visit. */
export function useEventStatuses(events: RushEvent[]): Status[] {
    const [statuses, setStatuses] = useState<Status[]>(() => events.map(() => null));
    useEffect(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        setStatuses(events.map((e) => (e.date ? (parseDate(e.date) < today ? "past" : "upcoming") : null)));
    }, [events]);
    return statuses;
}

/** Shown if every dated event in the announced cycle has already passed. */
export function RushStatusNote({ events, semester }: { events: RushEvent[]; semester: string }) {
    const statuses = useEventStatuses(events);
    const dated = statuses.filter((s) => s !== null);
    if (dated.length === 0 || dated.some((s) => s === "upcoming")) return null;
    return (
        <div role="status" className="border-2 border-ktp-ink bg-ktp-sky px-5 py-4 text-ktp-ink">
            <p className="font-bold">
                The {semester} rush dates below have passed. Follow us on Instagram for upcoming recruitment updates.
            </p>
        </div>
    );
}

export default function RushTimeline({ events }: { events: RushEvent[] }) {
    const ref = useRef<HTMLOListElement>(null);
    const reduce = useReducedMotion();
    const statuses = useEventStatuses(events);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
    const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

    return (
        <ol ref={ref} className="relative">
            {/* progress rail */}
            <div className="absolute bottom-0 left-[11px] top-0 w-[3px] bg-ktp-line md:left-[calc(25%-2px)]" aria-hidden>
                <motion.div style={reduce ? undefined : { scaleY }} className="h-full w-full origin-top bg-ktp-navy" />
            </div>

            {events.map((e, i) => {
                const date = e.date ? parseDate(e.date) : null;
                const status = statuses[i];
                return (
                    <li key={e.title} className="relative grid gap-6 pb-24 pl-12 last:pb-0 md:grid-cols-4 md:gap-10 md:pl-0">
                        {/* node */}
                        <span
                            aria-hidden
                            className={cn(
                                "absolute left-0 top-2 h-6 w-6 border-[3px] border-ktp-navy md:left-[calc(25%-12px)]",
                                status === "past" ? "bg-ktp-navy" : "bg-white"
                            )}
                        />

                        {/* number + date */}
                        <Reveal className="md:pr-14 md:text-right">
                            <PixelNumber value={String(i + 1).padStart(2, "0")} size={64} className="text-ktp-navy" />
                            <p className="mt-4 text-2xl font-black tracking-tight text-ktp-ink">
                                {date ? `${DAYS[date.getDay()]}, ${MONTHS[date.getMonth()]} ${date.getDate()}` : "Date TBA"}
                            </p>
                            <p className="text-ktp-muted">{e.time ?? (date ? "Time TBA" : "We’ll reach out to schedule")}</p>
                        </Reveal>

                        {/* content */}
                        <Reveal delay={0.1} className="md:col-span-3 md:pl-14">
                            <div className="group relative border-2 border-ktp-ink bg-white p-6 shadow-[8px_8px_0_0_rgb(var(--ktp-ink))] transition-transform duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0_0_rgb(var(--ktp-navy))] md:p-8">
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <PixelIcon name={e.icon} size={36} className="text-ktp-navy" />
                                        <h3 className="text-3xl font-black tracking-tight text-ktp-ink md:text-4xl">{e.title}</h3>
                                    </div>
                                    {status && (
                                        <span
                                            className={cn(
                                                "px-2 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em]",
                                                status === "past" ? "bg-ktp-line text-ktp-muted" : "bg-ktp-navy text-white"
                                            )}
                                        >
                                            {status === "past" ? "Past" : "Upcoming"}
                                        </span>
                                    )}
                                </div>
                                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ktp-muted">{e.description}</p>
                                {(e.location || e.link) && (
                                    <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 border-t border-ktp-line pt-5 text-sm">
                                        {e.location && (
                                            <div>
                                                <dt className="eyebrow text-ktp-navy">Where</dt>
                                                <dd className="mt-1 font-bold text-ktp-ink">{e.location}</dd>
                                            </div>
                                        )}
                                        {e.link && (
                                            <div>
                                                <dt className="eyebrow text-ktp-navy">Register</dt>
                                                <dd className="mt-1">
                                                    <a href={e.link.href} target="_blank" rel="noopener noreferrer" className="font-bold text-ktp-navy underline underline-offset-4">
                                                        {e.link.label} ↗
                                                    </a>
                                                </dd>
                                            </div>
                                        )}
                                    </dl>
                                )}
                            </div>
                            {i === 0 && (
                                <PixelBubble tail="left" className="ml-6 mt-8 rotate-1 text-sm font-bold">
                                    bring your questions — about rush, KTP, or anything else!
                                </PixelBubble>
                            )}
                        </Reveal>
                    </li>
                );
            })}
        </ol>
    );
}

/**
 * How rush works, with no dates. Shown between cycles, so nothing out of date
 * is presented as upcoming. Same visual language as the dated timeline.
 */
export function RushProcess({ steps }: { steps: RushStep[] }) {
    const ref = useRef<HTMLOListElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
    const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

    return (
        <ol ref={ref} className="relative">
            <div className="absolute bottom-0 left-[11px] top-0 w-[3px] bg-ktp-line md:left-[calc(25%-2px)]" aria-hidden>
                <motion.div style={reduce ? undefined : { scaleY }} className="h-full w-full origin-top bg-ktp-navy" />
            </div>

            {steps.map((s, i) => {
                const newPhase = i === 0 || steps[i - 1].phase !== s.phase;
                return (
                    <li key={s.title} className="relative grid gap-6 pb-16 pl-12 last:pb-0 md:grid-cols-4 md:gap-10 md:pb-20 md:pl-0">
                        <span
                            aria-hidden
                            className="absolute left-0 top-2 h-6 w-6 border-[3px] border-ktp-navy bg-white md:left-[calc(25%-12px)]"
                        />

                        <Reveal className="md:pr-14 md:text-right">
                            <PixelNumber value={String(i + 1).padStart(2, "0")} size={56} className="text-ktp-navy" />
                            {newPhase && <p className="mt-4 text-lg font-black tracking-tight text-ktp-ink">{s.phase}</p>}
                        </Reveal>

                        <Reveal delay={0.1} className="md:col-span-3 md:pl-14">
                            <div className="border-2 border-ktp-ink bg-white p-6 shadow-[8px_8px_0_0_rgb(var(--ktp-ink))] transition-transform duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0_0_rgb(var(--ktp-navy))] motion-reduce:transition-none motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0 md:p-8">
                                <div className="flex items-center gap-4">
                                    <PixelIcon name={s.icon} size={32} className="shrink-0 text-ktp-navy" />
                                    <h3 className="text-2xl font-black tracking-tight text-ktp-ink md:text-3xl">{s.title}</h3>
                                </div>
                                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ktp-muted">{s.description}</p>
                                {s.dress && (
                                    <p className="mt-5 border-t border-ktp-line pt-4 text-sm text-ktp-ink">
                                        <span className="font-bold">Dress:</span> {s.dress}
                                    </p>
                                )}
                            </div>
                            {i === 0 && (
                                <PixelBubble tail="left" className="ml-6 mt-8 rotate-1 text-sm font-bold">
                                    bring your questions — about rush, KTP, or anything else!
                                </PixelBubble>
                            )}
                        </Reveal>
                    </li>
                );
            })}
        </ol>
    );
}
