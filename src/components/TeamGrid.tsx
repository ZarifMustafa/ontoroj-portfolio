"use client";

import { useState } from "react";
import Image from "next/image";
import type { Discipline, TeamMember } from "@/data/team";
import { disciplineText, disciplineTint } from "@/lib/discipline";

type Filter = Discipline | "All";

export default function TeamGrid({
  members,
  disciplines,
}: {
  members: TeamMember[];
  disciplines: Discipline[];
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...disciplines];

  return (
    <>
      <div
        role="group"
        aria-label="Filter team by discipline"
        className="-mx-6 mb-8 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:px-0"
      >
        {filters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-signal bg-signal text-white dark:text-paper"
                  : "border-line text-muted hover:border-ink/40 hover:text-ink"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
        {members.map((m, i) => {
          const dimmed = filter !== "All" && m.discipline !== filter;
          // 3 cards on the first row, 2 wider cards on the second: no orphan.
          const span = i < 3 ? "lg:col-span-2" : "lg:col-span-3";
          return (
            <li
              key={m.name}
              className={`${span} ${i === members.length - 1 && members.length % 2 === 1 ? "sm:col-span-2" : ""} transition-opacity duration-300 ${dimmed ? "opacity-35 grayscale" : "opacity-100"}`}
            >
              <MemberCard member={m} />
            </li>
          );
        })}
      </ul>
    </>
  );
}

function MemberCard({ member: m }: { member: TeamMember }) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-signal/50 hover:shadow-[0_18px_40px_-24px_rgb(2_28_80/0.35)]">
      <div className="flex items-start gap-4">
        {m.photo ? (
          <Image
            src={m.photo}
            alt={`Portrait of ${m.name}`}
            width={56}
            height={56}
            className="h-14 w-14 rounded-full object-cover grayscale transition duration-300 group-hover:grayscale-0"
          />
        ) : (
          <div
            aria-hidden
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-display text-lg font-semibold ${disciplineTint[m.discipline]}`}
          >
            {m.initials}
          </div>
        )}
        <div className="min-w-0">
          <h3 className="font-display text-lg leading-snug font-semibold text-ink">
            {m.name}
          </h3>
          <p className="mt-0.5 text-sm text-muted">
            {m.role}
          </p>
        </div>
        <span className={`ml-auto shrink-0 rounded-full border border-line px-2.5 py-0.5 text-xs font-medium ${disciplineText[m.discipline]}`}>
          {m.discipline}
        </span>
      </div>

      <p className="mt-5 leading-7 text-ink/85">
        {m.focus}
      </p>

      {m.skills.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {m.skills.map((s) => (
            <li
              key={s}
              className="rounded-full border border-line px-2.5 py-1 text-xs text-muted"
            >
              {s}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex items-end justify-between gap-4 pt-6">
        {m.previously.length > 0 ? (
          <p className="text-sm leading-5 text-muted">
            Previously at {m.previously.join(" and ")}
          </p>
        ) : (
          <span />
        )}
        <SocialLinks member={m} />
      </div>
    </article>
  );
}

function SocialLinks({ member: m }: { member: TeamMember }) {
  const links = [
    {
      href: m.links?.github,
      label: `${m.name} on GitHub`,
      path: "M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z",
    },
    {
      href: m.links?.linkedin,
      label: `${m.name} on LinkedIn`,
      path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
    },
  ].filter((l) => l.href);

  if (links.length === 0) return null;

  return (
    <div className="flex shrink-0 gap-2">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={l.label}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-signal hover:text-signal"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
            <path d={l.path} />
          </svg>
        </a>
      ))}
    </div>
  );
}
