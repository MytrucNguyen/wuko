import type { ReactNode } from "react";

export interface GuideTableProps {
  /** Short name for the table, read by screen readers. */
  caption: string;
  head: string[];
  rows: ReactNode[][];
}

/** A plain reference table for guide pages. The first column is the row header. */
export function GuideTable({ caption, head, rows }: GuideTableProps) {
  return (
    <div
      tabIndex={0}
      role="group"
      aria-label={`${caption} table`}
      className="mb-6 overflow-x-auto rounded-lg border border-wuko-border bg-wuko-card/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wuko-accent"
    >
      <table className="w-full text-left align-top text-[13.5px]">
        <caption className="sr-only">{caption}</caption>
        <thead className="border-b border-wuko-border/70 bg-wuko-card/60">
          <tr>
            {head.map((cell) => (
              <th
                key={cell}
                scope="col"
                className="px-3.5 py-2 text-[11px] font-medium uppercase tracking-wider text-wuko-text-muted"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b border-wuko-border/50 last:border-b-0"
            >
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th
                    key={cellIndex}
                    scope="row"
                    className="whitespace-nowrap px-3.5 py-2.5 align-top font-medium text-wuko-heading"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={cellIndex}
                    className="px-3.5 py-2.5 align-top leading-relaxed text-wuko-text"
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
