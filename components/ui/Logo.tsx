import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  showText?: boolean;
  className?: string;
}

const USE_IMAGE_LOGO = false;

export function Logo({ showText = true, className = "" }: LogoProps) {
  return (
    <Link href="/" className={`flex items-center gap-3 ${className}`}>
      {USE_IMAGE_LOGO ? (
        <Image
          src="/logo-placeholder.png"
          alt="Saksham Consultancy Services"
          width={40}
          height={40}
          className="h-10 w-10 object-contain"
        />
      ) : (
        <div className="flex h-10 w-10 items-center justify-center border border-gold font-display text-xl font-semibold text-gold">
          S
        </div>
      )}
      {showText && (
        <div className="hidden flex-col sm:flex">
          <span className="font-display text-lg font-semibold leading-tight text-text">
            Saksham
          </span>
          <span className="font-body text-[9px] uppercase tracking-[2px] text-text-dim">
            Consultancy Services
          </span>
        </div>
      )}
    </Link>
  );
}
