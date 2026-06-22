import { InputArea } from "@cloudflare/kumo";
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
 *     "widget": "copydeck:list",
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

  return (
    <div className="space-y-4">
      {!minimal && label ? (
        <span className="block text-sm font-medium">{label}</span>
      ) : null}
      {items.length === 0 ? (
        <p className="text-sm text-kumo-subtle">Geen teksten.</p>
      ) : (
        items.map((item, i) => (
          <InputArea
            key={i}
            id={`${id}-${i}`}
            label={String(item?.[titleKey] ?? `Item ${i + 1}`)}
            rows={rows}
            value={typeof item?.[valueKey] === "string" ? (item[valueKey] as string) : ""}
            onChange={(e) => setValue(i, e.target.value)}
          />
        ))
      )}
    </div>
  );
}
