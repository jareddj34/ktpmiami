import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import Directory from "@/components/members/Directory";
import { activeMembers, alumni, PLEDGE_CLASSES } from "@/data/members";
import { CountUp } from "@/components/motion";

export const metadata: Metadata = {
    title: "Members",
    description: "Meet the executive board, directors, active members and alumni of KTP's Sigma Chapter at the University of Miami.",
};

export default function MembersPage() {
    const figures = [
        { n: activeMembers.length, label: "Active" },
        { n: alumni.length, label: "Alumni" },
        { n: PLEDGE_CLASSES.length, label: "Classes" },
    ];

    return (
        <>
            <PageIntro
                title="Our members."
                aside={
                    <dl className="grid grid-cols-3 border-t border-white/15">
                        {figures.map((f) => (
                            <div key={f.label} className="border-r border-white/15 pt-5 last:border-r-0 [&:not(:first-child)]:pl-5">
                                <dt className="eyebrow text-white/60">{f.label}</dt>
                                <dd className="mt-2 text-5xl font-black tracking-tight md:text-6xl">
                                    <CountUp value={f.n} />
                                </dd>
                            </div>
                        ))}
                    </dl>
                }
            >
                Builders, designers, researchers and friends — the people who make up Kappa Theta Pi at the University of Miami.
            </PageIntro>

            <Directory />
        </>
    );
}
