/**
 * LEADERSHIP
 * ---------------------------------------------------------------------------
 * Titles for the Executive Board and Directors. Each `name` must match a name
 * in src/data/members.ts exactly — the photo and links come from there.
 * When a new board takes over, just rewrite these two lists.
 * Order here is the order shown on the site.
 */
import { findMember, type Member } from "./members";

export interface LeadershipRole {
    name: string;
    title: string;
}

export const executiveBoard: LeadershipRole[] = [
    { name: "Thomas Sydnor", title: "Co-President" },
    { name: "Olaedo Umeh", title: "Co-President" },
    { name: "Cedric Fine", title: "VP of Recruitment" },
    { name: "Paloma Alonso", title: "VP of External Affairs" },
    { name: "Caitlin Raymond", title: "VP of Internal Affairs" },
    { name: "Isabella Song", title: "VP of Finance" },
    { name: "Joseph Buckard", title: "VP of Professional Development" },
    { name: "Orel Stein", title: "VP of Technical Development" },
    { name: "Maggie Pan", title: "VP of Marketing" },
    { name: "Ciara Escalante", title: "VP of Social Engagement" },
];

export const directors: LeadershipRole[] = [
    { name: "Keyan Dunmore", title: "Co-Director of New Member Education" },
    { name: "Odin Andrews", title: "Co-Director of New Member Education" },
    { name: "Nasir Grant", title: "Director of Membership" },
    { name: "Ella Hartsell", title: "Director of Technical Operations" },
    { name: "Elijah Corpuz", title: "Director of Digital Strategy and Merchandising" },
    { name: "Ivy Enyenihi", title: "Director of Women's Empowerment" },
    { name: "Israela Kriebel", title: "Director of Philanthropy" },
];

export type LeaderWithProfile = Member & { title: string };

/** Joins a role list with member profiles. Throws at build time on a typo. */
export function withProfiles(roles: LeadershipRole[]): LeaderWithProfile[] {
    return roles.map((role) => {
        const member = findMember(role.name);
        if (!member) {
            throw new Error(
                `leadership.ts: "${role.name}" is not in members.ts — check the spelling.`
            );
        }
        return { ...member, title: role.title };
    });
}

/** All titles keyed by member name, for showing titles in the full directory. */
export const titleByName: Record<string, string> = Object.fromEntries(
    [...executiveBoard, ...directors].map((r) => [r.name, r.title])
);
