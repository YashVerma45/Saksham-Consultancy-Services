"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { NAV_LINKS } from "@/lib/constants";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 h-[72px] border-b border-border bg-[rgba(6,6,6,0.94)] backdrop-blur-[12px]">
      <div className="mx-auto flex h-full max-w-content items-center justify-between px-6 md:px-[60px]">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${pathname === link.href ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/login"
            className="inline-block border border-gold px-6 py-2 font-body text-[11px] font-medium uppercase tracking-[3px] text-gold transition-colors hover:bg-gold hover:text-black"
          >
            Sign In
          </Link>
        </div>

        <button
          type="button"
          className="text-gold lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-black lg:hidden">
          <nav className="flex flex-col gap-4 px-6 py-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`nav-link ${pathname === link.href ? "active" : ""}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-block border border-gold px-6 py-3 text-center font-body text-[11px] uppercase tracking-[3px] text-gold"
            >
              Sign In
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
