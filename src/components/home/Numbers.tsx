import { CountUp, Reveal } from "@/components/motion";
import { stats } from "@/data/stats";
import { disciplines } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Numbers() {
    return (
        <section aria-labelledby="numbers-title" className="relative overflow-hidden bg-white py-section">
            <div className="container">
                <h2 id="numbers-title" className="display-lg max-w-[14ch] text-ktp-ink">
                    Sigma, by the numbers.
                </h2>

                <ol className="mt-16 border-t border-ktp-line md:mt-20">
                    {stats.map((s, i) => (
                        <Reveal as="li" key={s.label} delay={i * 0.05} className="border-b border-ktp-line">
                            <div className={cn("grid items-end gap-4 py-8 md:grid-cols-12 md:py-10", i % 2 === 1 && "md:text-right")}>
                                <p
                                    className={cn(
                                        "font-black leading-[0.8] tracking-[-0.05em] text-ktp-navy md:col-span-7",
                                        i % 2 === 1 && "md:order-2 md:col-start-6"
                                    )}
                                    style={{ fontSize: "clamp(5rem, 16vw, 14rem)" }}
                                >
                                    <CountUp value={s.value} />
                                    {s.suffix}
                                </p>
                                <div className={cn("md:col-span-4 md:pb-4", i % 2 === 1 && "md:order-1")}>
                                    <p className="text-2xl font-black tracking-tight text-ktp-ink">{s.label}</p>
                                    <p className="mt-2 text-ktp-muted">{s.detail}</p>
                                </div>
                            </div>
                            {s.label === "Academic disciplines" && (
                                <p className="pb-8 text-sm leading-relaxed text-ktp-muted md:pb-10 md:text-right">
                                    {disciplines.join(" · ")} · and more
                                </p>
                            )}
                        </Reveal>
                    ))}
                </ol>
            </div>
        </section>
    );
}
