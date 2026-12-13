"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { activeMembers, alumni, PLEDGE_CLASSES, type Member, type PledgeClass } from "@/data/members";
import { directors, executiveBoard, titleByName, withProfiles } from "@/data/leadership";
import { cn } from "@/lib/utils";
import MemberCard from "./MemberCard";

const GROUPS = [
    { id: "executive", label: "Executive Board", people: withProfiles(executiveBoard), size: "lg" as const },
    { id: "directors", label: "Directors", people: withProfiles(directors), size: "lg" as const },
    { id: "active", label: "Active Members", people: activeMembers, size: "md" as const },
    { id: "alumni", label: "Alumni", people: alumni, size: "md" as const },
];
type GroupId = (typeof GROUPS)[number]["id"];

const normalize = (s: string) =>
    s
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase();

export default function Directory() {
    const [view, setView] = useState<GroupId | "all">("all");
    const [query, setQuery] = useState("");
    const [pledgeClass, setPledgeClass] = useState<PledgeClass | null>(null);

    const groups = useMemo(() => {
        const q = normalize(query.trim());
        return GROUPS.filter((g) => view === "all" || g.id === view).map((g) => ({
            ...g,
            people: (g.people as (Member & { title?: string })[]).filter(
                (m) =>
                    (!pledgeClass || m.pledgeClass === pledgeClass) &&
                    (!q || normalize(m.name).includes(q) || normalize(m.title ?? titleByName[m.name] ?? "").includes(q))
            ),
        }));
    }, [view, query, pledgeClass]);

    const total = groups.reduce((n, g) => n + g.people.length, 0);
    const filtering = query.trim() !== "" || pledgeClass !== null;

    return (
        <div className="bg-ktp-paper">
            {/* Controls */}
            <div className="z-30 border-b border-ktp-line bg-ktp-paper/90 backdrop-blur-md lg:sticky lg:top-0">
                <div className="container flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
                    <div role="group" aria-label="Show" className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1">
                        {[{ id: "all" as const, label: "Everyone" }, ...GROUPS].map((g) => (
                            <button
                                key={g.id}
                                type="button"
                                aria-pressed={view === g.id}
                                onClick={() => setView(g.id)}
                                className={cn(
                                    "shrink-0 whitespace-nowrap px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors",
                                    view === g.id ? "bg-ktp-ink text-white" : "text-ktp-ink hover:bg-ktp-sky/50"
                                )}
                            >
                                {g.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <label className="relative flex items-center">
                            <span className="sr-only">Search members by name or title</span>
                            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-ktp-muted" aria-hidden />
                            <input
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search name or title"
                                className="h-11 w-full border border-ktp-line bg-white pl-9 pr-3 text-sm text-ktp-ink placeholder:text-ktp-muted focus:border-ktp-navy sm:w-64"
                            />
                        </label>
                        <label className="flex items-center gap-2">
                            <span className="sr-only">Filter by pledge class</span>
                            <select
                                value={pledgeClass ?? ""}
                                onChange={(e) => setPledgeClass((e.target.value || null) as PledgeClass | null)}
                                className="h-11 w-full border border-ktp-line bg-white px-3 text-sm font-bold text-ktp-ink focus:border-ktp-navy sm:w-44"
                            >
                                <option value="">All classes</option>
                                {PLEDGE_CLASSES.map((c) => (
                                    <option key={c} value={c}>
                                        {c} class
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>
                </div>
            </div>

            <div className="container py-16 md:py-24">
                <p className="sr-only" aria-live="polite">
                    {total} {total === 1 ? "person" : "people"} shown
                </p>
                {filtering && (
                    <div className="mb-12 flex flex-wrap items-center gap-3 text-sm text-ktp-muted">
                        <span>
                            {total} result{total === 1 ? "" : "s"}
                        </span>
                        <button
                            type="button"
                            onClick={() => {
                                setQuery("");
                                setPledgeClass(null);
                            }}
                            className="inline-flex items-center gap-1 font-bold text-ktp-navy underline underline-offset-4"
                        >
                            <X className="h-3.5 w-3.5" aria-hidden /> Clear filters
                        </button>
                    </div>
                )}

                {total === 0 && (
                    <p className="py-24 text-center text-xl text-ktp-muted">
                        No one matches that search. <span className="font-mono">¯\_(ツ)_/¯</span>
                    </p>
                )}

                <div className="space-y-24 md:space-y-32">
                    {groups
                        .filter((g) => g.people.length > 0)
                        .map((g) => (
                            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-40">
                                <div className="mb-10 flex items-end justify-between gap-6 border-b-2 border-ktp-ink pb-4">
                                    <h2 id={`${g.id}-title`} className="display-md text-ktp-ink">
                                        {g.label}
                                    </h2>
                                </div>
                                <ul
                                    className={cn(
                                        "grid gap-x-4 gap-y-10 md:gap-x-6",
                                        g.size === "lg"
                                            ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                                            : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
                                    )}
                                >
                                    {g.people.map((m, i) => (
                                        <li key={m.name}>
                                            <MemberCard
                                                member={m}
                                                index={i}
                                                size={g.size}
                                                // Titles only under Executive Board and Directors; everyone else shows just their name.
                                                title={(m as { title?: string }).title}
                                            />
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                </div>
            </div>
        </div>
    );
}
