"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CreditCard, CheckCircle2, Lock } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

const methods=[
  {label:"Debit Card",emoji:"💳",desc:"Instant"},
  {label:"PayPal",emoji:"🅿️",desc:"Instant"},
  {label:"Bank Transfer",emoji:"🏦",desc:"1–3 days"},
  {label:"Paysafecard",emoji:"🎫",desc:"Prepaid"},
  {label:"Skrill",emoji:"💸",desc:"Instant"},
  {label:"Neteller",emoji:"🔐",desc:"Instant"},
];
const amounts=["£10","£20","£50","£100","£200","£500"];

export default function DepositPage() {
  const [method,setMethod]=useState(0);
  const [amount,setAmount]=useState("£20");
  const [custom,setCustom]=useState("");
  const [done,setDone]=useState(false);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const { user, refreshUser } = useAuth();

  const numAmount = parseFloat((custom || amount).replace("£",""));
  const bonus = isNaN(numAmount) ? 0 : Math.min(numAmount * 3, 30);
  const isFirst = true;

  const handleDeposit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (isNaN(numAmount) || numAmount < 5) { setError("Minimum deposit is £5"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/payments/deposit", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ amount: numAmount, paymentMethod: methods[method].label }),
      });
      const json = await res.json();
      if (!json.success) { setError(json.error); setLoading(false); return; }
      await refreshUser();
      setDone(true);
    } catch {
      setError("Network error. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",background:"var(--bg)"}}>
      <Navbar/>
      <main className="flex-1 p-3 sm:p-4 py-8 sm:py-10">
        <div style={{width:"100%",maxWidth:560,margin:"0 auto"}}>
          <div className="text-center mb-6">
            <div className="fredoka text-3xl sm:text-4xl mb-1" style={{color:"var(--text)"}}>Deposit Funds</div>
            <p className="text-sm flex items-center justify-center gap-1" style={{color:"var(--text-2)"}}>
              <Lock size={12}/> All transactions are encrypted and secure
            </p>
            {user && <p className="text-sm mt-1" style={{color:"var(--gold)"}}>Balance: £{Number(user.balance).toFixed(2)}</p>}
          </div>

          {!done ? (
            <form onSubmit={handleDeposit} className="card p-5 sm:p-6 flex flex-col gap-5">
              {error && <div className="p-3 rounded-xl text-sm font-600" style={{background:"rgba(244,67,54,0.1)",border:"1px solid rgba(244,67,54,0.25)",color:"#ef9a9a"}}>{error}</div>}

              {/* Payment methods */}
              <div>
                <div className="text-xs font-800 mb-3 uppercase tracking-wider" style={{color:"var(--text-2)"}}>Select Payment Method</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {methods.map((m,i)=>(
                    <button type="button" key={i} onClick={()=>setMethod(i)}
                      className="flex items-center gap-2 p-3 rounded-xl transition-all text-left"
                      style={{background:method===i?"var(--pink-dim)":"var(--surface2)",border:`1px solid ${method===i?"var(--pink)":"var(--border)"}`}}>
                      <span className="text-xl">{m.emoji}</span>
                      <div>
                        <div className="text-xs font-800" style={{color:"var(--text)"}}>{m.label}</div>
                        <div className="text-xs" style={{color:"var(--text-3)"}}>{m.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount */}
              <div>
                <div className="text-xs font-800 mb-3 uppercase tracking-wider" style={{color:"var(--text-2)"}}>Select Amount</div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {amounts.map(a=>(
                    <button type="button" key={a} onClick={()=>{setAmount(a);setCustom("");}}
                      className="btn btn-sm"
                      style={{background:amount===a&&!custom?"var(--grad-pink)":"var(--surface2)",color:amount===a&&!custom?"#fff":"var(--text-2)",border:amount===a&&!custom?"none":"1px solid var(--border)",boxShadow:amount===a&&!custom?"0 4px 14px rgba(233,30,140,0.4)":"none"}}>
                      {a}
                    </button>
                  ))}
                </div>
                <input className="input" placeholder="Or enter custom amount (£)" value={custom} onChange={e=>{setCustom(e.target.value);setAmount("");}} type="number" min="5"/>
              </div>

              {/* Bonus */}
              {numAmount >= 10 && (
                <div className="p-4 rounded-xl flex items-start gap-3" style={{background:"var(--gold-dim)",border:"1px solid rgba(245,197,24,0.25)"}}>
                  <span className="text-xl flex-shrink-0">🎁</span>
                  <div>
                    <div className="font-800 text-sm mb-0.5" style={{color:"var(--gold)"}}>Welcome Bonus!</div>
                    <div className="text-sm font-700" style={{color:"var(--text)"}}>Deposit £{numAmount.toFixed(2)} → Play with £{(numAmount + bonus).toFixed(2)}</div>
                    <div className="text-xs mt-0.5" style={{color:"var(--text-3)"}}>New players only · Max bonus £30 · T&Cs apply</div>
                  </div>
                </div>
              )}

              {/* Card fields */}
              {method === 0 && (
                <div className="flex flex-col gap-3 p-4 rounded-xl" style={{background:"var(--surface2)",border:"1px solid var(--border)"}}>
                  <div className="text-xs font-800 uppercase tracking-wide" style={{color:"var(--text-2)"}}>Card Details</div>
                  <input className="input" placeholder="Card number" maxLength={19} autoComplete="cc-number"/>
                  <div className="grid grid-cols-2 gap-3">
                    <input className="input" placeholder="MM / YY" autoComplete="cc-exp"/>
                    <input className="input" placeholder="CVV" maxLength={3} type="password" autoComplete="cc-csc"/>
                  </div>
                  <input className="input" placeholder="Name on card" autoComplete="cc-name"/>
                </div>
              )}

              <button type="submit" className="btn btn-gold btn-lg w-full" style={{width:"100%",justifyContent:"center"}} disabled={loading}>
                <CreditCard size={18}/> {loading?"Processing…":`DEPOSIT £${isNaN(numAmount)?0:numAmount.toFixed(2)} NOW`}
              </button>
              <p className="text-xs text-center" style={{color:"var(--text-3)"}}>18+ · BeGambleAware.org · Deposit limits apply</p>
            </form>
          ) : (
            <div className="card p-8 flex flex-col items-center gap-5 text-center">
              <CheckCircle2 size={52} style={{color:"var(--green)"}}/>
              <div className="fredoka text-3xl sm:text-4xl" style={{color:"var(--text)"}}>Deposit Successful!</div>
              <p className="text-sm" style={{color:"var(--text-2)"}}>Your funds are in your account. Your welcome bonus has been applied!</p>
              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <Link href="/bingo" className="btn btn-pink btn-lg flex-1" style={{justifyContent:"center"}}>🎱 PLAY BINGO</Link>
                <Link href="/slots" className="btn btn-gold btn-lg flex-1" style={{justifyContent:"center"}}>🎰 PLAY SLOTS</Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer/>
    </div>
  );
}
