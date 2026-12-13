"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Globe, Linkedin } from "lucide-react";
import type { Member } from "@/data/members";
import { PixelIcon } from "@/components/pixel";
import { cn } from "@/lib/utils";

// 8-step easing: the image wipes in in chunky "pixel" increments.
const steps8 = (t: number) => Math.ceil(t * 8) / 8;

/**
 * Headshot in full color with the name underneath (plus a title for
 * leadership). LinkedIn / website icons sit over the photo:
 *  - mouse: they appear on hover
 *  - keyboard: they appear when one of them is focused
 *  - touchscreens (no hover): they're always visible
 * Only links that exist are shown.
 */
export default function MemberCard({
    member,
    title,
    size = "md",
    index = 0,
}: {
    member: Member;
    title?: string;
    size?: "md" | "lg";
    index?: number;
}) {
    const reduce = useReducedMotion();
    const [broken, setBroken] = useState(false);
    const showImage = member.image && !broken;
    const hasLinks = Boolean(member.linkedin || member.website);

    return (
        <motion.article
            className="group"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            transition={{ duration: 0.4, delay: (index % 6) * 0.04 }}
        >
            <div className="relative aspect-[4/5] overflow-hidden bg-ktp-line">
                <motion.div
                    className="absolute inset-0"
                    initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
                    whileInView={{ clipPath: "inset(0% 0 0 0)" }}
                    viewport={{ once: true, margin: "0px 0px -5% 0px" }}
                    transition={{ duration: 0.7, ease: steps8, delay: (index % 6) * 0.05 }}
                >
                    {showImage ? (
                        <Image
                            src={member.image!}
                            alt={`Headshot of ${member.name}`}
                            fill
                            sizes={size === "lg" ? "(min-width:1280px) 20vw, (min-width:768px) 30vw, 50vw" : "(min-width:1280px) 15vw, (min-width:768px) 22vw, 45vw"}
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                            onError={() => setBroken(true)}
                        />
                    ) : (
                        <Placeholder name={member.name} />
                    )}
                </motion.div>

                {hasLinks && (
                    <div
                        className={cn(
                            "absolute inset-x-0 bottom-0 flex justify-end gap-1.5 bg-gradient-to-t from-ktp-ink/70 to-transparent p-2 pt-10",
                            "opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100",
                            "[@media(hover:none)]:bg-none [@media(hover:none)]:opacity-100"
                        )}
                    >
                        {member.linkedin && (
                            <IconLink href={member.linkedin} label={`${member.name} on LinkedIn`}>
                                <Linkedin className="h-4 w-4" aria-hidden />
                            </IconLink>
                        )}
                        {member.website && (
                            <IconLink href={member.website} label={`${member.name}'s personal website`}>
                                <Globe className="h-4 w-4" aria-hidden />
                            </IconLink>
                        )}
                    </div>
                )}
            </div>

            <h3 className={cn("mt-3 font-black leading-tight tracking-tight text-ktp-ink", size === "lg" ? "text-lg md:text-xl" : "text-sm md:text-base")}>
                {member.name}
            </h3>
            {title && <p className={cn("mt-1 leading-snug text-ktp-navy", size === "lg" ? "text-sm" : "text-xs")}>{title}</p>}
        </motion.article>
    );
}

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (opens in a new tab)`}
            title={label}
            className="flex h-10 w-10 items-center justify-center bg-white text-ktp-navy shadow-sm transition-colors hover:bg-ktp-navy hover:text-white focus-visible:bg-ktp-navy focus-visible:text-white"
        >
            {children}
        </a>
    );
}

function Placeholder({ name }: { name: string }) {
    const initials = name
        .split(" ")
        .filter((w) => /^[A-Za-zÀ-ÿ]/.test(w))
        .map((w) => w[0])
        .slice(0, 2)
        .join("");
    return (
        <div className="pixel-grid flex h-full w-full flex-col items-center justify-center gap-3 bg-ktp-ink text-ktp-sky" role="img" aria-label={`No headshot yet for ${name}`}>
            <PixelIcon name="people" size={36} />
            <span className="text-3xl font-black tracking-tight text-white/90">{initials}</span>
        </div>
    );
}
