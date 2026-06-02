"use client";
import Link from "next/link";
const rooms=[
  {ball:90,ballCls:"ball-90",name:"Gala Room",players:78,price:"10p",prize:"£100",starts:"1:25",color:"#e91e8c"},
  {ball:75,ballCls:"ball-75",name:"Victoria 75",players:65,price:"5p",prize:"£75",starts:"0:55",color:"#29b6f6"},
  {ball:90,ballCls:"ball-90",name:"Speed Bingo",players:120,price:"10p",prize:"£200",starts:"0:25",color:"#e91e8c"},
  {ball:90,ballCls:"ball-jp",name:"Jackpot Room",players:34,price:"20p",prize:"£1,000",starts:"2:10",color:"#f5c518"},
];
export default function BingoRooms(){
  return(
    <div id="bingo-rooms">
      <div className="section-header">
        <span className="section-title">🎱 BINGO ROOMS</span>
        <Link href="/bingo" className="btn btn-surface btn-sm">VIEW ALL</Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {rooms.map((room,i)=>(
          <div key={i} className="card card-glow flex flex-col p-4 gap-3">
            <div className="flex items-center gap-3">
              <div className={`bingo-ball ${room.ballCls}`}>{room.ball}</div>
              <div><div className="font-800 text-sm" style={{color:room.color}}>{room.name}</div><div className="text-xs" style={{color:"var(--text-3)"}}>Bingo Room</div></div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[["Players",room.players],["Ticket",room.price]].map(([l,v])=>(
                <div key={l as string} className="rounded-lg p-2 text-center" style={{background:"var(--surface2)"}}>
                  <div className="text-xs" style={{color:"var(--text-3)"}}>{l}</div>
                  <div className="font-900 text-sm" style={{color:"var(--text)"}}>{v}</div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <div><div className="text-xs" style={{color:"var(--text-3)"}}>Prize Pool</div><div className="font-900 text-xl" style={{color:"var(--gold)"}}>{room.prize}</div></div>
              <div className="text-right"><div className="text-xs" style={{color:"var(--text-3)"}}>Starts in</div><div className="font-800 text-sm" style={{color:"var(--pink-light)"}}>{room.starts}</div></div>
            </div>
            <Link href="/bingo" className="btn btn-pink w-full" style={{width:"100%",justifyContent:"center",fontSize:13}}>PLAY NOW</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
