import type { ReactNode } from 'react';

type CardSection = {
  heading: string;
  items: string[];
  compact?: boolean;
};

type PortfolioCardProps = {
  kind: 'experience' | 'project';
  date: string;
  role: string;
  title: string;
  description: string;
  sections: CardSection[];
  technologies?: string[];
  actions?: ReactNode;
  last?: boolean;
  dateStyle?: 'project';
};

export function PortfolioCard({
  kind,
  date,
  role,
  title,
  description,
  sections,
  technologies,
  actions,
  last = false,
  dateStyle,
}: PortfolioCardProps) {
  const cardClass = kind === 'experience' ? 'experience-card' : 'project-card';

  return (
    <article className={`${cardClass}${last ? ' project-card-last' : ''}`}>
      <div className="card-meta">
        <span className={dateStyle === 'project' ? 'project-date' : 'badge'}>
          {date}
        </span>
        <span className="card-role">{role}</span>
      </div>

      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>

      {sections.map((section) => (
        <div className="card-details" key={section.heading}>
          <strong className="details-heading">{section.heading}</strong>
          <ul className={`details-list${section.compact ? ' details-list-compact' : ''}`}>
            {section.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      ))}

      {technologies && (
        <div className="tech-list tech-list-spaced">
          {technologies.map((technology) => <code key={technology}>{technology}</code>)}
        </div>
      )}

      {actions}
    </article>
  );
}
