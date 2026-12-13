import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import AboutSection from "@/components/home/AboutSection";
import Pillars from "@/components/home/Pillars";
import RushCta from "@/components/home/RushCta";
import { chapter } from "@/data/site";

export const metadata: Metadata = {
    title: "About",
    description: `About ${chapter.name}, ${chapter.chapterName} — the professional technology fraternity at the ${chapter.school}.`,
};

export default function AboutPage() {
    return (
        <>
            <PageIntro title="Tech, together.">
                {chapter.name} is a {chapter.tagline.toLowerCase()}. {chapter.summary}
            </PageIntro>
            <AboutSection showLink={false} />
            <Pillars />
            <RushCta />
        </>
    );
}
