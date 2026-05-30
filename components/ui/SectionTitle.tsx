interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionTitle({ children, className = "" }: SectionTitleProps) {
  return (
    <h2
      className={`font-display text-4xl font-light leading-tight text-text md:text-5xl ${className}`}
    >
      {children}
    </h2>
  );
}
