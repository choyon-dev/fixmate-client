import React from "react";
import { KitRow, KitSection } from "./KitSection";

const swatches = [
  ["canvas", "Canvas"],
  ["surface", "Surface"],
  ["sunken", "Sunken"],
  ["line", "Line"],
  ["line-strong", "Line strong"],
  ["ink", "Ink"],
  ["muted", "Muted"],
  ["brand", "Brand"],
  ["brand-soft", "Brand soft"],
  ["red", "Red"],
  ["red-soft", "Red soft"],
  ["yellow", "Yellow"],
  ["yellow-soft", "Yellow soft"],
  ["deep", "Deep"],
  ["focus", "Focus"],
  ["status-requested", "Requested"],
  ["status-accepted", "Accepted"],
  ["status-progress", "In progress"],
  ["status-done", "Done"],
  ["status-rejected", "Rejected"],
  ["status-neutral", "Neutral"],
];

const typeScale = [
  ["Display", "font-head text-display font-extrabold", "Broken device? Fixed."],
  ["Heading 1", "font-head text-h1 font-extrabold", "Your bookings"],
  ["Heading 2", "font-head text-h2 font-bold", "Latest services"],
  ["Heading 3", "font-head text-h3 font-bold", "iPhone screen replacement"],
  ["Body", "text-body", "See the price before anyone visits, and pay only once the repair is done."],
  ["Small", "text-small text-muted", "Mirpur & Dhanmondi, Dhaka"],
  ["Caption", "text-caption text-muted", "Updated 2 hours ago"],
  ["Bangla", "font-head text-h3 font-bold", "ঢাকার যাচাই করা টেকনিশিয়ান"],
  ["Numbers", "font-head text-h2 font-extrabold tabular-nums", "$1,250 · FM-2481"],
];

export function FoundationSections() {
  return (
    <>
      <KitSection id="colour" title="Colour">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {swatches.map(([token, name]) => (
            <div key={token} className="flex flex-col gap-1.5">
              <span className="h-14 rounded-control border border-line" style={{ background: `var(--${token})` }} />
              <span className="text-small font-semibold text-ink">{name}</span>
              <code className="text-caption text-muted">{token}</code>
            </div>
          ))}
        </div>
      </KitSection>

      <KitSection id="type" title="Type">
        <div className="flex flex-col">
          {typeScale.map(([name, classes, sample]) => (
            <div key={name} className="flex flex-col gap-1 border-b border-line py-3 sm:flex-row sm:items-baseline sm:gap-6">
              <code className="w-28 shrink-0 text-caption text-muted">{name}</code>
              <span className={classes} lang={name === "Bangla" ? "bn" : undefined}>
                {sample}
              </span>
            </div>
          ))}
        </div>
      </KitSection>

      <KitSection id="shape" title="Shape and depth">
        <KitRow label="Radius: control, card, tile, sheet, pill">
          <span className="grid size-20 place-items-center rounded-control border-2 border-line bg-surface text-caption text-muted">12</span>
          <span className="grid size-20 place-items-center rounded-card border-2 border-line bg-surface text-caption text-muted">18</span>
          <span className="grid size-20 place-items-center rounded-tile border-2 border-line bg-surface text-caption text-muted">22</span>
          <span className="grid size-20 place-items-center rounded-sheet border-2 border-line bg-surface text-caption text-muted">28</span>
          <span className="grid h-12 w-28 place-items-center rounded-full border-2 border-line bg-surface text-caption text-muted">pill</span>
        </KitRow>
        <KitRow label="Lift shadow, used only on hover lift, menus, dialogs and toasts">
          <span className="grid h-20 w-40 place-items-center rounded-card bg-surface text-small text-muted shadow-lift">lift</span>
        </KitRow>
      </KitSection>
    </>
  );
}
