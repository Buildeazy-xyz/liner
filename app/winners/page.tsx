"use client";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import TickerBar from "../components/TickerBar";
import { Trophy } from "lucide-react";

const winners=[
  {user:"CHINGS65",game:"Fluffy Favourites",amount:"£5,850",time:"2 mins ago",type:"Slots"},
  {user:"MICKYB",game:"Starburst",amount:"£4,200",time:"15 mins ago",type:"Slots"},
  {user:"LOZZABEE",game:"Gala Room",amount:"£2,015",time:"32 mins ago",type:"Bingo"},
  {user:"JAMMYJANE",game:"Rainbow Riches",amount:"£1,250",time:"1 hr ago",type:"Slots"},
  {user:"BIGWINNER99",game:"Jackpot Room",amount:"£1,000",time:"1 hr ago",type:"Bingo"},
  {user:"LUCKYSTAR",game:"Mega Moolah",amount:"£8,500",time:"2 hrs ago",type:"Jackpot"},
  {user:"BINGOQUEEN",game:"Speed Bingo",amount:"£200",time:"2 hrs ago",type:"Bingo"},
  {user:"GOLDFINGERS",game:"Wolf Gold",amount:"£3,400",time:"3 hrs ago",type:"Slots"},
  {user:"TONYK",game:"Victoria 75",amount:"£75",time:"3 hrs ago",type:"Bingo"},
  {user:"MEGAWIN",game:"Gonzo's Quest",amount:"£2,800",time:"4 hrs ago",type:"Slots"},
];

export default function WinnersPage(){
  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}}>
      <Navbar/><TickerBar/>
      <div className="flex flex-1">
        <div className="sidebar-desktop"><Sidebar/></div>
        <main className="flex-1 min-w-0 p-3 sm:p-4 lg:p-5" style={{background:"var(--bg2)"}}>
          <div style={{maxWidth:1040}}>
            <div className="mb-5">
              <div className="fredoka text-3xl mb-1" style={{color:"var(--text)"}}>🏆 Recent Winners</div>
              <p className="text-sm" style={{color:"var(--text-2)"}}>Real players, real wins — updated live</p>
            </div>
            <div className="card overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3" style={{background:"var(--surface2)",borderBottom:"1px solid var(--border)"}}>
                <Trophy size={15} style={{color:"var(--gold)"}}/><span className="font-900 text-sm" style={{color:"var(--text)"}}>Today's Winners</span>
                <span className="badge badge-green ml-2"><span className="live-dot w-1.5 h-1.5 rounded-full inline-block mr-1" style={{background:"var(--green)"}}/>Live</span>
              </div>

              {/* Desktop table header */}
              <div className="hidden sm:grid grid-cols-12 px-4 py-2 text-xs font-800 uppercase tracking-wide" style={{color:"var(--text-3)",background:"var(--surface)",borderBottom:"1px solid var(--border)"}}>
                <span className="col-span-3">Player</span>
                <span className="col-span-4">Game</span>
                <span className="col-span-2">Type</span>
                <span className="col-span-2 text-right">Won</span>
                <span className="col-span-1 text-right">When</span>
              </div>

              {/* Table rows — responsive */}
              {winners.map((w,i)=>(
                <div key={i} style={{borderBottom:i<winners.length-1?"1px solid var(--border)":"none"}}>
                  {/* Desktop row */}
                  <div className="hidden sm:grid grid-cols-12 items-center px-4 py-3 transition-colors"
                    onMouseEnter={e=>(e.currentTarget.style.background="var(--surface2)")}
                    onMouseLeave={e=>(e.currentTarget.style.background="transparent")}>
                    <span className="col-span-3 text-sm font-800" style={{color:"var(--text)"}}>{w.user}</span>
                    <span className="col-span-4 text-sm font-600" style={{color:"var(--text-2)"}}>{w.game}</span>
                    <span className="col-span-2"><span className={`badge ${w.type==="Jackpot"?"badge-gold":w.type==="Bingo"?"badge-pink":"badge-purple"}`}>{w.type}</span></span>
                    <span className="col-span-2 text-right font-900 text-sm" style={{color:"var(--gold)"}}>{w.amount}</span>
                    <span className="col-span-1 text-right text-xs" style={{color:"var(--text-3)"}}>{w.time}</span>
                  </div>
                  {/* Mobile row */}
                  <div className="sm:hidden flex items-center justify-between px-4 py-3">
                    <div>
                      <div className="font-800 text-sm" style={{color:"var(--text)"}}>{w.user}</div>
                      <div className="text-xs" style={{color:"var(--text-3)"}}>{w.game} · {w.time}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-900 text-sm" style={{color:"var(--gold)"}}>{w.amount}</div>
                      <span className={`badge ${w.type==="Jackpot"?"badge-gold":w.type==="Bingo"?"badge-pink":"badge-purple"}`}>{w.type}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
      <Footer/>
    </div>
  );
}
