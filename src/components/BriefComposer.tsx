"use client";

import { useId, useState } from "react";
import { services } from "@/components/Services";
import { site } from "@/lib/site";

/** Chip label and the phrase it contributes, keyed by the service title so the two lists stay in step. */
const buildingCopy: Record<string, { label: string; phrase: string }> = {
  "Product & SaaS builds": { label: "SaaS product", phrase: "a SaaS product" },
  "AI/ML systems": { label: "AI/ML feature", phrase: "an AI/ML feature" },
  "Web & mobile engineering": { label: "Web or mobile app", phrase: "a web or mobile app" },
  "Quality assurance": { label: "QA & testing", phrase: "something that needs QA and testing" },
};

const buildingOptions = services.map((s) => ({
  value: s.title,
  ...(buildingCopy[s.title] ?? { label: s.title, phrase: s.title.toLowerCase() }),
}));

const stageOptions = [
  { value: "idea", label: "Just an idea", phrase: "Right now it's just an idea." },
  { value: "prototype", label: "Prototype", phrase: "Right now it's a working prototype." },
  { value: "live", label: "Live, needs work", phrase: "It's already live and needs work." },
];

function buildMessage(building: string, stage: string, notes: string) {
  const b = buildingOptions.find((o) => o.value === building);
  const s = stageOptions.find((o) => o.value === stage);
  const lines = [
    b ? `Hi Ontoroj, we're working on ${b.phrase}.` : "Hi Ontoroj, we have a product in mind.",
  ];
  if (s) lines[0] += ` ${s.phrase}`;
  if (notes.trim()) lines.push(notes.trim());
  lines.push("Could we set up a call?");
  return lines.join("\n\n");
}

type Option = { value: string; label: string };

function ChipGroup({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="font-semibold text-ink">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.value} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span className="inline-block rounded-full border border-line px-4 py-2 text-sm font-medium text-ink transition-colors peer-checked:border-signal peer-checked:bg-signal peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal hover:border-signal dark:peer-checked:text-paper">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function BriefComposer() {
  const [building, setBuilding] = useState("");
  const [stage, setStage] = useState("");
  const [notes, setNotes] = useState("");
  const id = useId();

  const message = buildMessage(building, stage, notes);
  const whatsappHref = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
  const emailHref = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(message)}`;

  return (
    <div className="rounded-2xl bg-surface p-6 text-ink shadow-[0_30px_70px_-30px_rgb(0_0_0/0.55)] sm:p-8">
      <div className="space-y-7">
        <ChipGroup
          legend="What are you building?"
          name={`${id}-building`}
          options={buildingOptions}
          value={building}
          onChange={setBuilding}
        />
        <ChipGroup
          legend="Where is it now?"
          name={`${id}-stage`}
          options={stageOptions}
          value={stage}
          onChange={setStage}
        />
        <div>
          <label htmlFor={`${id}-notes`} className="font-semibold text-ink">
            Anything else we should know?
          </label>
          <textarea
            id={`${id}-notes`}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            maxLength={600}
            placeholder="Deadline, stack, what's stuck…"
            className="mt-3 block w-full resize-y rounded-xl border border-line bg-paper px-4 py-3 text-sm leading-6 text-ink placeholder:text-muted/70 focus:border-signal focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 border-t border-line pt-6">
        <p id={`${id}-preview-label`} className="text-sm text-muted">
          Your message
        </p>
        <p
          aria-labelledby={`${id}-preview-label`}
          className="mt-2 rounded-xl bg-paper px-4 py-3.5 font-mono text-sm leading-[1.7] whitespace-pre-line text-ink"
        >
          {message}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-signal px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-signal-strong dark:text-paper"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-current">
              <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.9.99 6.68 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44m8.04-17.48A11.29 11.29 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.34 11.34 0 0 0 5.36 1.37h.01c6.26 0 11.37-5.1 11.37-11.37 0-3.03-1.18-5.89-3.33-8.03" />
            </svg>
            Send on WhatsApp
          </a>
          <a
            href={emailHref}
            className="text-sm font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:decoration-signal"
          >
            Send by email
          </a>
        </div>
      </div>
    </div>
  );
}
