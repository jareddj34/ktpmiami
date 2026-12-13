"use client";

/**
 * Shared motion primitives (built on framer-motion, already a dependency).
 * All of them respect the visitor's "reduce motion" setting: content is shown
 * in its final state with no movement.
 */
import {
    animate,
    motion,
    useInView,
    useReducedMotion,
    useScroll,
    useTransform,
    type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Fades + lifts its children in once they scroll into view. */
export function Reveal({
    children,
    className,
    delay = 0,
    y = 40,
    as = "div",
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
    as?: "div" | "li" | "section" | "article";
}) {
    const reduce = useReducedMotion();
    const Comp = motion[as];
    return (
        <Comp
            className={className}
            initial={reduce ? false : { opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.9, ease: EASE, delay }}
        >
            {children}
        </Comp>
    );
}

/**
 * Editorial heading reveal: each word slides up from behind a mask.
 * Screen readers get the plain text once via aria-label.
 */
export function SplitText({
    text,
    className,
    as = "h2",
    delay = 0,
    stagger = 0.06,
    immediate = false,
    id,
}: {
    text: string;
    className?: string;
    id?: string;
    as?: "h1" | "h2" | "h3" | "p" | "span";
    delay?: number;
    stagger?: number;
    /** Animate on mount instead of on scroll (use for above-the-fold text). */
    immediate?: boolean;
}) {
    const reduce = useReducedMotion();
    const Tag = as;
    const words = text.split(" ");
    const target = { y: "0%" };
    return (
        <Tag id={id} className={className} aria-label={text}>
            {words.map((word, i) => (
                <span
                    key={i}
                    aria-hidden
                    className="inline-block overflow-hidden pb-[0.16em] -mb-[0.16em] align-bottom"
                >
                    <motion.span
                        className="inline-block will-change-transform"
                        initial={reduce ? false : { y: "110%" }}
                        {...(immediate
                            ? { animate: target }
                            : { whileInView: target, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
                        transition={{ duration: 1, ease: EASE, delay: delay + i * stagger }}
                    >
                        {word}
                        {i < words.length - 1 ? " " : ""}
                    </motion.span>
                </span>
            ))}
        </Tag>
    );
}

/** Counts from 0 to `value` when scrolled into view. */
export function CountUp({ value, className }: { value: number; className?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
    const reduce = useReducedMotion();
    const [display, setDisplay] = useState(reduce ? value : 0);

    useEffect(() => {
        if (!inView) return;
        if (reduce) {
            setDisplay(value);
            return;
        }
        const controls = animate(0, value, {
            duration: 1.8,
            ease: EASE,
            onUpdate: (v) => setDisplay(Math.round(v)),
        });
        return () => controls.stop();
    }, [inView, value, reduce]);

    return (
        <span ref={ref} className={className}>
            {/* Real number for assistive tech; animated digits are decorative */}
            <span className="sr-only">{value}</span>
            <span aria-hidden className="tabular-nums">
                {display}
            </span>
        </span>
    );
}

/** Moves children vertically at a different speed than the page. */
export function Parallax({
    children,
    className,
    speed = 0.15,
}: {
    children: ReactNode;
    className?: string;
    /** Positive moves slower than scroll, negative faster. */
    speed?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}%`, `${-speed * 100}%`]);
    return (
        <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
            {children}
        </motion.div>
    );
}

/** Wipes an image (or anything) into view with a clip-path mask. */
export function MaskReveal({
    children,
    className,
    direction = "up",
    delay = 0,
    immediate = false,
}: {
    children: ReactNode;
    className?: string;
    direction?: "up" | "left" | "right";
    delay?: number;
    immediate?: boolean;
}) {
    const reduce = useReducedMotion();
    const hidden = {
        up: "inset(100% 0% 0% 0%)",
        left: "inset(0% 100% 0% 0%)",
        right: "inset(0% 0% 0% 100%)",
    }[direction];
    const shown = { clipPath: "inset(0% 0% 0% 0%)" };
    return (
        <motion.div
            className={className}
            initial={reduce ? false : { clipPath: hidden }}
            {...(immediate
                ? { animate: shown }
                : { whileInView: shown, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
            transition={{ duration: 1.3, ease: EASE, delay }}
        >
            {children}
        </motion.div>
    );
}

/** Convenience hook: section scroll progress from entering to leaving the viewport. */
export function useSectionProgress(offset: ["start end", "end start"] | ["start start", "end end"] = ["start start", "end end"]) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset });
    return { ref, progress: scrollYProgress as MotionValue<number> };
}

export { cn };
