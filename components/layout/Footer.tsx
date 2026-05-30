import Link from "next/link";
import { Instagram, Linkedin, Facebook, Twitter } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { CONTACT, SERVICES } from "@/lib/constants";

const SOCIAL = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-dark">
      <div className="max-content section-padding !pb-12 !pt-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo className="mb-4" />
            <p className="mb-6 font-body text-sm leading-relaxed text-text-dim">
              Saksham Consultancy Services — your trusted partner for management,
              financial, IT, and business solutions across India.
            </p>
            <div className="flex gap-3">
              {SOCIAL.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center border border-border text-text-dim transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-4 font-body text-[11px] font-semibold uppercase tracking-[3px] text-gold">Pages</h4>
            <ul className="space-y-2">
              {[{ href: "/", label: "Home" }, { href: "/about", label: "About Us" }, { href: "/services", label: "Services" }, { href: "/contact", label: "Contact Us" }, { href: "/login", label: "Sign In" }].map((item) => (
                <li key={item.href}><Link href={item.href} className="font-body text-sm text-text-dim transition-colors hover:text-gold">{item.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-body text-[11px] font-semibold uppercase tracking-[3px] text-gold">Services</h4>
            <ul className="space-y-2">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.id}><Link href="/services" className="font-body text-sm text-text-dim transition-colors hover:text-gold">{s.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-body text-[11px] font-semibold uppercase tracking-[3px] text-gold">Contact</h4>
            <ul className="space-y-3 font-body text-sm text-text-dim">
              <li>📞 {CONTACT.phone}</li>
              <li>✉️ {CONTACT.email}</li>
              <li>📍 Lucknow, India</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="font-body text-xs text-text-dim">© {new Date().getFullYear()} Saksham Consultancy Services. All rights reserved.</p>
          <p className="font-body text-xs text-text-dim">Made with ♦ in India</p>
        </div>
      </div>
    </footer>
  );
}
