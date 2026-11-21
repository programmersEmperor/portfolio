import type { JSX } from "react";
import type { Capability } from "@/content/types";

/*
 * Small decorative illustrations for the capability cells. They're drawn with plain markup (no images,
 * no JS) and hidden from assistive tech — the cell's heading and copy carry the meaning.
 */

const Bar = ({ className }: { className: string }) => <span className={`block h-2 rounded-full bg-border-strong ${className}`} />;

const FrontendVisual = () => (
  <div className="grid grid-cols-[3.5rem_1fr] overflow-hidden rounded-lg border border-border-strong bg-surface">
    <div className="space-y-2.5 border-r border-border p-3">
      <Bar className="w-full" />
      <Bar className="w-3/4 bg-accent" />
      <Bar className="w-5/6" />
      <Bar className="w-2/3" />
    </div>
    <div className="space-y-3 p-3">
      <div className="flex items-center justify-between">
        <Bar className="w-1/3" />
        <span className="block h-5 w-12 rounded-md bg-accent" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((item) => (
          <div key={item} className="space-y-2 rounded-md border border-border p-2.5">
            <Bar className="w-2/3" />
            <span className="block h-5 w-full rounded-sm bg-surface-muted" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ApiVisual = () => (
  <div className="space-y-2 rounded-lg border border-border-strong bg-surface p-4 font-mono text-xs">
    <p>
      <span className="text-accent">POST</span> <span className="text-muted">/v1/goals</span>
    </p>
    <p className="text-subtle">{`{ "title": "Ship Q3 roadmap" }`}</p>
    <p className="border-t border-border pt-2 text-accent">201 Created</p>
    <p>
      <span className="text-accent">GET</span> <span className="text-muted">/v1/goals?page=1</span>
    </p>
    <p className="text-accent">200 OK</p>
  </div>
);

const nodes = ["Edge", "Gateway", "Function", "Database"] as const;

const CloudVisual = () => (
  <div className="flex items-center gap-2 rounded-lg border border-border-strong bg-surface p-4">
    {nodes.map((node, index) => (
      <div key={node} className="flex flex-1 items-center gap-2">
        <span className="flex-1 truncate rounded-md border border-border-strong bg-surface-muted px-1.5 py-2 text-center font-mono text-[0.625rem] text-muted">
          {node}
        </span>
        {index < nodes.length - 1 ? <span aria-hidden="true" className="h-px w-2 shrink-0 bg-accent" /> : null}
      </div>
    ))}
  </div>
);

const AiVisual = () => (
  <div className="space-y-2.5 rounded-lg border border-border-strong bg-surface p-4 font-mono text-xs">
    <p className="text-subtle">
      <span className="text-accent">›</span> agent.run(&quot;align goals with strategy&quot;)
    </p>
    <p className="pl-3 text-muted">retrieving competency clusters…</p>
    <p className="pl-3 text-muted">scoring 12 goals against 4 objectives</p>
    <p className="pl-3 text-accent">✓ 12/12 aligned · summary drafted</p>
  </div>
);

export const visuals: Record<Capability["icon"], () => JSX.Element> = {
  layout: FrontendVisual,
  server: ApiVisual,
  cloud: CloudVisual,
  sparkles: AiVisual,
};
