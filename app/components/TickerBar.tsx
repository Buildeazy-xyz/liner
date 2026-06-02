"use client";
const items=["🎉 CHINGS65 just won £5,850 on Fluffy Favourites!","🎱 Jackpot Room filling up — only 6 seats left!","💰 MICKYB won £4,200 on Starburst!","🔥 Speed Bingo starting in 25 seconds — join now!","🏆 LOZZABEE won £2,015 on Gala Bingo!","⚡ New: Deposit £20, Get £20 Free!","🎰 JAMMYJANE just hit £1,250 on Rainbow Riches!"];
export default function TickerBar(){
  const text=items.join("   ·   ");
  return(
    <div className="overflow-hidden py-2" style={{background:"var(--surface2)",borderBottom:"1px solid var(--border)"}}>
      <div className="ticker-inner"><span className="text-xs font-700 px-4" style={{color:"var(--text-2)"}}>{text}&nbsp;&nbsp;&nbsp;&nbsp;{text}</span></div>
    </div>
  );
}
