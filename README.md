# emdash-plugin-copydeck

A field widget for [EmDash CMS](https://emdashcms.com) that lets editors change key/value copy as clean, labeled text fields, without ever seeing or being able to break the technical lookup keys the templates rely on.

## The problem

EmDash repeater sub-fields are all rendered and editable. If you store editable site copy as `{ label, value, key }` rows (so a template can look text up by `key`), the editor sees three boxes per text: the readable label, the actual text, and the raw `key`. Exposing the key is clutter and a footgun, since renaming it silently breaks the lookup.

## What this does

`copydeck:list` renders a JSON field that holds an array of objects as **one labeled text box per item**:

- the **title** comes from a configurable key (default `label`)
- the **editable value** comes from a configurable key (default `value`)
- every other key on the item (the lookup `key`, etc.) is **left untouched**, because each edit spreads the original item

Editors get a clean list of named fields. The keys stay in the data, invisible and safe.

## Install

```bash
npm install emdash-plugin-copydeck
```

```js
// astro.config.mjs
import { copydeckPlugin } from "emdash-plugin-copydeck";

emdash({
  // ...
  plugins: [copydeckPlugin()],
});
```

## Use

Set a `json` field to the widget and point it at your title/value keys:

```js
{
  slug: "teksten",
  type: "json",
  widget: "copydeck:list",
  options: { titleKey: "label", valueKey: "waarde", rows: 2 }
}
```

Stored value (unchanged by the widget except for the edited value):

```json
[
  { "label": "Team › Title", "waarde": "Your fixed contacts", "sleutel": "about.team.title" }
]
```

## Options

| Option     | Default   | Description                                  |
| ---------- | --------- | -------------------------------------------- |
| `titleKey` | `label`   | Item key used as each field's label          |
| `valueKey` | `value`   | Item key the editor edits                    |
| `rows`     | `2`       | Textarea rows                                |

## Related

This plugin demonstrates the use case behind the upstream proposal to support hidden repeater sub-fields natively in EmDash. See the discussion and PR linked from the repository.

## License

MIT
