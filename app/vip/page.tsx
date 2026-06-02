import Link from "next/link";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import TickerBar from "../components/TickerBar";

const tiers=[
  {name:"Bronze",emoji:"🥉",color:"#cd7f32",perks:["5% cashback","Priority support","Monthly free spins"],req:"Earn 100 points"},
  {name:"Silver",emoji:"🥈",color:"#c0c0c0",perks:["10% cashback","Dedicated account manager","Weekly reload bonus","Birthday bonus"],req:"Earn 500 points"},
  {name:"Gold",emoji:"🥇",color:"var(--gold)",perks:["15% cashback","VIP events access","Daily free spins","Faster withdrawals","Exclusive promos"],req:"Earn 2,000 points"},
  {name:"Platinum",emoji:"💎",color:"var(--cyan,#00e5ff)",perks:["20% cashback","Personal VIP host","Luxury gifts","Highest withdrawal limits","Bespoke bonuses"],req:"Earn 10,000 points"},
];

export default function VipPage(){
  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}}>
      <Navbar/><TickerBar/>
      <div className="flex flex-1">
        <div className="sidebar-desktop"><Sidebar/></div>
        <main className="flex-1 min-w-0 p-3 sm:p-4 lg:p-5" style={{background:"var(--bg2)"}}>
          <div style={{maxWidth:1040}}>
            <div className="text-center mb-8">
              <div className="fredoka text-4xl mb-2" style={{color:"var(--gold)"}}>⭐ VIP Club</div>
              <p className="text-base max-w-lg mx-auto" style={{color:"var(--text-2)"}}>The more you play, the more you earn. Unlock exclusive rewards, cashback, and VIP treatment.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {tiers.map((t,i)=>(
                <div key={i} className="card p-5 flex flex-col items-center text-center gap-3"
                  style={{border:`1px solid ${t.color}40`}}>
                  <div className="text-5xl">{t.emoji}</div>
                  <div className="font-900 text-xl" style={{color:t.color}}>{t.name}</div>
                  <div className="text-xs font-700 px-3 py-1 rounded-full" style={{background:`${t.color}20`,color:t.color}}>{t.req}</div>
                  <ul className="flex flex-col gap-2 w-full mt-1">
                    {t.perks.map(p=>(
                      <li key={p} className="flex items-center gap-2 text-sm" style={{color:"var(--text-2)"}}>
                        <span style={{color:"var(--green)"}}>✓</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="font-900 text-xl mb-1" style={{color:"var(--text)"}}>How to earn VIP points</div>
                <p className="text-sm" style={{color:"var(--text-2)"}}>Earn 1 point for every £10 wagered on any game. Points accumulate automatically — no sign-up needed.</p>
              </div>
              <Link href="/register" className="btn btn-gold btn-lg flex-shrink-0">JOIN & START EARNING</Link>
            </div>
          </div>
        </main>
      </div>
      <Footer/>
    </div>
  );
}
