/**
 * KTP IN NUMBERS
 * Member counts are calculated from members.ts so they stay current.
 * Don't add a number here unless it can be sourced.
 */
import { activeMembers, alumni, PLEDGE_CLASSES } from "./members";
import { disciplines } from "./site";

export interface Stat {
    value: number;
    suffix?: string;
    label: string;
    detail: string;
}

export const stats: Stat[] = [
    {
        value: activeMembers.length,
        label: "Active members",
        detail: "Students across UM’s schools and colleges.",
    },
    {
        // Source: Fall 2026 Open House presentation (21 listed, "& more").
        value: disciplines.length,
        suffix: "+",
        label: "Academic disciplines",
        detail: "Not just computer science. You don’t need to be a CS major to join.",
    },
    {
        value: PLEDGE_CLASSES.length,
        label: "Pledge classes",
        detail: `From our ${PLEDGE_CLASSES[0].toLowerCase()} class to ${PLEDGE_CLASSES[PLEDGE_CLASSES.length - 1]}.`,
    },
    {
        // REVIEW: only as accurate as the alumni list in members.ts.
        value: alumni.length,
        label: "Alumni",
        detail: "Sigma brothers who have graduated.",
    },
];
