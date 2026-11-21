import React from "react";
import { cn } from "@/lib/utils";

function joinProblems(problems: string[]) {
  if (problems.length <= 1) return problems;
  return problems.map((word, index) => {
    if (index === problems.length - 1) return `${word}?`;
    if (index === problems.length - 2) return `${word} or`;
    return `${word},`;
  });
}

function stripPunctuation(word: string) {
  const match = word.match(/^(.*?)([,?]|\sor)?$/);
  return { core: match?.[1] ?? word, tail: match?.[2] ?? "" };
}

export function StrikeHeading({
  problems,
  resolution,
  id,
  className,
}: {
  problems: string[];
  resolution: string;
  id?: string;
  className?: string;
}) {
  const words = joinProblems(problems);

  return (
    <h1 id={id} className={cn("flex flex-col gap-2 font-head font-extrabold", className)}>
      <span className="text-[clamp(1.5rem,1rem+1.6vw,2.375rem)] font-bold leading-tight text-muted lg:whitespace-nowrap">
        {words.map((word, index) => {
          const { core, tail } = stripPunctuation(word);
          return (
            <React.Fragment key={word}>
              {index > 0 && " "}
              <span
                className="relative inline-block after:absolute after:inset-x-[-0.06em] after:top-[52%] after:h-[0.1em] after:origin-left after:animate-strike after:rounded-full after:bg-red after:[animation-delay:var(--strike-delay)] after:[animation-fill-mode:both]"
                style={{ "--strike-delay": `${350 + index * 260}ms` } as React.CSSProperties}
              >
                {core}
              </span>
              {tail}
            </React.Fragment>
          );
        })}
      </span>
      <span className="text-[clamp(2.75rem,1.6rem+3.6vw,4.75rem)] leading-[0.98] text-ink">{resolution}</span>
    </h1>
  );
}
