import * as React from "react";

import type { FieldWidgetProps } from "../types";

type Item = Record<string, unknown>;

/**
 * Copy list widget. Renders an array of objects as one labeled text box per
 * item: the title comes from `titleKey`, the editable value from `valueKey`.
 * Every other key on the item (such as a lookup key the templates rely on) is
 * left untouched, because each edit spreads the original item.
 *
 * Field usage:
 *   {
 *     "slug": "teksten",
 *     "type": "json",
 *     "widget": "blocks:list",
 *     "options": { "titleKey": "label", "valueKey": "waarde", "rows": 2 }
 *   }
 */
export function CopyList({ value, onChange, label, id, options, minimal }: FieldWidgetProps) {
  const titleKey = (options?.titleKey as string) || "label";
  const valueKey = (options?.valueKey as string) || "value";
  const rows = (options?.rows as number) || 2;

  const items: Item[] = Array.isArray(value) ? (value as Item[]) : [];

  const setValue = (index: number, next: string) => {
    onChange(items.map((item, i) => (i === index ? { ...item, [valueKey]: next } : item)));
  };

  // Plain elements only (no @cloudflare/kumo): keeps the plugin's dep surface to
  // React, which the emdash dev server already pre-bundles. Pulling in kumo here
  // made Vite re-optimize mid-session and 500 the next content save.
  return (
    <div className="space-y-4">
      {!minimal && label ? <span className="block text-sm font-medium">{label}</span> : null}
      {items.length === 0 ? (
        <p className="text-sm opacity-70">Geen teksten.</p>
      ) : (
        items.map((item, i) => (
          <label key={i} className="block space-y-1.5">
            <span className="block text-sm font-medium">
              {String(item?.[titleKey] ?? `Item ${i + 1}`)}
            </span>
            <textarea
              id={`${id}-${i}`}
              rows={rows}
              className="w-full rounded-md border px-3 py-2 text-sm leading-relaxed"
              style={{ borderColor: "var(--kumo-color-border, #3a3a44)", background: "transparent", color: "inherit" }}
              value={typeof item?.[valueKey] === "string" ? (item[valueKey] as string) : ""}
              onChange={(e) => setValue(i, e.target.value)}
            />
          </label>
        ))
      )}
    </div>
  );
}
