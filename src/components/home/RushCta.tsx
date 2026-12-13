import Link from "next/link";
import { Parallax, Reveal, SplitText } from "@/components/motion";
import { Caret, PixelBubble, PixelIcon } from "@/components/pixel";
import { rush } from "@/data/rush";

export default function RushCta() {
    return (
        <section aria-labelledby="cta-title" className="relative overflow-hidden bg-ktp-navy py-section text-white">
            <div className="pixel-grid absolute inset-0 [--grid-color:rgb(255_255_255/0.06)]" aria-hidden />

            {/* Giant outlined word drifting behind */}
            <Parallax speed={0.25} className="pointer-events-none absolute inset-x-0 top-[12%] select-none">
                <p
                    aria-hidden
                    className="whitespace-nowrap text-center font-black uppercase leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.18)]"
                    style={{ fontSize: "clamp(10rem, 38vw, 38rem)" }}
                >
                    Rush
                </p>
            </Parallax>

            <div className="container relative">
                <Reveal>
                    <PixelBubble className="mb-12 -rotate-2 font-mono text-sm md:text-base">
                        <span className="font-bold">&gt; hello_world</span>
                        <Caret />
                    </PixelBubble>
                </Reveal>

                <SplitText as="h2" id="cta-title" text="Build with us." className="display-xl max-w-[10ch]" />

                <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
                    <Reveal delay={0.2}>
                        <p className="max-w-md text-xl leading-relaxed text-white/85">{rush.intro}</p>
                    </Reveal>
                    <Reveal delay={0.3} className="flex flex-wrap gap-4">
                        <Link
                            href="/rush"
                            className="group inline-flex items-center gap-4 bg-white px-8 py-5 text-sm font-black uppercase tracking-[0.16em] text-ktp-ink transition-colors hover:bg-ktp-sky"
                        >
                            {rush.upcoming ? `Rush ${rush.upcoming.semester}` : "How rush works"}
                            <PixelIcon name="arrow" size={12} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                        <a
                            href={rush.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 border border-white/40 px-8 py-5 text-sm font-bold uppercase tracking-[0.16em] transition-colors hover:border-white"
                        >
                            Follow on Instagram <span aria-hidden>↗</span>
                            <span className="sr-only">(opens in a new tab)</span>
                        </a>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
