import type { Metadata } from "next";
import Image from "next/image";
import { rush } from "@/data/rush";
import { contactEmail, photo } from "@/data/site";
import { MaskReveal, Reveal, SplitText } from "@/components/motion";
import { Caret, PixelDissolve, PixelIcon } from "@/components/pixel";
import RushTimeline, { RushProcess, RushStatusNote } from "@/components/rush/RushTimeline";

export const metadata: Metadata = {
    title: "Rush",
    description: "How to rush Kappa Theta Pi at the University of Miami: eligibility, the recruitment process, and where to find dates.",
};

const tabling = photo("/images/ProfessionalPics/Professional2.JPEG");
const flag = photo("/images/ProfessionalPics/FlagPhoto.JPG");

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function RushPage() {
    const next = rush.upcoming;

    return (
        <div className="pixel-cursor">
            {/* Intro */}
            <section aria-labelledby="rush-title" className="relative overflow-hidden bg-ktp-ink pb-20 pt-36 text-white md:pb-28 md:pt-44">
                <div className="pixel-grid absolute inset-0 [--grid-color:rgb(var(--ktp-sky)/0.12)]" aria-hidden />
                <div className="container relative grid gap-14 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <h1 id="rush-title">
                            <SplitText as="span" immediate text="Rush" className="display-xl block" />
                            <SplitText
                                as="span"
                                immediate
                                delay={0.15}
                                text={next ? `${next.semester}.` : "KTP."}
                                className="display-xl block text-ktp-sky"
                            />
                        </h1>
                    </div>

                    {/* Y2K window */}
                    <Reveal delay={0.4} className="self-end lg:col-span-5">
                        <div className="border-2 border-white bg-ktp-ink shadow-[10px_10px_0_0_rgb(var(--ktp-blue))]">
                            <div className="flex items-center justify-between border-b-2 border-white bg-ktp-navy px-3 py-2">
                                <span className="font-mono text-xs font-bold tracking-wider">rush.exe</span>
                                <span className="flex gap-1.5" aria-hidden>
                                    <span className="h-3 w-3 border-2 border-white" />
                                    <span className="h-3 w-3 border-2 border-white" />
                                    <span className="h-3 w-3 bg-white" />
                                </span>
                            </div>
                            <div className="space-y-5 p-6">
                                <p className="text-xl leading-relaxed">{rush.intro}</p>
                                {!next && (
                                    <p role="status" className="border-l-4 border-ktp-cyan pl-4 text-white/85">
                                        {rush.closedNote}
                                    </p>
                                )}
                                <div className="flex flex-wrap gap-3 pt-2">
                                    {next?.applicationUrl && (
                                        <a
                                            href={next.applicationUrl}
                                            {...external}
                                            className="inline-flex items-center gap-3 bg-white px-6 py-3 text-sm font-black uppercase tracking-[0.14em] text-ktp-ink hover:bg-ktp-sky"
                                        >
                                            Apply now <PixelIcon name="arrow" size={11} />
                                            <span className="sr-only">(opens in a new tab)</span>
                                        </a>
                                    )}
                                    <a
                                        href={rush.instagram}
                                        {...external}
                                        className={
                                            next?.applicationUrl
                                                ? "inline-flex items-center gap-2 border border-white/40 px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] hover:border-white"
                                                : "inline-flex items-center gap-3 bg-white px-6 py-3 text-sm font-black uppercase tracking-[0.14em] text-ktp-ink hover:bg-ktp-sky"
                                        }
                                    >
                                        {rush.instagramHandle} <span aria-hidden>↗</span>
                                        <span className="sr-only">on Instagram (opens in a new tab)</span>
                                    </a>
                                    <a href="#process" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-bold uppercase tracking-[0.14em] hover:text-ktp-sky">
                                        How it works <span aria-hidden>↓</span>
                                    </a>
                                </div>
                                <p className="font-mono text-xs text-white/50">
                                    C:\KTP\SIGMA&gt; ready
                                    <Caret />
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Photo band */}
            <section aria-label="Rush photos" className="bg-ktp-ink">
                <div className="grid grid-cols-5">
                    <PixelDissolve className="col-span-3 aspect-[4/3] md:aspect-[16/9]" cols={18} rows={10} color="rgb(var(--ktp-ink))">
                        <Image src={flag.src} alt={flag.alt} fill sizes="60vw" className="object-cover object-[50%_70%]" />
                    </PixelDissolve>
                    <MaskReveal className="relative col-span-2 h-full">
                        <Image src={tabling.src} alt={tabling.alt} fill sizes="40vw" className="object-cover object-[50%_35%]" />
                    </MaskReveal>
                </div>
            </section>

            {/* Eligibility */}
            <section aria-labelledby="eligibility-title" className="bg-white py-section">
                <div className="container grid gap-12 md:grid-cols-12">
                    <div className="md:col-span-5">
                        <SplitText as="h2" id="eligibility-title" text="Who can rush" className="display-lg text-ktp-ink" />
                        <Reveal delay={0.15}>
                            <p className="mt-8 max-w-md text-lg leading-relaxed text-ktp-muted">
                                Any UM student with an interest in technology. You don’t need to be a computer science major;
                                our brothers study everything from data science to music.
                            </p>
                        </Reveal>
                    </div>
                    <ol className="border-t-2 border-ktp-ink md:col-span-7">
                        {rush.eligibility.map((e, i) => (
                            <Reveal as="li" key={e} delay={i * 0.05} className="flex items-baseline gap-5 border-b border-ktp-line py-5">
                                <span className="font-mono text-sm font-bold text-ktp-navy" aria-hidden>
                                    [{i + 1}]
                                </span>
                                <span className="text-lg font-bold text-ktp-ink md:text-xl">{e}</span>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Dated schedule (only once the next cycle is announced) */}
            {next && next.events.length > 0 && (
                <section id="schedule" aria-labelledby="schedule-title" className="scroll-mt-20 bg-ktp-paper py-section">
                    <div className="container">
                        <SplitText as="h2" id="schedule-title" text={`${next.semester} schedule`} className="display-lg mb-16 text-ktp-ink" />
                        <div className="mb-16">
                            <RushStatusNote events={next.events} semester={next.semester} />
                        </div>
                        <RushTimeline events={next.events} />
                    </div>
                </section>
            )}

            {/* How rush works */}
            <section id="process" aria-labelledby="process-title" className="scroll-mt-20 bg-ktp-paper py-section">
                <div className="container">
                    <div className="mb-20 grid gap-8 md:grid-cols-12">
                        <SplitText as="h2" id="process-title" text="How rush works" className="display-lg text-ktp-ink md:col-span-7" />
                        <Reveal className="self-end md:col-span-5">
                            <p className="text-lg leading-relaxed text-ktp-muted">
                                Rush starts with open events anyone can come to. Closed rush is by invitation, and it ends with Bid Day.
                            </p>
                        </Reveal>
                    </div>

                    <RushProcess steps={rush.process} />

                    <Reveal className="mt-20 md:ml-[25%] md:pl-14">
                        <p className="max-w-2xl text-lg leading-relaxed text-ktp-ink">
                            {rush.attireNote}
                            {contactEmail && (
                                <>
                                    {" "}Questions? Email{" "}
                                    <a href={`mailto:${contactEmail}`} className="font-bold text-ktp-navy underline underline-offset-4">
                                        {contactEmail}
                                    </a>
                                    .
                                </>
                            )}
                        </p>
                    </Reveal>
                </div>
            </section>

            {rush.faqs.length > 0 && (
                <section aria-labelledby="faq-title" className="bg-white py-section">
                    <div className="container grid gap-12 md:grid-cols-12">
                        <h2 id="faq-title" className="display-md text-ktp-ink md:col-span-4">
                            Questions
                        </h2>
                        <div className="divide-y divide-ktp-line border-y border-ktp-line md:col-span-8">
                            {rush.faqs.map((f) => (
                                <details key={f.question} className="group py-6">
                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-bold text-ktp-ink [&::-webkit-details-marker]:hidden">
                                        {f.question}
                                        <span aria-hidden className="text-2xl transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </summary>
                                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ktp-muted">{f.answer}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
