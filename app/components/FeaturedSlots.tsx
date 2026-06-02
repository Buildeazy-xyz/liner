"use client";
import Link from "next/link";
const slots=[
  {name:"Rainbow Riches",emoji:"🌈",bg:"linear-gradient(145deg,#1b5e20,#388e3c)"},
  {name:"Fluffy Favourites",emoji:"🐾",bg:"linear-gradient(145deg,#880e4f,#e91e8c)"},
  {name:"Starburst",emoji:"⭐",bg:"linear-gradient(145deg,#311b92,#7c4dff)"},
  {name:"Big Bass Bonanza",emoji:"🐟",bg:"linear-gradient(145deg,#006064,#00bcd4)"},
  {name:"Noory Books Free",emoji:"📚",bg:"linear-gradient(145deg,#e65100,#ff9800)"},
  {name:"Fishin' Frenzy",emoji:"🎣",bg:"linear-gradient(145deg,#01579b,#29b6f6)"},
];
export default function FeaturedSlots(){
  return(
    <div>
      <div className="section-header">
        <span className="section-title">🎰 FEATURED SLOTS</span>
        <Link href="/slots" className="btn btn-surface btn-sm">VIEW ALL</Link>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        {slots.map((s,i)=>(
          <Link key={i} href="/slots" className="slot-card group" style={{background:s.bg,display:"block",position:"relative",aspectRatio:"3/4",borderRadius:"var(--radius-lg)",overflow:"hidden",border:"2px solid transparent",transition:"all 0.2s"}}>
            <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center">
              <div style={{fontSize:"clamp(26px,4vw,36px)"}}>{s.emoji}</div>
              <div className="font-900 mt-1 leading-tight" style={{fontSize:"clamp(9px,1.4vw,11px)",color:"#fff",textShadow:"0 1px 4px rgba(0,0,0,0.7)"}}>{s.name}</div>
            </div>
            <div className="absolute inset-0 flex items-end justify-center pb-3 opacity-0 group-hover:opacity-100 transition-opacity" style={{background:"linear-gradient(transparent,rgba(0,0,0,0.7))"}}>
              <span className="btn btn-pink btn-sm" style={{fontSize:11,padding:"5px 10px"}}>PLAY</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
