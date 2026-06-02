"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dices, Layers, Building2, Trophy, Gift, User } from "lucide-react";

const items = [
  { icon: Dices,     label: "Bingo",   href: "/bingo" },
  { icon: Layers,    label: "Slots",   href: "/slots" },
  { icon: Building2, label: "Casino",  href: "/casino" },
  { icon: Trophy,    label: "Jackpots",href: "/jackpots" },
  { icon: Gift,      label: "Offers",  href: "/promotions" },
  { icon: User,      label: "Account", href: "/login" },
];

export default function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="mobile-nav">
      {items.map(({ icon: Icon, label, href }) => (
        <Link key={href} href={href}
          className={`mobile-nav-item ${pathname === href ? "active" : ""}`}>
          <Icon size={20} style={{ color: pathname===href ? "var(--pink-light)" : "var(--text-3)" }}/>
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
