import type { ReactNode } from "react";

export interface PageIntroProps {
  eyebrow: string;
  title: string;
  children: ReactNode;
}

/** The heading block at the top of a docs page. */
export function PageIntro({ eyebrow, title, children }: PageIntroProps) {
  return (
    <header className="mb-8">
      <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-wuko-text-muted">
        {eyebrow}
      </div>
      <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-wuko-heading">
        {title}
      </h1>
      <p className="text-[15px] leading-relaxed text-wuko-text">{children}</p>
    </header>
  );
}

/** Body paragraph in the docs type scale. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-[14px] leading-relaxed text-wuko-text">
      {children}
    </p>
  );
}

/** Bulleted list in the docs type scale. */
export function ProseList({ children }: { children: ReactNode }) {
  return (
    <ul className="mb-4 mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-wuko-text">
      {children}
    </ul>
  );
}
