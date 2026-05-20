# shadcn Base UI Select — label vs. value bug

Minimal reproduction of a [shadcn/ui](https://github.com/shadcn-ui/ui) bug: when the **Base UI** primitive base is used (instead of Radix), the `Select` trigger renders the selected item's raw `value` instead of its label/children.

![Bug reproduction screenshot: trigger shows "apple" instead of "Apple"](./docs/bug.png)

After selecting `<SelectItem value="apple">Apple</SelectItem>`, the trigger displays `apple`. With the Radix base (or the user's own expectation coming from the Radix variant), it would display `Apple`.

## Run it

```bash
pnpm install
pnpm dev
# open http://localhost:3000, click the select, pick "Apple"
```

You'll see `apple` in the trigger.

## The buggy code

[`src/app/page.tsx`](./src/app/page.tsx) is the entire repro. It uses the components exactly the way the Radix variant works (no `items` array, no render function on `SelectValue`):

```tsx
<Select value={value} onValueChange={setValue}>
  <SelectTrigger>
    <SelectValue placeholder="Select a fruit" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
    <SelectItem value="blueberry">Blueberry</SelectItem>
  </SelectContent>
</Select>
```

## Why it happens

Base UI's `Select.Value` does not auto-render the selected item's `Select.ItemText` children. It renders a label only when either:

1. `<Select.Root items={[...]}>` is given a typed items array, **or**
2. `<Select.Value>{(value) => labelFor(value)}</Select.Value>` is passed a render function.

The shadcn Base UI wrapper at [`apps/v4/registry/bases/base/ui/select.tsx`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/bases/base/ui/select.tsx) forwards props to `SelectPrimitive.Value` without doing either, so the raw value leaks through. The official examples in [`select-example.tsx`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/bases/base/examples/select-example.tsx) all work because they pass `items={items}` to `Select` — but that's not surfaced in any Radix-to-Base-UI migration note.

## Environment

- `next` 16.x
- `react` 19.x
- `@base-ui/react` 1.4.x
- shadcn registry: `https://ui.shadcn.com/r/styles/base-nova/select.json`

## Regenerate the screenshot

```bash
pnpm dev               # in one shell
node scripts/capture-bug.mjs <port>  # in another
```
