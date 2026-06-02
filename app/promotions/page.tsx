"use client";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import TickerBar from "../components/TickerBar";

const promos=[
  {emoji:"🎁",title:"Welcome Bonus",desc:"Deposit £10 and play with £40! New players only.",tag:"New Players",tagType:"badge-gold",cta:"Claim Now",detail:"100% deposit match up to £30 bonus + £10 free bingo tickets. Wagering requirements apply. 18+"},
  {emoji:"💸",title:"Daily Free Bingo",desc:"Free bingo tickets every day at 7PM in our Free Room.",tag:"Daily",tagType:"badge-green",cta:"Play Free",detail:"Log in daily to claim your free tickets. No deposit required. Available to all verified players."},
  {emoji:"🏆",title:"Jackpot Bingo Friday",desc:"Every Friday — £10,000 jackpot room, special ticket prices.",tag:"Weekly",tagType:"badge-pink",cta:"Learn More",detail:"Every Friday 8PM–11PM. Buy-in from 50p. Progressive jackpot must be won before midnight."},
  {emoji:"🔄",title:"Reload Bonus",desc:"25% bonus on every deposit Monday–Thursday.",tag:"Recurring",tagType:"badge-purple",cta:"Deposit Now",detail:"Min deposit £20. Max bonus £50. Available Mon–Thu only. 30x wagering on bonus."},
  {emoji:"👥",title:"Refer a Friend",desc:"Earn £10 bonus for every friend you refer.",tag:"Ongoing",tagType:"badge-gold",cta:"Share Now",detail:"Your friend must register and deposit min £10. Bonus credited within 24h. No limit on referrals."},
  {emoji:"⭐",title:"VIP Loyalty Scheme",desc:"Earn points on every game. Exclusive VIP rewards.",tag:"VIP",tagType:"badge-purple",cta:"Join VIP",detail:"Earn 1 point per £10 wagered. Redeem for bonus credit, free spins, and exclusive prizes."},
];

export default function PromotionsPage(){
  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}}>
      <Navbar/><TickerBar/>
      <div className="flex flex-1">
        <div className="sidebar-desktop"><Sidebar/></div>
        <main className="flex-1 min-w-0 p-3 sm:p-4 lg:p-5" style={{background:"var(--bg2)"}}>
          <div style={{maxWidth:1040}}>
            <div className="mb-6">
              <div className="fredoka text-3xl mb-1" style={{color:"var(--text)"}}>🎁 Promotions</div>
              <p className="text-sm" style={{color:"var(--text-2)"}}>Exclusive offers and bonuses for BetProHQ players</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {promos.map((p,i)=>(
                <div key={i} className="card p-5 flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <div className="text-3xl">{p.emoji}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-900 text-base" style={{color:"var(--text)"}}>{p.title}</span>
                        <span className={`badge ${p.tagType}`}>{p.tag}</span>
                      </div>
                      <p className="text-sm font-600" style={{color:"var(--text-2)"}}>{p.desc}</p>
                    </div>
                  </div>
                  <p className="text-xs p-3 rounded-xl" style={{color:"var(--text-3)",background:"var(--surface2)"}}>{p.detail}</p>
                  <Link href="/register" className="btn btn-pink btn-sm" style={{alignSelf:"flex-start"}}>{p.cta}</Link>
                </div>
              ))}
            </div>
            <p className="text-xs mt-6" style={{color:"var(--text-3)"}}>All promotions subject to terms and conditions. 18+ only. BeGambleAware.org</p>
          </div>
        </main>
      </div>
      <Footer/>
    </div>
  );
}
