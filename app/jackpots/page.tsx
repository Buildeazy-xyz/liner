"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import TickerBar from "../components/TickerBar";

const jackpots=[
  {name:"Daily Jackpot",amount:10000,emoji:"💰",desc:"Must be won daily. Play bingo to win!",color:"var(--gold)"},
  {name:"Mega Slots Jackpot",amount:45823,emoji:"🎰",desc:"Progressive jackpot on Mega Moolah.",color:"#ff6b6b"},
  {name:"Weekend Bonanza",amount:5000,emoji:"🎉",desc:"Special weekend jackpot — Friday to Sunday.",color:"var(--pink-light)"},
  {name:"Bingo Millionaire",amount:120000,emoji:"🏆",desc:"Monthly mega jackpot. One lucky winner!",color:"var(--gold)"},
];

function Counter({target}:{target:number}){
  const [val,setVal]=useState(target-Math.floor(Math.random()*500));
  useEffect(()=>{
    const id=setInterval(()=>setVal(v=>v+(Math.random()>0.7?Math.floor(Math.random()*10):0)),3000);
    return()=>clearInterval(id);
  },[]);
  return <span>£{val.toLocaleString()}</span>;
}

export default function JackpotsPage(){
  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}}>
      <Navbar/><TickerBar/>
      <div className="flex flex-1">
        <div className="sidebar-desktop"><Sidebar/></div>
        <main className="flex-1 min-w-0 p-3 sm:p-4 lg:p-5" style={{background:"var(--bg2)"}}>
          <div style={{maxWidth:1040}}>
            <div className="mb-6">
              <div className="fredoka text-3xl mb-1" style={{color:"var(--text)"}}>💰 Jackpots</div>
              <p className="text-sm" style={{color:"var(--text-2)"}}>Life-changing prizes — live and growing right now!</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {jackpots.map((j,i)=>(
                <div key={i} className="card p-6 flex flex-col items-center text-center gap-4"
                  style={{background:"linear-gradient(145deg,var(--surface),var(--bg2))"}}>
                  <div className="text-5xl">{j.emoji}</div>
                  <div className="font-900 text-xl" style={{color:"var(--text)"}}>{j.name}</div>
                  <div className="fredoka" style={{fontSize:52,color:j.color,textShadow:`0 0 30px ${j.color}60`}}>
                    <Counter target={j.amount}/>
                  </div>
                  <p className="text-sm" style={{color:"var(--text-2)"}}>{j.desc}</p>
                  <Link href="/deposit" className="btn btn-gold btn-lg">PLAY FOR JACKPOT</Link>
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
