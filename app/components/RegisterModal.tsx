"use client";
import { useState } from "react";
import { Check, ChevronRight, X } from "lucide-react";

const steps = ["Account", "Personal Details", "Verify", "Done"];

export default function RegisterSection() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ email:"", username:"", password:"", dob:"", firstName:"", lastName:"", address:"", postcode:"", terms:false });

  const set = (k: string, v: string | boolean) => setForm(f => ({ ...f, [k]: v }));

  return (
    <section id="register" className="py-12 px-4" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div style={{ maxWidth: "560px", margin: "0 auto" }}>
        <div className="text-center mb-8">
          <span className="section-label">New Player</span>
          <h2 className="fredoka text-4xl mb-2" style={{ color: "var(--text)" }}>Join BetProHQ</h2>
          <p className="text-sm" style={{ color: "var(--text-2)" }}>Create your free account and claim your welcome bonus</p>
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="flex flex-col items-center gap-1">
                <div className={`step-dot ${i < step ? "done" : i === step ? "active" : "inactive"}`}>
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span className="text-xs font-700 hidden sm:block" style={{ color: i <= step ? "var(--text-2)" : "var(--text-3)" }}>{s}</span>
              </div>
              {i < steps.length - 1 && (
                <div className="w-8 h-px mb-4" style={{ background: i < step ? "var(--green)" : "var(--border2)" }} />
              )}
            </div>
          ))}
        </div>

        {/* Step forms */}
        <div className="card p-6">
          {step === 0 && (
            <div className="flex flex-col gap-4">
              <h3 className="font-800 text-lg" style={{ color: "var(--text)" }}>Create your account</h3>
              <div>
                <label className="block text-xs font-700 mb-1.5" style={{ color: "var(--text-2)" }}>Email Address</label>
                <input className="input" type="email" placeholder="you@example.com" value={form.email} onChange={e => set("email", e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-700 mb-1.5" style={{ color: "var(--text-2)" }}>Username</label>
                <input className="input" placeholder="Choose a username" value={form.username} onChange={e => set("username", e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-700 mb-1.5" style={{ color: "var(--text-2)" }}>Password</label>
                <input className="input" type="password" placeholder="Min. 8 characters" value={form.password} onChange={e => set("password", e.target.value)} />
              </div>
              <button className="btn btn-gold btn-lg w-full mt-2" style={{ width:"100%", justifyContent:"center" }} onClick={() => setStep(1)}>
                Continue <ChevronRight size={18} />
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-4">
              <h3 className="font-800 text-lg" style={{ color: "var(--text)" }}>Personal Details</h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-700 mb-1.5" style={{ color: "var(--text-2)" }}>First Name</label>
                  <input className="input" placeholder="First name" value={form.firstName} onChange={e => set("firstName", e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-700 mb-1.5" style={{ color: "var(--text-2)" }}>Last Name</label>
                  <input className="input" placeholder="Last name" value={form.lastName} onChange={e => set("lastName", e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-700 mb-1.5" style={{ color: "var(--text-2)" }}>Date of Birth</label>
                <input className="input" type="date" value={form.dob} onChange={e => set("dob", e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-700 mb-1.5" style={{ color: "var(--text-2)" }}>Address</label>
                <input className="input" placeholder="Street address" value={form.address} onChange={e => set("address", e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-700 mb-1.5" style={{ color: "var(--text-2)" }}>Postcode</label>
                <input className="input" placeholder="Postcode" value={form.postcode} onChange={e => set("postcode", e.target.value)} />
              </div>
              <div className="flex gap-3 mt-2">
                <button className="btn btn-outline flex-1" onClick={() => setStep(0)}>Back</button>
                <button className="btn btn-gold flex-1" onClick={() => setStep(2)}>Continue <ChevronRight size={16} /></button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4">
              <h3 className="font-800 text-lg" style={{ color: "var(--text)" }}>Verify Identity</h3>
              <p className="text-sm" style={{ color: "var(--text-2)" }}>UK regulations require identity verification. Please upload one of the following:</p>
              {[["Passport", "📘"], ["Driving Licence", "🪪"], ["National ID", "🆔"]].map(([label, emoji]) => (
                <div key={label} className="flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all"
                  style={{ background: "var(--surface2)", border: "1px solid var(--border2)" }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--pink)")}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border2)")}>
                  <span className="text-2xl">{emoji}</span>
                  <div>
                    <div className="font-800 text-sm" style={{ color: "var(--text)" }}>{label}</div>
                    <div className="text-xs" style={{ color: "var(--text-3)" }}>Click to upload</div>
                  </div>
                </div>
              ))}
              <label className="flex items-start gap-2 cursor-pointer mt-2">
                <input type="checkbox" checked={form.terms} onChange={e => set("terms", e.target.checked)}
                  style={{ accentColor: "var(--pink)", marginTop: "2px", flexShrink: 0 }} />
                <span className="text-xs" style={{ color: "var(--text-2)" }}>
                  I confirm I am 18+ and agree to the <a href="#" style={{ color: "var(--pink-light)" }}>Terms & Conditions</a> and <a href="#" style={{ color: "var(--pink-light)" }}>Privacy Policy</a>
                </span>
              </label>
              <div className="flex gap-3 mt-2">
                <button className="btn btn-outline flex-1" onClick={() => setStep(1)}>Back</button>
                <button className="btn btn-gold flex-1" onClick={() => setStep(3)}>Complete <Check size={16} /></button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col items-center gap-4 py-4 text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                style={{ background: "var(--green-dim)", border: "2px solid var(--green)" }}>
                🎉
              </div>
              <h3 className="fredoka text-3xl" style={{ color: "var(--gold)" }}>Welcome to BetProHQ!</h3>
              <p className="text-sm max-w-xs" style={{ color: "var(--text-2)" }}>
                Your account is ready. Make your first deposit and we'll match it up to £40!
              </p>
              <a href="#deposit" className="btn btn-gold btn-lg mt-2">
                MAKE A DEPOSIT
              </a>
              <a href="#bingo" className="text-sm font-700" style={{ color: "var(--pink-light)" }}>Skip for now →</a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
