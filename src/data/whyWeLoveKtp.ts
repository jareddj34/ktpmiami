/**
 * WHY WE LOVE KTP — homepage character select
 * ---------------------------------------------------------------------------
 * Responses come from each member's "Why I love KTP" slide in the Fall 2026
 * Open House presentation (Ella's was written for the site). Every member
 * has approved their wording for use on the site.
 *
 * Sprites: drop PNGs in public/images/sprites/testimonials/ using the
 * filenames below. A missing file shows a placeholder automatically.
 */
import { findMember } from "./members";

const SPRITES = "/images/sprites/testimonials";

export interface SpriteAsset {
    /** Path under public/. A single frame, or a horizontal strip of frames. */
    src: string;
    /** Pixel size of ONE frame on the source canvas (sets the aspect ratio). */
    width: number;
    height: number;
    /** Number of frames side by side in the PNG. 1 (default) = still image. */
    frames?: number;
    /** Playback speed for sprite sheets. */
    fps?: number;
}

export interface WhyWeLoveMember {
    id: string;
    /** Name shown on the site. */
    name: string;
    /** Name in members.ts, used to find the real headshot. */
    memberName: string;
    discipline: string;
    photo: string;
    sprite: SpriteAsset;
    testimonial: string;
    /** "draft" until the member approves the wording. */
    approval: "draft" | "approved";
}

/** Default sprite canvas (one frame). Change per member with `spriteSize`. */
const DEFAULT_SPRITE = { width: 16, height: 26 };

type Entry = Omit<WhyWeLoveMember, "photo" | "sprite"> & {
    spriteFile: string;
    spriteSize?: { width: number; height: number };
    frames?: number;
    fps?: number;
};

const ENTRIES: Entry[] = [
    {
        id: "olaedo_umeh",
        name: "Olaedo Umeh",
        memberName: "Olaedo Umeh",
        discipline: "Data Science & AI, Pre-Med",
        spriteFile: "olaedo_umeh.png",
        testimonial:
            "Everyone is passionate about their future, and there's so much support when it comes to navigating internship season. Beyond the professional opportunities, I've met some of my closest friends through KTP.",
        approval: "approved",
    },
    {
        id: "paloma_alonso",
        name: "Paloma Alonso",
        memberName: "Paloma Alonso",
        discipline: "Innovation, Technology & Design",
        spriteFile: "paloma_alonso.png",
        testimonial:
            "I've made amazing friends who truly feel like family. Through KTP, I've discovered new opportunities, built connections, and learned more about what I want to do with my career.",
        approval: "approved",
    },
    {
        id: "thomas_sydnor",
        name: "Thomas Sydnor",
        memberName: "Thomas Sydnor",
        discipline: "Computer Science, Data Science & AI",
        spriteFile: "thomas_sydnor.png",
        testimonial:
            "KTP introduced me to areas of technology I never knew about and gave me a close-knit community of people who push me to be my best self.",
        approval: "approved",
    },
    {
        id: "maggie_pan",
        name: "Maggie Pan",
        memberName: "Maggie Pan",
        discipline: "Architecture",
        spriteFile: "maggie_pan.png",
        testimonial:
            "I've met some of the most talented and driven people who motivate me to work toward my goals. KTP has given me incredible friendships and exposed me to new technical and professional opportunities.",
        approval: "approved",
    },
    {
        id: "orel_stein",
        name: "Orel Stein",
        memberName: "Orel Stein",
        discipline: "Computer Science",
        spriteFile: "orel_stein.png",
        testimonial:
            "I've made some of my closest friends through KTP. Having brothers in my classes and being surrounded by people who love technology motivates me to become more involved in the tech community.",
        approval: "approved",
    },
    {
        id: "billy",
        // REVIEW: "Billy" on the Open House slide is the VP of Finance studying
        // Civil Engineering, which matches Isabella Song in leadership.ts.
        name: "Billy",
        memberName: "Isabella Song",
        discipline: "Civil Engineering",
        spriteFile: "billy.png",
        testimonial:
            "KTP helped guide me professionally and personally as a freshman. It gives me a technological outlet alongside my engineering studies and a welcoming, supportive community.",
        approval: "approved",
    },
    {
        // Written by Ella for the site (not adapted from an Open House slide).
        id: "ella_hartsell",
        name: "Ella Hartsell",
        memberName: "Ella Hartsell",
        discipline: "Computer Science, Interactive Media",
        spriteFile: "ella_hartsell.png",
        testimonial:
            "I love KTP because I've met some of my best friends here. I'm surrounded by ambitious, creative, hardworking people, and that pushes me to be better and want more. It's a competitive environment, but in the best way possible, and I'm grateful to give back to that community.",
        approval: "approved",
    },
];

export const whyWeLoveKtp: WhyWeLoveMember[] = ENTRIES.map(({ spriteFile, spriteSize, frames, fps, ...e }) => {
    const photo = findMember(e.memberName)?.image;
    if (!photo) throw new Error(`whyWeLoveKtp: no headshot found for "${e.memberName}" in members.ts`);
    return {
        ...e,
        photo,
        sprite: { src: `${SPRITES}/${spriteFile}`, ...(spriteSize ?? DEFAULT_SPRITE), frames, fps },
    };
});
