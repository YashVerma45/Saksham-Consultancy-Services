import Link from "next/link";

interface OutlineButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}

export function OutlineButton({
  children,
  href,
  onClick,
  type = "button",
  className = "",
}: OutlineButtonProps) {
  const classes = `inline-block border border-gold px-8 py-3 font-body text-[11px] font-medium uppercase tracking-[3px] text-gold transition-colors hover:bg-gold hover:text-black ${className}`;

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
