import Image from "next/image";
import Link from "next/link";
import { MaskReveal, Parallax, Reveal, SplitText } from "@/components/motion";
import { PixelIcon } from "@/components/pixel";
import { about, deiCommitment, photo } from "@/data/site";

const classPhoto = photo("/images/GroupShots/EpsilonClassHero.JPEG");
const riverwalk = photo("/images/Brotherhood/Brotherhood4.JPEG");

export default function AboutSection({ showLink = true }: { showLink?: boolean }) {
    return (
        <>
            <section aria-labelledby="about-title" className="relative overflow-hidden bg-ktp-paper py-section">
                <div className="container grid gap-16 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-7">
                        <h2 id="about-title" className="sr-only">
                            {about.heading}
                        </h2>
                        <SplitText
                            as="p"
                            text={about.mission[0]}
                            stagger={0.03}
                            className="display-md max-w-[18ch] text-balance text-ktp-ink"
                        />
                        <div className="mt-12 grid gap-8 sm:grid-cols-2">
                            {about.mission.slice(1).map((s, i) => (
                                <Reveal key={i} delay={0.1 * i}>
                                    <p className="border-t border-ktp-line pt-5 text-lg leading-relaxed text-ktp-muted">{s}</p>
                                </Reveal>
                            ))}
                        </div>
                        {showLink && (
                            <Reveal delay={0.2}>
                                <Link
                                    href="/about"
                                    className="group mt-12 inline-flex items-center gap-3 text-sm font-black uppercase tracking-[0.16em] text-ktp-navy"
                                >
                                    More about the chapter
                                    <PixelIcon name="arrow" size={11} className="transition-transform group-hover:translate-x-1" />
                                </Link>
                            </Reveal>
                        )}
                    </div>

                    {/* Layered photography */}
                    <div className="relative min-h-[420px] lg:col-span-5 lg:min-h-[640px]">
                        <Parallax speed={0.08} className="absolute right-0 top-0 h-[78%] w-[86%]">
                            <MaskReveal className="relative h-full w-full">
                                <Image
                                    src={classPhoto.src}
                                    alt={classPhoto.alt}
                                    fill
                                    sizes="(min-width:1024px) 36vw, 86vw"
                                    className="object-cover object-[50%_80%]"
                                />
                            </MaskReveal>
                        </Parallax>
                        <Parallax speed={-0.18} className="absolute bottom-0 left-0 aspect-[4/3] w-[55%] border-[6px] border-ktp-paper">
                            <MaskReveal direction="right" delay={0.2} className="relative h-full w-full">
                                <Image src={riverwalk.src} alt={riverwalk.alt} fill sizes="(min-width:1024px) 22vw, 55vw" className="object-cover" />
                            </MaskReveal>
                        </Parallax>
                        <span aria-hidden className="absolute -left-3 top-10 h-6 w-6 bg-ktp-cyan" />
                    </div>
                </div>
            </section>

            {/*
              DEI commitment, kept in full. The heading sits above the text at
              every width. The old side-by-side layout let the large heading
              run into the paragraphs on tablet-sized screens.
            */}
            <section aria-labelledby="dei-title" className="relative bg-ktp-navy py-section text-white">
                <div className="pixel-grid absolute inset-0 [--grid-color:rgb(255_255_255/0.05)]" aria-hidden />
                <div className="container relative">
                    <SplitText as="h2" id="dei-title" text={deiCommitment.heading} className="display-lg max-w-[14ch] text-balance" />
                    <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-12 lg:gap-20">
                        {deiCommitment.paragraphs.map((p, i) => (
                            <Reveal key={i} delay={i * 0.12}>
                                <p className="text-lg leading-relaxed text-white/85">{p}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
