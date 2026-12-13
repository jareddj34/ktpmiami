"use client";

/**
 * Y2K / pixel-art accents. Use sparingly — they are seasoning, not the meal.
 *  • <PixelIcon>     crisp pixel icons drawn from text grids below
 *  • <PixelBubble>   speech bubble with a stepped pixel outline
 *  • <PixelDissolve> pixel-by-pixel reveal overlay for images
 */
import { useInView, useReducedMotion } from "framer-motion";
import { useMemo, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Each icon is a grid: "#" = filled pixel, "." = empty.
const ICONS = {
    briefcase: [
        "....####....",
        "...#....#...",
        "############",
        "#..........#",
        "#..........#",
        "#####..#####",
        "#....##....#",
        "#..........#",
        "#..........#",
        "############",
    ],
    network: [
        "....####....",
        "....####....",
        ".....##.....",
        ".....##.....",
        "...######...",
        "...#....#...",
        "...#....#...",
        ".####..####.",
        ".####..####.",
        ".####..####.",
    ],
    people: [
        "..##....##..",
        ".####..####.",
        ".####..####.",
        "..##....##..",
        "............",
        ".####..####.",
        "############",
        "############",
        "############",
    ],
    chip: [
        "..#..##..#..",
        "############",
        ".#........#.",
        "##.######.##",
        ".#.#....#.#.",
        "##.#....#.##",
        ".#.######.#.",
        "##........##",
        "############",
        "..#..##..#..",
    ],
    cap: [
        ".....##.....",
        "...######...",
        ".##########.",
        "############",
        ".##########.",
        "...######..#",
        "...######..#",
        "...######..#",
        "....####...#",
        "..........##",
    ],
    house: [
        ".....##.....",
        "....####....",
        "...######...",
        "..########..",
        ".##########.",
        "############",
        ".#........#.",
        ".#..##....#.",
        ".#..##.##.#.",
        ".#..##.##.#.",
        ".#..##....#.",
        ".##########.",
    ],
    mixer: [
        "############",
        ".#........#.",
        "..#......#..",
        "...#....#...",
        "....#..#....",
        ".....##.....",
        ".....##.....",
        ".....##.....",
        ".....##.....",
        "...######...",
    ],
    paper: [
        "########....",
        "#......##...",
        "#......#.#..",
        "#......####.",
        "#.######..#.",
        "#.........#.",
        "#.######..#.",
        "#.........#.",
        "#.#####...#.",
        "#.........#.",
        "###########.",
    ],
    lock: [
        "....####....",
        "...#....#...",
        "..#......#..",
        "..#......#..",
        "############",
        "#..........#",
        "#....##....#",
        "#....##....#",
        "#.....#....#",
        "#..........#",
        "############",
    ],
    arrow: [
        "....#...",
        "....##..",
        "#######.",
        "########",
        "#######.",
        "....##..",
        "....#...",
    ],
    video: [
        "............",
        "#######.....",
        "#.....#...##",
        "#.....#..###",
        "#.....#.####",
        "#.....#.####",
        "#.....#..###",
        "#.....#...##",
        "#######.....",
        "............",
    ],
    flag: [
        "##..........",
        "##########..",
        "##########..",
        "##..######..",
        "##########..",
        "##########..",
        "##..........",
        "##..........",
        "##..........",
        "##..........",
    ],
    sparkle: [
        "...#...",
        "..###..",
        "#######",
        "..###..",
        "...#...",
    ],
} as const;

export type PixelIconName = keyof typeof ICONS;

export function PixelIcon({
    name,
    size = 32,
    className,
    title,
}: {
    name: PixelIconName;
    /** Rendered height in px; width follows the grid's aspect ratio. */
    size?: number;
    className?: string;
    /** Give a title only when the icon carries meaning on its own. */
    title?: string;
}) {
    const rows = ICONS[name];
    const w = rows[0].length;
    const h = rows.length;
    return (
        <svg
            viewBox={`0 0 ${w} ${h}`}
            height={size}
            width={(size * w) / h}
            shapeRendering="crispEdges"
            fill="currentColor"
            className={cn("inline-block shrink-0", className)}
            role={title ? "img" : undefined}
            aria-hidden={title ? undefined : true}
        >
            {title && <title>{title}</title>}
            {rows.flatMap((row, y) =>
                row.split("").map((c, x) => (c === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} /> : null))
            )}
        </svg>
    );
}

