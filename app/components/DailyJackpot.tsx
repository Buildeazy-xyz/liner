"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
export default function DailyJackpot(){
  const [t,setT]=useState({h:8,m:24,s:19});
  useEffect(()=>{
    const id=setInterval(()=>setT(p=>{
      let{h,m,s}=p; s--;
      if(s<0){s=59;m--;} if(m<0){m=59;h--;} if(h<0){h=23;m=59;s=59;}
      return{h,m,s};
    }),1000);
    return()=>clearInterval(id);
  },[]);
  const p=(n:number)=>String(n).padStart(2,"0");
  return(
    <div className="card flex flex-col h-full" style={{background:"linear-gradient(145deg,#3d0d70,#1a0533)",border:"1px solid rgba(245,197,24,0.2)"}}>
      <div className="px-4 py-3 text-center" style={{borderBottom:"1px solid var(--border)"}}>
        <span className="section-title" style={{fontSize:13,color:"var(--gold)"}}>💰 DAILY JACKPOT</span>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-4 gap-4">
        <div className="fredoka text-center leading-none" style={{fontSize:"clamp(36px,5vw,54px)",color:"var(--gold)",textShadow:"0 0 30px rgba(245,197,24,0.5)"}}>£10,000</div>
        <div className="flex items-center gap-1.5">
          {([["HOURS",t.h],["MINS",t.m],["SECS",t.s]] as [string,number][]).map(([l,v],i)=>(
            <div key={l} className="flex items-center gap-1.5">
              <div className="countdown-box"><div className="countdown-num">{p(v)}</div><div className="countdown-lbl">{l}</div></div>
              {i<2&&<span className="font-900 text-lg" style={{color:"var(--gold)"}}>:</span>}
            </div>
          ))}
        </div>
      </div>
      <div className="p-3">
        <Link href="/jackpots" className="btn btn-pink w-full" style={{width:"100%",justifyContent:"center"}}>PLAY NOW</Link>
      </div>
    </div>
  );
}
