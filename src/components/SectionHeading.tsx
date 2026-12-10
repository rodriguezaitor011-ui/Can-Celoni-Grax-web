import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  number: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
};

export function SectionHeading({ id, number, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading" data-reveal>
      <div className="section-heading__meta">
        <span className="section-number">{number}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="section-heading__content">
        <h2 id={id}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
