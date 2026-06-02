"use client";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import TickerBar from "../components/TickerBar";

const games=[
  {name:"Live Roulette",emoji:"🎡",bg:"linear-gradient(145deg,#1a0533,#6a1b9a)",players:245,tag:"Live"},
  {name:"Live Blackjack",emoji:"🃏",bg:"linear-gradient(145deg,#1b5e20,#2e7d32)",players:182,tag:"Live"},
  {name:"Live Baccarat",emoji:"🎴",bg:"linear-gradient(145deg,#b71c1c,#c62828)",players:94,tag:"Live"},
  {name:"Roulette",emoji:"🔴",bg:"linear-gradient(145deg,#212121,#424242)",players:null,tag:"Classic"},
  {name:"Blackjack",emoji:"♠️",bg:"linear-gradient(145deg,#1a237e,#283593)",players:null,tag:"Classic"},
  {name:"Poker",emoji:"🃏",bg:"linear-gradient(145deg,#33691e,#558b2f)",players:null,tag:"Classic"},
];

export default function CasinoPage(){
  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}}>
      <Navbar/><TickerBar/>
      <div className="flex flex-1">
        <div className="sidebar-desktop"><Sidebar/></div>
        <main className="flex-1 min-w-0 p-3 sm:p-4 lg:p-5" style={{background:"var(--bg2)"}}>
          <div style={{maxWidth:1040}}>
            <div className="mb-6">
              <div className="fredoka text-3xl mb-1" style={{color:"var(--text)"}}>🎰 Casino</div>
              <p className="text-sm" style={{color:"var(--text-2)"}}>Live tables and classic casino games</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {games.map((g,i)=>(
                <div key={i} className="card card-glow overflow-hidden" style={{background:g.bg}}>
                  <div className="p-6 flex flex-col items-center gap-3 text-center">
                    <div className="text-5xl">{g.emoji}</div>
                    <div className="font-900 text-lg" style={{color:"#fff"}}>{g.name}</div>
                    {g.players&&<div className="badge badge-green"><span className="live-dot w-1.5 h-1.5 rounded-full" style={{background:"var(--green)"}}/>  {g.players} playing</div>}
                    <span className="badge badge-pink">{g.tag}</span>
                    <Link href="/deposit" className="btn btn-pink w-full mt-2" style={{width:"100%",justifyContent:"center"}}>PLAY NOW</Link>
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
