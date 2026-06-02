"use client";
import { useState } from "react";
import { CreditCard, CheckCircle2 } from "lucide-react";

const methods = [
  { label: "Debit Card",    emoji: "💳", desc: "Instant · All major cards" },
  { label: "PayPal",        emoji: "🅿️", desc: "Instant · Secure checkout" },
  { label: "Bank Transfer", emoji: "🏦", desc: "1-3 business days" },
  { label: "Paysafecard",   emoji: "🎫", desc: "Prepaid voucher" },
  { label: "Skrill",        emoji: "💸", desc: "E-wallet · Instant" },
  { label: "Neteller",      emoji: "🔐", desc: "E-wallet · Instant" },
];

const amounts = ["£10", "£20", "£50", "£100", "£200"];

export default function DepositSection() {
  const [selectedMethod, setSelectedMethod] = useState(0);
  const [selectedAmount, setSelectedAmount] = useState("£20");
  const [custom, setCustom] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section id="deposit" className="py-12" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}>
      <div className="container" style={{ maxWidth: "640px" }}>
        <div className="text-center mb-8">
          <span className="section-label">Banking</span>
          <h2 className="fredoka text-4xl mb-2" style={{ color: "var(--text)" }}>Deposit Funds</h2>
          <p className="text-sm" style={{ color: "var(--text-2)" }}>All deposits are encrypted and secure 🔒</p>
        </div>

        {!done ? (
          <div className="card p-6 flex flex-col gap-6">
            {/* Payment methods */}
            <div>
              <div className="text-xs font-800 mb-3 uppercase tracking-wider" style={{ color: "var(--text-2)" }}>Select Payment Method</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {methods.map((m, i) => (
                  <button key={i} onClick={() => setSelectedMethod(i)}
                    className="flex items-center gap-2.5 p-3 rounded-xl transition-all text-left"
                    style={{
                      background: selectedMethod === i ? "var(--pink-dim)" : "var(--surface2)",
                      border: `1px solid ${selectedMethod === i ? "var(--pink)" : "var(--border)"}`,
                    }}>
                    <span className="text-xl">{m.emoji}</span>
                    <div>
                      <div className="text-xs font-800" style={{ color: "var(--text)" }}>{m.label}</div>
                      <div className="text-xs" style={{ color: "var(--text-3)" }}>{m.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Amount selector */}
            <div>
              <div className="text-xs font-800 mb-3 uppercase tracking-wider" style={{ color: "var(--text-2)" }}>Select Amount</div>
              <div className="flex flex-wrap gap-2 mb-3">
                {amounts.map(a => (
                  <button key={a} onClick={() => { setSelectedAmount(a); setCustom(""); }}
                    className="btn btn-sm transition-all"
                    style={{
                      background: selectedAmount === a ? "var(--grad-pink)" : "var(--surface2)",
                      color: selectedAmount === a ? "#fff" : "var(--text-2)",
                      border: selectedAmount === a ? "none" : "1px solid var(--border)",
                      boxShadow: selectedAmount === a ? "0 4px 14px rgba(233,30,140,0.4)" : "none",
                    }}>
                    {a}
                  </button>
                ))}
              </div>
              <input className="input" placeholder="Or enter custom amount (£)" value={custom}
                onChange={e => { setCustom(e.target.value); setSelectedAmount(""); }} />
            </div>

            {/* Bonus notice */}
            <div className="p-4 rounded-xl flex items-start gap-3"
              style={{ background: "var(--gold-dim)", border: "1px solid rgba(245,197,24,0.25)" }}>
              <span className="text-xl flex-shrink-0">🎁</span>
              <div>
                <div className="font-800 text-sm mb-0.5" style={{ color: "var(--gold)" }}>Welcome Bonus Active!</div>
                <div className="text-xs" style={{ color: "var(--text-2)" }}>
                  Deposit {selectedAmount || `£${custom || "10"}`} and play with {
                    selectedAmount === "£10" ? "£40" :
                    selectedAmount === "£20" ? "£80" :
                    selectedAmount === "£50" ? "£200" :
                    "your bonus amount"
                  }. New players only. T&Cs apply.
                </div>
              </div>
            </div>

            <button className="btn btn-gold btn-lg w-full" style={{ width:"100%", justifyContent:"center" }}
              onClick={() => setDone(true)}>
              <CreditCard size={18} /> DEPOSIT NOW
            </button>
            <p className="text-xs text-center" style={{ color: "var(--text-3)" }}>
              18+ · BeGambleAware.org · Deposit limits apply · GamStop registered
            </p>
          </div>
        ) : (
          <div className="card p-8 flex flex-col items-center gap-4 text-center">
            <CheckCircle2 size={52} style={{ color: "var(--green)" }} />
            <h3 className="fredoka text-3xl" style={{ color: "var(--text)" }}>Deposit Successful!</h3>
            <p className="text-sm" style={{ color: "var(--text-2)" }}>
              Your funds have been added to your account. Your welcome bonus has been applied!
            </p>
            <a href="#bingo" className="btn btn-pink btn-lg mt-2">PLAY BINGO NOW 🎱</a>
          </div>
        )}
      </div>
    </section>
  );
}
