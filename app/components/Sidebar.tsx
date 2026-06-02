"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dices, Layers, Building2, Zap, Tv2, Trophy, Star, Users, HelpCircle, ShieldCheck } from "lucide-react";

const navItems = [
  { icon: Dices,      label: "Bingo",         href: "/bingo" },
  { icon: Layers,     label: "Slots",          href: "/slots" },
  { icon: Building2,  label: "Casino",         href: "/casino" },
  { icon: Zap,        label: "Instant Games",  href: "/casino" },
  { icon: Tv2,        label: "Live Casino",    href: "/casino" },
  { icon: Trophy,     label: "Jackpots",       href: "/jackpots" },
  { icon: Star,       label: "VIP Club",       href: "/vip" },
  { icon: Users,      label: "Winners",        href: "/winners" },
  { icon: HelpCircle, label: "Help",           href: "/" },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:flex flex-col w-52 flex-shrink-0"
      style={{ background:"var(--surface)", borderRight:"1px solid var(--border)", minHeight:"calc(100vh - 56px)", position:"sticky", top:56, alignSelf:"flex-start", height:"calc(100vh - 56px)", overflowY:"auto" }}>
      <div className="p-3 flex flex-col gap-2">
        <Link href="/register" className="btn btn-gold w-full" style={{width:"100%",justifyContent:"center"}}>JOIN NOW</Link>
        <Link href="/promotions" className="btn btn-pink w-full" style={{width:"100%",justifyContent:"center"}}>PROMOTIONS</Link>
      </div>
      <hr className="divider mx-3 mb-2"/>
      <nav className="flex-1 px-2 flex flex-col gap-0.5">
        {navItems.map(({icon:Icon,label,href}) => (
          <Link key={label} href={href}
            className="sidenav-item"
            style={pathname===href ? {background:"var(--pink-dim)",color:"var(--text)",borderLeft:"3px solid var(--pink)"} : {}}>
            <Icon size={16} style={{flexShrink:0}}/> {label}
          </Link>
        ))}
      </nav>
      <div className="p-3">
        <div className="p-3 rounded-xl text-center" style={{background:"var(--surface2)",border:"1px solid var(--border)"}}>
          <ShieldCheck size={20} className="mx-auto mb-1" style={{color:"var(--gold)"}}/>
          <div className="text-xs font-800" style={{color:"var(--text)"}}>SAFE & SECURE</div>
          <div className="text-xs mt-0.5" style={{color:"var(--text-3)"}}>Licensed & regulated 🇬🇧</div>
        </div>
      </div>
    </aside>
  );
}
