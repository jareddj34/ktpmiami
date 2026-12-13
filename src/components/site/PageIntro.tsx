import type { ReactNode } from "react";
import { SplitText, Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

/** Dark editorial header used at the top of inner pages (sits under the transparent nav). */
export default function PageIntro({
    eyebrow,
    title,
    children,
    aside,
    className,
}: {
    eyebrow?: string;
    title: string;
    children?: ReactNode;
    aside?: ReactNode;
    className?: string;
}) {
    return (
        <section className={cn("relative overflow-hidden bg-ktp-ink pb-16 pt-36 text-white md:pb-24 md:pt-48", className)}>
            <div className="pixel-grid absolute inset-0" aria-hidden />
            <div className="container relative">
                {eyebrow && (
                    <Reveal>
                        <p className="eyebrow mb-6 flex items-center gap-3 text-ktp-sky">
                            <span className="inline-block h-2 w-2 bg-ktp-cyan" aria-hidden />
                            {eyebrow}
                        </p>
                    </Reveal>
                )}
                <SplitText as="h1" text={title} immediate className="display-xl max-w-[14ch] text-balance" />
                <div className="mt-10 grid gap-10 md:grid-cols-12">
                    {children && (
                        <Reveal delay={0.3} className="text-lg leading-relaxed text-white/75 md:col-span-6 md:text-xl">
                            {children}
                        </Reveal>
                    )}
                    {aside && <div className="md:col-span-5 md:col-start-8">{aside}</div>}
                </div>
            </div>
        </section>
    );
}
