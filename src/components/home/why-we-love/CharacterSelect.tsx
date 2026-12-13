"use client";

/**
 * "Why we love KTP": character select screen.
 *
 * Three layers on the stage: the selected member's real photo (blended into
 * the background), their pixel sprite in front, and a dialogue box with their
 * response. A lineup of all members below acts as the selector.
 *
 * The visitor drives it: nothing auto-advances. Arrow keys move through the
 * lineup; Home/End jump to the ends.
 */
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sprite } from "@/components/pixel/Sprite";
import { Caret } from "@/components/pixel";
import type { WhyWeLoveMember } from "@/data/whyWeLoveKtp";
import { cn } from "@/lib/utils";

const initialsOf = (name: string) =>
    name
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

/** Stepped easing so the idle bob moves in whole "pixels", like a game. */
const stepped = (n: number) => (t: number) => Math.round(t * n) / n;

export default function CharacterSelect({
    members,
    available,
}: {
    members: WhyWeLoveMember[];
    /** id → whether the sprite PNG exists on disk. */
    available: Record<string, boolean>;
}) {
    const [index, setIndex] = useState(0);
    const reduce = !!useReducedMotion();
    const buttons = useRef<(HTMLButtonElement | null)[]>([]);
    const m = members[index];

    const select = (i: number, focus = false) => {
        const next = (i + members.length) % members.length;
        setIndex(next);
        if (focus) buttons.current[next]?.focus();
    };

    const onKey = (e: KeyboardEvent<HTMLUListElement>) => {
        const keys: Record<string, number> = {
            ArrowRight: index + 1,
            ArrowDown: index + 1,
            ArrowLeft: index - 1,
            ArrowUp: index - 1,
            Home: 0,
            End: members.length - 1,
        };
        if (e.key in keys) {
            e.preventDefault();
            select(keys[e.key], true);
        }
    };

    return (
        <div>
            {/* ---------------------------------------------------------- Stage */}
            <div className="relative isolate overflow-hidden bg-ktp-navy">
                {/* Layer 1: real photo, crossfaded and blended into the navy */}
                <div className="absolute inset-0 -z-10" aria-hidden>
                    <AnimatePresence initial={false}>
                        <motion.div
                            key={m.id}
                            className="absolute inset-0 lg:right-[38%]"
                            initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: reduce ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <Image
                                src={m.photo}
                                alt=""
                                fill
                                sizes="(min-width:1024px) 62vw, 100vw"
                                className="object-cover object-[50%_20%] opacity-70 mix-blend-luminosity"
                            />
                        </motion.div>
                    </AnimatePresence>
                    {/* fades: into the navy toward the dialogue (desktop) and at the bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-ktp-navy via-ktp-navy/60 to-ktp-navy/10 lg:bg-gradient-to-l lg:from-ktp-navy lg:from-[38%] lg:via-ktp-navy/50 lg:to-ktp-navy/0" />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ktp-navy to-transparent" />
                    <div className="pixel-grid absolute inset-0 [--grid-color:rgb(255_255_255/0.05)]" />
                </div>

                <div className="container grid min-h-[min(38rem,68svh)] items-end gap-8 pb-10 pt-14 lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-16">
                    {/* Layer 2: pixel sprite */}
                    <div className="relative flex justify-center lg:col-span-5 lg:self-end">
                        <AnimatePresence mode="popLayout" initial={false}>
                            <motion.div
                                key={m.id}
                                className="relative flex flex-col items-center"
                                initial={reduce ? { opacity: 0 } : { opacity: 0, y: -60, scaleY: 1.08 }}
                                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                                exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, transition: { duration: 0.15 } }}
                                transition={
                                    reduce ? { duration: 0.2 } : { type: "spring", stiffness: 520, damping: 18, mass: 0.9 }
                                }
                            >
                                <motion.div
                                    animate={reduce ? undefined : { y: [0, -8, 0] }}
                                    transition={{ duration: 1.4, repeat: Infinity, ease: stepped(4) }}
                                >
                                    <Sprite
                                        sprite={m.sprite}
                                        available={!!available[m.id]}
                                        label={`Pixel-art character of ${m.name}`}
                                        initials={initialsOf(m.name)}
                                        className="h-52 sm:h-64 lg:h-[clamp(14rem,40svh,26rem)]"
                                    />
                                </motion.div>
                                {/* pixel floor shadow */}
                                <span aria-hidden className="mt-2 block h-2 w-40 bg-black/25 [box-shadow:8px_4px_0_-0px_rgb(0_0_0/0.15),-8px_4px_0_0_rgb(0_0_0/0.15)]" />
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Layer 3: dialogue */}
                    <div className="lg:col-span-7 lg:pl-6">
                        <Dialogue members={members} index={index} reduce={reduce} />
                    </div>
                </div>
            </div>

            {/* ---------------------------------------------------------- Lineup */}
            <div className="no-scrollbar -mx-4 mt-4 overflow-x-auto px-4 pb-4 pt-10 md:mx-0 md:px-0">
                <ul
                    role="group"
                    aria-label="Choose a member"
                    onKeyDown={onKey}
                    className="mx-auto flex w-max gap-4 md:gap-6"
                >
                    {members.map((c, i) => {
                        const selected = i === index;
                        return (
                            <li key={c.id} className="relative">
                                {selected && (
                                    <motion.span
                                        layoutId="select-cursor"
                                        aria-hidden
                                        className="absolute -top-9 left-1/2 -translate-x-1/2"
                                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 600, damping: 35 }}
                                    >
                                        <SelectArrow reduce={reduce} />
                                    </motion.span>
                                )}
                                <motion.button
                                    ref={(el) => {
                                        buttons.current[i] = el;
                                    }}
                                    type="button"
                                    aria-pressed={selected}
                                    aria-controls="wwl-dialogue"
                                    aria-label={`${c.name}, ${c.discipline}`}
                                    tabIndex={selected ? 0 : -1}
                                    onClick={() => select(i)}
                                    whileHover={reduce ? undefined : { y: -6 }}
                                    whileTap={reduce ? undefined : { y: -2, scale: 0.97 }}
                                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                                    className={cn(
                                        "group flex w-28 flex-col items-center gap-3 bg-white px-3 pb-3 pt-4 outline-none transition-shadow md:w-32",
                                        selected
                                            ? "[box-shadow:0_-4px_0_0_rgb(var(--ktp-cyan)),0_4px_0_0_rgb(var(--ktp-cyan)),-4px_0_0_0_rgb(var(--ktp-cyan)),4px_0_0_0_rgb(var(--ktp-cyan)),8px_8px_0_0_rgb(var(--ktp-navy))]"
                                            : "[box-shadow:0_-2px_0_0_rgb(var(--ktp-line)),0_2px_0_0_rgb(var(--ktp-line)),-2px_0_0_0_rgb(var(--ktp-line)),2px_0_0_0_rgb(var(--ktp-line))]",
                                        "focus-visible:[box-shadow:0_-4px_0_0_rgb(var(--ktp-blue)),0_4px_0_0_rgb(var(--ktp-blue)),-4px_0_0_0_rgb(var(--ktp-blue)),4px_0_0_0_rgb(var(--ktp-blue))]"
                                    )}
                                >
                                    <Sprite
                                        sprite={c.sprite}
                                        available={!!available[c.id]}
                                        label=""
                                        initials={initialsOf(c.name)}
                                        className="h-24 md:h-28"
                                    />
                                    <span
                                        className={cn(
                                            "text-center text-sm font-black leading-tight",
                                            selected ? "text-ktp-navy" : "text-ktp-ink"
                                        )}
                                    >
                                        {c.name}
                                    </span>
                                </motion.button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}

/**
 * Pixel-edged dialogue box. Every member's text is stacked in the same grid
 * cell (only the selected one is visible), so the box is always as tall as
 * the longest response: no layout shift when switching.
 */
function Dialogue({ members, index, reduce }: { members: WhyWeLoveMember[]; index: number; reduce: boolean }) {
    const ink = "rgb(var(--ktp-ink))";
    return (
        <div
            className="relative mx-auto max-w-2xl bg-white text-ktp-ink lg:mx-0"
            style={{
                boxShadow: `0 -4px 0 0 ${ink}, 0 4px 0 0 ${ink}, -4px 0 0 0 ${ink}, 4px 0 0 0 ${ink}, 10px 10px 0 0 rgb(var(--ktp-cyan))`,
            }}
        >
            {/* name plate */}
            <div className="grid bg-ktp-ink px-6 py-3 text-white md:px-8">
                {members.map((c, i) => (
                    <Swap key={c.id} active={i === index} reduce={reduce} delay={0}>
                        <p className="text-xl font-black tracking-tight md:text-2xl">{c.name}</p>
                        <p className="text-sm text-ktp-sky md:text-base">{c.discipline}</p>
                    </Swap>
                ))}
            </div>

            <div id="wwl-dialogue" aria-live="polite" className="relative grid px-6 pb-8 pt-6 md:px-8 md:pb-10 md:pt-7">
                {members.map((c, i) => (
                    <Swap key={c.id} active={i === index} reduce={reduce} delay={0.08}>
                        <p className="text-lg leading-relaxed md:text-xl md:leading-relaxed">{c.testimonial}</p>
                    </Swap>
                ))}
                <Caret className="absolute bottom-4 right-5 text-ktp-blue" />
            </div>
        </div>
    );
}

function Swap({
    active,
    reduce,
    delay,
    children,
}: {
    active: boolean;
    reduce: boolean;
    delay: number;
    children: React.ReactNode;
}) {
    return (
        <motion.div
            aria-hidden={!active}
            className={cn("[grid-area:1/1]", !active && "pointer-events-none")}
            initial={false}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 8 }}
            transition={{ duration: reduce ? 0 : active ? 0.35 : 0.12, delay: active && !reduce ? delay : 0, ease: [0.16, 1, 0.3, 1] }}
            style={{ visibility: active ? "visible" : "hidden" }}
        >
            {children}
        </motion.div>
    );
}

/** Small bouncing pixel arrow over the selected character. */
function SelectArrow({ reduce }: { reduce: boolean }) {
    return (
        <motion.svg
            viewBox="0 0 7 5"
            width={28}
            height={20}
            shapeRendering="crispEdges"
            className="text-ktp-cyan drop-shadow-[2px_2px_0_rgb(var(--ktp-navy))]"
            animate={reduce ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: stepped(2) }}
        >
            <rect x="0" y="0" width="7" height="1" fill="currentColor" />
            <rect x="1" y="1" width="5" height="1" fill="currentColor" />
            <rect x="2" y="2" width="3" height="1" fill="currentColor" />
            <rect x="3" y="3" width="1" height="1" fill="currentColor" />
        </motion.svg>
    );
}
