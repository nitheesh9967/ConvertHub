interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  alignment = 'center',
}: SectionHeadingProps) {
  const alignClass = alignment === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClass} mb-16`}>
      {/* Gold accent line */}
      <div className="mb-6 h-px w-10 bg-[#C8A96B]" />

      {/* Small uppercase label */}
      {label && (
        <span className="mb-4 font-[family-name:var(--font-space)] text-[11px] uppercase tracking-[0.25em] text-[#C8A96B]">
          {label}
        </span>
      )}

      {/* Title */}
      <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-normal leading-tight text-[#F6F2EB] sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p className="mt-5 max-w-xl font-[family-name:var(--font-inter)] text-[15px] font-light leading-relaxed text-[#8A8580]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
