interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
  id?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  intro,
  id,
}: SectionHeaderProps) {
  return (
    <div className="grid grid-cols-1 gap-6 pb-10 md:grid-cols-12 md:gap-8 md:pb-14">
      <div className="flex items-start gap-3 md:col-span-3">
        <span className="font-mono-tech text-xs font-medium text-vermilion-ink">
          {index}
        </span>
        <span className="micro-label text-muted-text">{eyebrow}</span>
      </div>

      <div className="space-y-4 md:col-span-9">
        <h2 id={id} className="headline-section max-w-4xl text-ink">
          {title}
        </h2>
        {intro ? (
          <p className="max-w-2xl text-base leading-relaxed text-muted-text md:text-lg">
            {intro}
          </p>
        ) : null}
      </div>
    </div>
  );
}
