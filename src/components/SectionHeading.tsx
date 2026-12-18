interface SectionHeadingProps {
  number?: string;
  prefix: string;
  italicWord: string;
  suffix?: string;
  subtitle?: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionHeading({
  number,
  prefix,
  italicWord,
  suffix = '',
  subtitle,
  as = 'h2',
  className = '',
}: SectionHeadingProps) {
  const Tag = as;
  const sizeClass =
    as === 'h1'
      ? 'text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.06] tracking-[-0.02em]'
      : as === 'h2'
        ? 'text-[clamp(1.875rem,3vw,2.75rem)] leading-[1.12] tracking-[-0.015em]'
        : 'text-[clamp(1.375rem,2vw,1.75rem)] leading-[1.2] tracking-[-0.01em]';

  return (
    <div className={className}>
      {number && (
        <p className="font-mono text-xs tabular-nums text-[#5A544B] dark:text-[#B3AB9C] mb-3 tracking-[0.06em]">
          {number}
        </p>
      )}
      <Tag className={`font-serif font-normal text-[#1B1917] dark:text-[#F3EFE6] ${sizeClass}`}>
        {prefix}
        <em className="italic font-normal text-[#1F4A3E] dark:text-[#7EB8A6]">{italicWord}</em>
        {suffix}
      </Tag>
      {subtitle && (
        <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#5A544B] dark:text-[#B3AB9C] max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
