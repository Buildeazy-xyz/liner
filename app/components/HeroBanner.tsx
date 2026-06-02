"use client";
import Link from "next/link";
export default function HeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl"
      style={{ background:"linear-gradient(135deg,#c2185b 0%,#9c27b0 40%,#6a1b9a 100%)", minHeight:200 }}>
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ position:"absolute",top:"-30%",right:"25%",width:300,height:300,background:"radial-gradient(circle,rgba(255,255,255,0.08),transparent 70%)" }}/>
        <div style={{ position:"absolute",bottom:"-20%",left:"10%",width:200,height:200,background:"radial-gradient(circle,rgba(245,197,24,0.1),transparent 70%)" }}/>
      </div>
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between p-5 sm:p-7 gap-4">
        <div className="flex-1 text-center sm:text-left">
          <div className="text-base font-800 mb-0.5" style={{color:"rgba(255,255,255,0.9)"}}>DEPOSIT £10</div>
          <div className="font-800 text-lg mb-1" style={{color:"#fff"}}>PLAY WITH</div>
          <div className="fredoka leading-none mb-3" style={{ fontSize:"clamp(52px,12vw,86px)", color:"var(--gold)", textShadow:"0 4px 16px rgba(0,0,0,0.4)" }}>£40</div>
          <div className="text-xs mb-4" style={{color:"rgba(255,255,255,0.7)"}}>New players only · T&Cs Apply · 18+</div>
          <Link href="/register" className="btn btn-gold btn-lg">JOIN NOW</Link>
        </div>
        <div className="hidden sm:flex items-center justify-center relative flex-shrink-0" style={{width:200,height:150}}>
          <div style={{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:3}}>
            <div className="bingo-ball ball-90" style={{width:64,height:64,fontSize:22}}>11</div>
          </div>
          {[{n:8,cls:"ball-75",s:{left:4,top:6,width:48,height:48,fontSize:17,zIndex:2}},{n:7,cls:"ball-jp",s:{right:4,top:12,width:52,height:52,fontSize:18,zIndex:2}},{n:5,cls:"ball-80",s:{right:10,bottom:10,width:44,height:44,fontSize:15,zIndex:2}}].map(b=>(
            <div key={b.n} className={`bingo-ball ${b.cls}`} style={{position:"absolute",...b.s}}>{b.n}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
