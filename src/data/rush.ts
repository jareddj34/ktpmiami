/**
 * RUSH / RECRUITMENT
 * ---------------------------------------------------------------------------
 * The Rush page reads everything from this file.
 *
 * Between cycles, `upcoming` is null. The page then explains how rush works
 * and points people to Instagram, without showing any dates.
 *
 * When the next cycle is announced, fill in `upcoming` (semester, events with
 * YYYY-MM-DD dates, and the application link). The dated schedule then
 * appears on the Rush page, and the homepage buttons name the semester.
 * Past events are labeled "Past" automatically.
 */

import type { PixelIconName } from "@/components/pixel";

export interface RushEvent {
    title: string;
    icon: PixelIconName;
    date: string | null; // "2026-09-02"
    time: string | null; // "8:00 PM"
    location: string | null;
    description: string;
    /** Registration / RSVP link if there is one. */
    link?: { label: string; href: string };
}

export interface RushStep {
    title: string;
    phase: "Open rush" | "Application" | "Closed rush" | "Welcome";
    icon: PixelIconName;
    description: string;
    dress?: string;
}

export interface RushCycle {
    semester: string;
    applicationUrl: string | null;
    events: RushEvent[];
}

export const rush = {
    intro: "Start your journey of becoming part of a brotherhood with people who have a passion for tech.",
    instagram: "https://www.instagram.com/ktp.umiami/",
    instagramHandle: "@ktp.umiami",

    /** The next rush cycle. null = not announced yet (dates are hidden). */
    upcoming: null as RushCycle | null,

    /** Shown when `upcoming` is null. */
    closedNote: "Fall 2026 recruitment has wrapped up. Dates for the next rush will be posted on Instagram.",

    /**
     * From the Fall 2026 Open House presentation.
     * REVIEW: confirm these still apply before the next rush cycle.
     */
    eligibility: [
        "At least three semesters left on campus, including your pledge semester",
        "A GPA of 3.0 or higher",
        "A completed application, including the introductory video",
        "Attendance at every closed rush event",
        "Not already a member of another professional fraternity",
    ],

    /**
     * How rush works, in order. From the Fall 2026 Open House presentation.
     * REVIEW: confirm the steps and dress codes for the next cycle.
     */
    process: [
        {
            title: "Open House",
            phase: "Open rush",
            icon: "house",
            description:
                "We explain what KTP is and what being a brother looks like. Then you can talk with brothers and ask anything about rush, the chapter or tech.",
        },
        {
            title: "Mixer",
            phase: "Open rush",
            icon: "mixer",
            description: "A relaxed event to meet the brothers, and for them to meet you.",
            dress: "Casual",
        },
        {
            title: "Application",
            phase: "Application",
            icon: "paper",
            description:
                "A few questions about you, what you’re involved in on campus and why you’re interested in KTP. Be yourself.",
        },
        {
            title: "Introductory video",
            phase: "Application",
            icon: "video",
            description:
                "A required video of up to one minute. Cover your name, year and major (or likely major), what you’re into, and why tech. Don’t just sit at your desk and talk to the camera. Be creative and make it memorable.",
        },
        {
            title: "Meet & Greet",
            phase: "Closed rush",
            icon: "people",
            description: "Invite only. A speed-friending event in small groups, so brothers can get to know you better.",
            // REVIEW: the slide says both "Business Casual" and "Casual".
            dress: "Business casual",
        },
        {
            title: "AHOT",
            phase: "Closed rush",
            icon: "chip",
            description: "Our secret rush event, built around problem solving. Attendance is mandatory. Don’t stress, it’s fun.",
            dress: "Business professional",
        },
        {
            title: "Interviews",
            phase: "Closed rush",
            icon: "briefcase",
            description: "One-on-one interviews with members of the executive board, with behavioral and technical questions.",
            dress: "Business professional",
        },
        {
            title: "Bid Day",
            phase: "Welcome",
            icon: "flag",
            description: "New members find out they’re in, and pledging begins.",
        },
    ] satisfies RushStep[] as RushStep[],

    /** From the Open House slides. Toppel is UM's career center. */
    attireNote: "Need business attire? You can rent business casual and professional clothes from Toppel.",

    /**
     * Fall 2026, kept for reference only. It is NOT shown on the site.
     * REVIEW: these conflict with the Open House slides. The slides say the
     * mixer was at Shalala Lakeview Terrace and applications closed at 10:00 PM.
     */
    lastCycle: {
        semester: "Fall 2026",
        applicationUrl: null,
        events: [
            { title: "Open House", icon: "house", date: "2026-09-02", time: "8:00 PM", location: "Whitten Learning Center, Room 130", description: "" },
            { title: "Mixer", icon: "mixer", date: "2026-09-03", time: "8:00 PM", location: "Shalala Student Center, Room 395A", description: "" },
            { title: "Applications Due", icon: "paper", date: "2026-09-07", time: "11:59 PM", location: null, description: "" },
            { title: "Meet & Greet", icon: "people", date: "2026-09-08", time: null, location: null, description: "" },
            { title: "AHOT", icon: "chip", date: "2026-09-09", time: null, location: null, description: "" },
            { title: "Interviews", icon: "briefcase", date: "2026-09-11", time: null, location: null, description: "" },
            { title: "Bid Day", icon: "flag", date: "2026-09-12", time: null, location: null, description: "" },
        ],
    } satisfies RushCycle as RushCycle,

    /** REVIEW: add { question, answer } items to show an FAQ section. */
    faqs: [] as { question: string; answer: string }[],
};
