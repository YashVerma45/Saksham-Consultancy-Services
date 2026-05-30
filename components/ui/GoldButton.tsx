import Link from "next/link";

interface GoldButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  fullWidth?: boolean;
}

export function GoldButton({
  children,
  href,
  onClick,
  type = "button",
  className = "",
  fullWidth = false,
}: GoldButtonProps) {
  const classes = `inline-block border border-gold bg-gold px-8 py-3 font-body text-[11px] font-medium uppercase tracking-[3px] text-black transition-colors hover:bg-gold-light hover:border-gold-light ${fullWidth ? "w-full text-center" : ""} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
