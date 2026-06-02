"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Bingo",      href: "/bingo" },
  { label: "Slots",      href: "/slots" },
  { label: "Casino",     href: "/casino" },
  { label: "Promotions", href: "/promotions" },
  { label: "Winners",    href: "/winners" },
  { label: "Jackpots",   href: "/jackpots" },
  { label: "VIP",        href: "/vip" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav style={{ background:"linear-gradient(90deg,#3d0d70,#6a1b9a,#3d0d70)", borderBottom:"2px solid rgba(255,255,255,0.1)", position:"sticky", top:0, zIndex:50 }}>
      <div className="container">
        <div className="flex items-center h-14 gap-1">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mr-3 flex-shrink-0">
            <div style={{ background:"var(--grad-gold)", borderRadius:"50%", width:38, height:38, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Fredoka One,cursive", fontSize:9, fontWeight:900, color:"#1a0533", lineHeight:1.1, textAlign:"center", flexShrink:0 }}>
              BET<br/>PRO
            </div>
            <span className="hidden sm:block" style={{ fontFamily:"Fredoka One,cursive", fontSize:17, color:"#fff" }}>BetProHQ</span>
          </Link>

          {/* Home — desktop */}
          <Link href="/" className="hidden md:flex items-center justify-center w-9 h-9 rounded-lg transition-colors"
            style={{ color: pathname==="/"?"#fff":"rgba(255,255,255,0.6)", background: pathname==="/"?"rgba(255,255,255,0.15)":"transparent" }}>
            <Home size={17}/>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-0.5 flex-1">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}
                className="px-3 py-2 rounded-lg text-sm font-800 transition-all uppercase tracking-wide"
                style={{ color: pathname===link.href?"#fff":"rgba(255,255,255,0.75)", background: pathname===link.href?"rgba(255,255,255,0.18)":"transparent", borderBottom: pathname===link.href?"2px solid var(--pink)":"2px solid transparent" }}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-2 ml-auto">
            <Link href="/login" className="btn btn-outline btn-sm">LOG IN</Link>
            <Link href="/register" className="btn btn-gold btn-sm">JOIN NOW</Link>
          </div>

          {/* Mobile: logo right side + hamburger */}
          <div className="flex md:hidden items-center gap-2 ml-auto">
            <Link href="/register" className="btn btn-gold btn-sm" style={{ fontSize:12, padding:"7px 12px" }}>Join</Link>
            <button onClick={() => setOpen(!open)} className="btn btn-outline" style={{ padding:"8px" }}>
              {open ? <X size={18}/> : <Menu size={18}/>}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {open && (
        <div className="md:hidden" style={{ background:"var(--surface)", borderTop:"1px solid var(--border)" }}>
          <div className="container py-3 flex flex-col gap-1">
            <Link href="/" className="px-4 py-3 rounded-xl text-sm font-800 uppercase flex items-center gap-2"
              style={{ color:"var(--text-2)" }} onClick={() => setOpen(false)}>
              <Home size={15}/> Home
            </Link>
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}
                className="px-4 py-3 rounded-xl text-sm font-800 uppercase transition-colors"
                style={{ color: pathname===link.href?"#fff":"var(--text-2)", background: pathname===link.href?"var(--pink-dim)":"transparent" }}
                onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <hr className="divider my-2"/>
            <div className="flex gap-2">
              <Link href="/login" className="btn btn-outline flex-1" style={{ justifyContent:"center" }} onClick={() => setOpen(false)}>Log In</Link>
              <Link href="/register" className="btn btn-gold flex-1" style={{ justifyContent:"center" }} onClick={() => setOpen(false)}>Join Now</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
