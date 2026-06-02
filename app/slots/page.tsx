"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import TickerBar from "../components/TickerBar";

const allSlots=[
  {name:"Rainbow Riches",emoji:"🌈",bg:"linear-gradient(145deg,#1b5e20,#388e3c)",rtp:"96.2%",min:"0.10",max:"500",tag:"Popular"},
  {name:"Fluffy Favourites",emoji:"🐾",bg:"linear-gradient(145deg,#880e4f,#e91e8c)",rtp:"95.5%",min:"0.20",max:"400",tag:"Top Pick"},
  {name:"Starburst",emoji:"⭐",bg:"linear-gradient(145deg,#311b92,#7c4dff)",rtp:"96.1%",min:"0.10",max:"100",tag:"Classic"},
  {name:"Big Bass Bonanza",emoji:"🐟",bg:"linear-gradient(145deg,#006064,#00bcd4)",rtp:"96.7%",min:"0.10",max:"250",tag:"New"},
  {name:"Book of the Dead",emoji:"📖",bg:"linear-gradient(145deg,#3e2723,#795548)",rtp:"96.2%",min:"0.10",max:"500",tag:""},
  {name:"Fishin' Frenzy",emoji:"🎣",bg:"linear-gradient(145deg,#01579b,#29b6f6)",rtp:"95.0%",min:"0.10",max:"250",tag:""},
  {name:"Noory Books Free",emoji:"📚",bg:"linear-gradient(145deg,#e65100,#ff9800)",rtp:"96.4%",min:"0.10",max:"500",tag:"Hot"},
  {name:"Mega Moolah",emoji:"🦁",bg:"linear-gradient(145deg,#1a237e,#3f51b5)",rtp:"88.1%",min:"0.25",max:"1000",tag:"Jackpot"},
  {name:"Gonzo's Quest",emoji:"🗿",bg:"linear-gradient(145deg,#004d40,#009688)",rtp:"95.97%",min:"0.20",max:"250",tag:""},
  {name:"Wolf Gold",emoji:"🐺",bg:"linear-gradient(145deg,#37474f,#607d8b)",rtp:"96.0%",min:"0.25",max:"125",tag:""},
  {name:"Sweet Bonanza",emoji:"🍬",bg:"linear-gradient(145deg,#880e4f,#f48fb1)",rtp:"96.47%",min:"0.20",max:"125",tag:"Popular"},
  {name:"Reactoonz",emoji:"👾",bg:"linear-gradient(145deg,#1b5e20,#69f0ae)",rtp:"96.51%",min:"0.20",max:"400",tag:""},
];

const cats=["All","Popular","New","Classic","Jackpot","Hot"];

export default function SlotsPage(){
  const [cat,setCat]=useState("All");
  const [search,setSearch]=useState("");
  const filtered=allSlots.filter(s=>{
    const matchCat=cat==="All"||s.tag===cat;
    const matchSearch=s.name.toLowerCase().includes(search.toLowerCase());
    return matchCat&&matchSearch;
  });
  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}}>
      <Navbar/><TickerBar/>
      <div className="flex flex-1">
        <div className="sidebar-desktop"><Sidebar/></div>
        <main className="flex-1 min-w-0 p-3 sm:p-4 lg:p-5" style={{background:"var(--bg2)"}}>
          <div style={{maxWidth:1040}}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="fredoka text-3xl" style={{color:"var(--text)"}}>🎰 Slots</div>
                <p className="text-sm" style={{color:"var(--text-2)"}}>{allSlots.length}+ games available</p>
              </div>
              <Link href="/deposit" className="btn btn-gold">DEPOSIT NOW</Link>
            </div>
            {/* Search */}
            <input className="input mb-4" placeholder="🔍 Search slots..." value={search} onChange={e=>setSearch(e.target.value)} style={{maxWidth:300}}/>
            {/* Category filters */}
            <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
              {cats.map(c=>(
                <button key={c} onClick={()=>setCat(c)} className="btn btn-sm flex-shrink-0"
                  style={{background:cat===c?"var(--grad-pink)":"var(--surface2)",color:cat===c?"#fff":"var(--text-2)",border:cat===c?"none":"1px solid var(--border)",boxShadow:cat===c?"0 4px 14px rgba(233,30,140,0.4)":"none"}}>
                  {c}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
              {filtered.map((s,i)=>(
                <div key={i} className="slot-card group" style={{background:s.bg,position:"relative",aspectRatio:"3/4",borderRadius:"var(--radius-lg)",overflow:"hidden",border:"2px solid transparent",transition:"all 0.2s",cursor:"pointer"}}>
                  {s.tag&&<div className="absolute top-2 left-2 badge badge-gold z-10" style={{fontSize:9}}>{s.tag}</div>}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center">
                    <div style={{fontSize:"clamp(24px,4vw,34px)"}}>{s.emoji}</div>
                    <div className="font-900 mt-1 leading-tight" style={{fontSize:"clamp(9px,1.4vw,11px)",color:"#fff",textShadow:"0 1px 4px rgba(0,0,0,0.7)"}}>{s.name}</div>
                    <div className="text-xs mt-1 font-700" style={{color:"rgba(255,255,255,0.6)"}}>RTP {s.rtp}</div>
                  </div>
                  <div className="absolute inset-0 flex flex-col items-end justify-between p-2 pb-3 opacity-0 group-hover:opacity-100 transition-opacity" style={{background:"linear-gradient(transparent,rgba(0,0,0,0.8))"}}>
                    <div/>
                    <div className="w-full flex flex-col gap-1 items-center">
                      <div className="text-xs font-700" style={{color:"rgba(255,255,255,0.7)"}}>£{s.min} – £{s.max}</div>
                      <Link href="/deposit" className="btn btn-pink btn-sm" style={{fontSize:11,padding:"5px 12px",width:"100%",justifyContent:"center"}}>PLAY</Link>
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