/** Speech bubble with a stepped (pixel) outline and a tail. */
export function PixelBubble({
    children,
    className,
    tail = "left",
}: {
    children: ReactNode;
    className?: string;
    tail?: "left" | "right" | "none";
}) {
    return (
        <div className={cn("relative inline-block text-ktp-ink", className)}>
            <div className="relative bg-white px-5 py-4 text-ktp-ink [box-shadow:0_-4px_0_0_rgb(var(--ktp-ink)),0_4px_0_0_rgb(var(--ktp-ink)),-4px_0_0_0_rgb(var(--ktp-ink)),4px_0_0_0_rgb(var(--ktp-ink)),8px_8px_0_0_rgb(var(--ktp-ink)/0.25)]">
                {children}
            </div>
            {tail !== "none" && (
                <svg
                    aria-hidden
                    viewBox="0 0 5 4"
                    width={20}
                    height={16}
                    shapeRendering="crispEdges"
                    className={cn("absolute -bottom-[19px]", tail === "left" ? "left-6" : "right-6 -scale-x-100")}
                >
                    <rect x="0" y="0" width="4" height="1" fill="rgb(var(--ktp-ink))" />
                    <rect x="1" y="0" width="2" height="1" fill="white" />
                    <rect x="0" y="1" width="1" height="1" fill="rgb(var(--ktp-ink))" />
                    <rect x="1" y="1" width="1" height="1" fill="white" />
                    <rect x="2" y="1" width="1" height="1" fill="rgb(var(--ktp-ink))" />
                    <rect x="0" y="2" width="2" height="1" fill="rgb(var(--ktp-ink))" />
                    <rect x="0" y="3" width="1" height="1" fill="rgb(var(--ktp-ink))" />
                </svg>
            )}
        </div>
    );
}

/** Small deterministic PRNG so server and client render the same order. */
function seeded(seed: number) {
    let s = seed;
    return () => {
        s = (s * 9301 + 49297) % 233280;
        return s / 233280;
    };
}

/**
 * Covers its children with a grid of solid "pixels" that blink away in random
 * order when scrolled into view. With reduced motion the overlay never renders.
 */
export function PixelDissolve({
    children,
    className,
    cols = 12,
    rows = 8,
    color = "rgb(var(--ktp-ink))",
    duration = 0.9,
    delay = 0,
    seed = 7,
}: {
    children: ReactNode;
    className?: string;
    cols?: number;
    rows?: number;
    color?: string;
    duration?: number;
    delay?: number;
    seed?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
    const reduce = useReducedMotion();
    const delays = useMemo(() => {
        const rand = seeded(seed);
        return Array.from({ length: cols * rows }, () => rand() * duration);
    }, [cols, rows, duration, seed]);

    return (
        <div ref={ref} className={cn("relative", className)}>
            {children}
            {!reduce && (
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 grid"
                    style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
                >
                    {delays.map((d, i) => (
                        <span
                            key={i}
                            style={{
                                background: color,
                                opacity: inView ? 0 : 1,
                                transition: `opacity 0.01s steps(1) ${delay + d}s`,
                                // a hair of overlap hides sub-pixel seams
                                margin: "-0.5px",
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

// 5×7 pixel digits for <PixelNumber>
const DIGITS: Record<string, string[]> = {
    "0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
    "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
    "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
    "3": ["####.", "....#", "....#", ".###.", "....#", "....#", "####."],
    "4": ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
    "5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
    "6": [".###.", "#....", "#....", "####.", "#...#", "#...#", ".###."],
    "7": ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."],
    "8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
    "9": [".###.", "#...#", "#...#", ".####", "....#", "....#", ".###."],
};

/** Renders a number as chunky pixel digits. Screen readers get the plain number. */
export function PixelNumber({ value, size = 96, className }: { value: string; size?: number; className?: string }) {
    const chars = value.split("");
    const w = chars.length * 6 - 1;
    return (
        <span className={cn("inline-block", className)}>
            <span className="sr-only">{value}</span>
            <svg aria-hidden viewBox={`0 0 ${w} 7`} height={size} width={(size * w) / 7} shapeRendering="crispEdges" fill="currentColor">
                {chars.flatMap((ch, ci) =>
                    (DIGITS[ch] ?? []).flatMap((row, y) =>
                        row.split("").map((c, x) => (c === "#" ? <rect key={`${ci}-${x}-${y}`} x={ci * 6 + x} y={y} width={1} height={1} /> : null))
                    )
                )}
            </svg>
        </span>
    );
}

/** Blinking terminal-style cursor block. */
export function Caret({ className }: { className?: string }) {
    return <span aria-hidden className={cn("ml-1 inline-block h-[0.8em] w-[0.45em] translate-y-[0.05em] animate-blink bg-current", className)} />;
}
