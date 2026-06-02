"use client";
import Link from "next/link";
import { Trophy } from "lucide-react";
const winners=[{user:"CHINGS65",game:"Fluffy Favourites",amount:"£5,850"},{user:"MICKYB",game:"Starburst",amount:"£4,200"},{user:"LOZZABEE",game:"Gala Bingo",amount:"£2,015"},{user:"JAMMYJANE",game:"Rainbow Riches",amount:"£1,250"}];
export default function WinnersPanel(){
  return(
    <div className="card flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-3" style={{borderBottom:"1px solid var(--border)",background:"var(--surface2)",borderRadius:"14px 14px 0 0"}}>
        <Trophy size={15} style={{color:"var(--gold)"}}/><span className="section-title" style={{fontSize:13}}>WINNERS</span>
      </div>
      <div className="flex-1">
        {winners.map((w,i)=>(
          <div key={i} className="winner-row">
            <div><div className="text-sm font-800" style={{color:"var(--text)"}}>{w.user}</div><div className="text-xs" style={{color:"var(--text-3)"}}>{w.game}</div></div>
            <div className="font-900 text-sm" style={{color:"var(--gold)"}}>{w.amount}</div>
          </div>
        ))}
      </div>
      <div className="p-3">
        <Link href="/winners" className="btn btn-pink w-full" style={{width:"100%",justifyContent:"center"}}>SEE ALL WINNERS</Link>
      </div>
    </div>
  );
}
