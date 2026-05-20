"use client";

import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Home() {
  const [value, setValue] = React.useState<string | undefined>();

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-start gap-6 p-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          shadcn Base UI Select — label vs. value bug
        </h1>
        <p className="text-sm text-muted-foreground">
          Open the select and pick a fruit. The trigger should show the item
          label (e.g. <code className="rounded bg-muted px-1">Apple</code>) but
          actually shows the raw <code className="rounded bg-muted px-1">value</code>{" "}
          (e.g. <code className="rounded bg-muted px-1">apple</code>).
        </p>
      </header>

      <Select value={value} onValueChange={setValue}>
        <SelectTrigger data-testid="trigger" className="w-[220px]">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
        </SelectContent>
      </Select>

      <section
        data-testid="state"
        className="rounded-md border bg-muted/40 px-3 py-2 text-sm"
      >
        Current state value:{" "}
        <code className="rounded bg-background px-1">
          {value ?? "<undefined>"}
        </code>
      </section>

      <p className="text-xs text-muted-foreground">
        Using Base UI ({"@base-ui/react"}) as the shadcn primitive base. Same
        component code with the Radix base would show the label.
      </p>
    </main>
  );
}
