interface SectionTagProps {
  children: React.ReactNode;
}

export function SectionTag({ children }: SectionTagProps) {
  return (
    <span className="mb-4 inline-block font-body text-[10px] font-medium uppercase tracking-[3px] text-gold">
      {children}
    </span>
  );
}
