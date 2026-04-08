interface SectionHeaderProps {
  label: string;
  count: number;
  badgeColour: 'blue' | 'amber';
}

export default function SectionHeader({ label, count, badgeColour }: SectionHeaderProps) {
  const badgeStyle =
    badgeColour === 'blue'
      ? { background: 'var(--color-primary)', color: '#fff' }
      : { background: '#F59E0B', color: '#fff' };

  return (
    <div className="flex items-center gap-2 px-1 pb-2">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
        {label}
      </h2>
      <span
        className="inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-bold"
        style={badgeStyle}
      >
        {count}
      </span>
    </div>
  );
}
