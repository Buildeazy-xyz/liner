"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import TickerBar from "../components/TickerBar";
import DailyJackpot from "../components/DailyJackpot";

const rooms=[
  {ball:90,ballCls:"ball-90",name:"Gala Room",players:78,price:"10p",prize:"£100",starts:"1:25",color:"#e91e8c",desc:"Classic 90-ball bingo. Great for beginners!"},
  {ball:75,ballCls:"ball-75",name:"Victoria 75",players:65,price:"5p",prize:"£75",starts:"0:55",color:"#29b6f6",desc:"American-style 75-ball bingo."},
  {ball:90,ballCls:"ball-90",name:"Speed Bingo",players:120,price:"10p",prize:"£200",starts:"0:25",color:"#e91e8c",desc:"Fast-paced action — numbers called every 2 seconds!"},
  {ball:90,ballCls:"ball-jp",name:"Jackpot Room",players:34,price:"20p",prize:"£1,000",starts:"2:10",color:"#f5c518",desc:"Huge prizes. Progressive jackpot up for grabs!"},
  {ball:80,ballCls:"ball-80",name:"Cosy Corner",players:22,price:"5p",prize:"£50",starts:"3:00",color:"#66bb6a",desc:"Relaxed low-stakes room for casual players."},
  {ball:75,ballCls:"ball-75",name:"Turbo 75",players:88,price:"25p",prize:"£500",starts:"0:40",color:"#29b6f6",desc:"High-speed 75-ball with big prizes!"},
];

const filters=["All Rooms","90 Ball","75 Ball","Jackpot","Low Stakes"];

export default function BingoPage(){
  const [activeFilter,setActiveFilter]=useState("All Rooms");
  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}}>
      <Navbar/>
      <TickerBar/>
      <div className="flex flex-1">
        <div className="sidebar-desktop"><Sidebar/></div>
        <main className="flex-1 min-w-0 p-3 sm:p-4 lg:p-5" style={{background:"var(--bg2)"}}>
          <div style={{maxWidth:1040}}>
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="fredoka text-3xl" style={{color:"var(--text)"}}>🎱 Bingo Lobby</div>
                <p className="text-sm" style={{color:"var(--text-2)"}}>Choose a room and start playing!</p>
              </div>
              <Link href="/deposit" className="btn btn-gold">DEPOSIT NOW</Link>
            </div>

            <div className="flex flex-col lg:flex-row gap-5">
              <div className="flex-1 min-w-0">
                {/* Filters */}
                <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
                  {filters.map(f=>(
                    <button key={f} onClick={()=>setActiveFilter(f)}
                      className="btn btn-sm flex-shrink-0"
                      style={{background:activeFilter===f?"var(--grad-pink)":"var(--surface2)",color:activeFilter===f?"#fff":"var(--text-2)",border:activeFilter===f?"none":"1px solid var(--border)",boxShadow:activeFilter===f?"0 4px 14px rgba(233,30,140,0.4)":"none"}}>
                      {f}
                    </button>
                  ))}
                </div>

                {/* Rooms grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {rooms.map((room,i)=>(
                    <div key={i} className="card card-glow flex flex-col p-5 gap-3">
                      <div className="flex items-center gap-3">
                        <div className={`bingo-ball ${room.ballCls}`}>{room.ball}</div>
                        <div>
                          <div className="font-900 text-base" style={{color:room.color}}>{room.name}</div>
                          <div className="text-xs" style={{color:"var(--text-3)"}}>{room.desc}</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {[["Players",room.players],["Ticket",room.price],["Starts",room.starts]].map(([l,v])=>(
                          <div key={l as string} className="rounded-lg p-2 text-center" style={{background:"var(--surface2)"}}>
                            <div className="text-xs" style={{color:"var(--text-3)"}}>{l}</div>
                            <div className="font-900 text-sm" style={{color:"var(--text)"}}>{v}</div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl" style={{background:"var(--gold-dim)",border:"1px solid rgba(245,197,24,0.2)"}}>
                        <div className="text-xs font-700" style={{color:"var(--text-2)"}}>Prize Pool</div>
                        <div className="fredoka text-2xl" style={{color:"var(--gold)"}}>{room.prize}</div>
                      </div>
                      {/* Ticket selector */}
                      <div className="flex items-center gap-2">
                        <div className="text-xs font-700" style={{color:"var(--text-2)"}}>Tickets:</div>
                        {[1,3,6,9].map(n=>(
                          <button key={n} className="btn btn-sm" style={{padding:"4px 10px",background:"var(--surface2)",color:"var(--text-2)",border:"1px solid var(--border)"}}>{n}</button>
                        ))}
                      </div>
                      <Link href="/deposit" className="btn btn-pink w-full" style={{width:"100%",justifyContent:"center"}}>BUY TICKETS & PLAY</Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Side jackpot */}
              <div className="w-full lg:w-56 flex-shrink-0">
                <DailyJackpot/>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer/>
    </div>
  );
}
