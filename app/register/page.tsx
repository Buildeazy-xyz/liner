"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Check, ChevronRight, Upload } from "lucide-react";

const steps = ["Account","Personal","Verify","Complete"];

export default function RegisterPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ email:"", username:"", password:"", confirmPassword:"", dob:"", firstName:"", lastName:"", address:"", city:"", postcode:"", terms:false, age:false });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const set = (k: string, v: string | boolean) => setForm(f => ({ ...f, [k]: v }));

  const next = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setError("");

    if (step === 0) {
      if (!form.email || !form.username || !form.password) { setError("Please fill in all fields."); return; }
      if (form.password.length < 8) { setError("Password must be at least 8 characters."); return; }
      if (form.password !== form.confirmPassword) { setError("Passwords do not match."); return; }
    }
    if (step === 1) {
      if (!form.firstName || !form.lastName || !form.dob) { setError("Please fill in all required fields."); return; }
    }
    if (step === 2) {
      if (!form.age) { setError("Please confirm you are 18 or older."); return; }
      if (!form.terms) { setError("Please accept the Terms & Conditions."); return; }

      setLoading(true);
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: form.email,
            username: form.username,
            password: form.password,
            firstName: form.firstName,
            lastName: form.lastName,
            dob: form.dob,
            address: form.address,
            city: form.city,
            postcode: form.postcode,
          }),
        });
        const json = await res.json();
        if (!json.success) {
          setError(json.error || "Registration failed. Please try again.");
          setLoading(false);
          return;
        }
      } catch {
        setError("Network error. Please check your connection and try again.");
        setLoading(false);
        return;
      }
      setLoading(false);
    }
    if (step === 3) { router.push("/deposit"); return; }
    setStep(s => s + 1);
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column", background:"var(--bg)" }}>
      <Navbar/>
      <main className="flex-1 p-4 py-8">
        <div style={{ width:"100%", maxWidth:520, margin:"0 auto" }}>
          <div className="text-center mb-6">
            <div className="fredoka text-3xl sm:text-4xl mb-1" style={{color:"var(--text)"}}>Join BetProHQ</div>
            <p className="text-sm" style={{color:"var(--text-2)"}}>Create your account and claim your welcome bonus!</p>
          </div>

          {/* Step indicators */}
          <div className="flex items-center justify-center gap-1 sm:gap-2 mb-6 overflow-x-auto pb-1">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                <div className="flex flex-col items-center gap-1">
                  <div className={`step-dot ${i<step?"done":i===step?"active":"inactive"}`}>
                    {i < step ? <Check size={13}/> : i + 1}
                  </div>
                  <span className="text-xs font-700 hidden sm:block" style={{color:i<=step?"var(--text-2)":"var(--text-3)"}}>{s}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-6 sm:w-8 h-px mb-0 sm:mb-4" style={{background:i<step?"var(--green)":"var(--border2)"}}/>
                )}
              </div>
            ))}
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl text-sm font-600" style={{background:"rgba(244,67,54,0.1)",border:"1px solid rgba(244,67,54,0.25)",color:"#ef9a9a"}}>{error}</div>
          )}

          <div className="card p-5 sm:p-6">
            {/* ✅ All steps wrapped in form to fix browser warning */}
            <form onSubmit={next} autoComplete="on">
              {step === 0 && (
                <div className="flex flex-col gap-4">
                  <h3 className="font-900 text-lg" style={{color:"var(--text)"}}>Create your account</h3>
                  <div>
                    <label className="block text-xs font-800 mb-1.5 uppercase tracking-wide" style={{color:"var(--text-2)"}}>Email Address</label>
                    <input className="input" type="email" placeholder="you@example.com" autoComplete="email" value={form.email} onChange={e=>set("email",e.target.value)}/>
                  </div>
                  <div>
                    <label className="block text-xs font-800 mb-1.5 uppercase tracking-wide" style={{color:"var(--text-2)"}}>Username</label>
                    <input className="input" type="text" placeholder="Choose a username" autoComplete="username" value={form.username} onChange={e=>set("username",e.target.value)}/>
                  </div>
                  <div>
                    <label className="block text-xs font-800 mb-1.5 uppercase tracking-wide" style={{color:"var(--text-2)"}}>Password</label>
                    <input className="input" type="password" placeholder="Min. 8 characters" autoComplete="new-password" value={form.password} onChange={e=>set("password",e.target.value)}/>
                  </div>
                  <div>
                    <label className="block text-xs font-800 mb-1.5 uppercase tracking-wide" style={{color:"var(--text-2)"}}>Confirm Password</label>
                    <input className="input" type="password" placeholder="Repeat your password" autoComplete="new-password" value={form.confirmPassword} onChange={e=>set("confirmPassword",e.target.value)}/>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="flex flex-col gap-4">
                  <h3 className="font-900 text-lg" style={{color:"var(--text)"}}>Personal Details</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-800 mb-1.5 uppercase tracking-wide" style={{color:"var(--text-2)"}}>First Name</label>
                      <input className="input" type="text" placeholder="First name" autoComplete="given-name" value={form.firstName} onChange={e=>set("firstName",e.target.value)}/>
                    </div>
                    <div>
                      <label className="block text-xs font-800 mb-1.5 uppercase tracking-wide" style={{color:"var(--text-2)"}}>Last Name</label>
                      <input className="input" type="text" placeholder="Last name" autoComplete="family-name" value={form.lastName} onChange={e=>set("lastName",e.target.value)}/>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-800 mb-1.5 uppercase tracking-wide" style={{color:"var(--text-2)"}}>Date of Birth</label>
                    <input className="input" type="date" autoComplete="bday" value={form.dob} onChange={e=>set("dob",e.target.value)}/>
                  </div>
                  <div>
                    <label className="block text-xs font-800 mb-1.5 uppercase tracking-wide" style={{color:"var(--text-2)"}}>Street Address</label>
                    <input className="input" type="text" placeholder="Your full address" autoComplete="street-address" value={form.address} onChange={e=>set("address",e.target.value)}/>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-800 mb-1.5 uppercase tracking-wide" style={{color:"var(--text-2)"}}>City</label>
                      <input className="input" type="text" placeholder="City" autoComplete="address-level2" value={form.city} onChange={e=>set("city",e.target.value)}/>
                    </div>
                    <div>
                      <label className="block text-xs font-800 mb-1.5 uppercase tracking-wide" style={{color:"var(--text-2)"}}>Postcode</label>
                      <input className="input" type="text" placeholder="Postcode" autoComplete="postal-code" value={form.postcode} onChange={e=>set("postcode",e.target.value)}/>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="flex flex-col gap-4">
                  <h3 className="font-900 text-lg" style={{color:"var(--text)"}}>Identity Verification</h3>
                  <p className="text-sm" style={{color:"var(--text-2)"}}>UK regulations require ID verification. Upload one document:</p>
                  {[["Passport","📘","Photo page clearly visible"],["Driving Licence","🪪","Both sides if applicable"],["National ID Card","🆔","Front and back"]].map(([l,e,d])=>(
                    <label key={l} className="flex items-center gap-3 p-4 rounded-xl cursor-pointer" style={{background:"var(--surface2)",border:"1px solid var(--border2)"}}>
                      <span className="text-2xl">{e}</span>
                      <div className="flex-1">
                        <div className="font-800 text-sm" style={{color:"var(--text)"}}>{l}</div>
                        <div className="text-xs" style={{color:"var(--text-3)"}}>{d}</div>
                      </div>
                      <Upload size={16} style={{color:"var(--text-3)"}}/>
                      <input type="file" className="hidden" accept="image/*,.pdf"/>
                    </label>
                  ))}
                  <label className="flex items-start gap-2.5 cursor-pointer p-3 rounded-xl" style={{background:"var(--surface2)"}}>
                    <input type="checkbox" checked={form.age} onChange={e=>set("age",e.target.checked)} style={{accentColor:"var(--pink)",marginTop:2,flexShrink:0}}/>
                    <span className="text-sm font-600" style={{color:"var(--text-2)"}}>I confirm I am 18 years of age or older</span>
                  </label>
                  <label className="flex items-start gap-2.5 cursor-pointer p-3 rounded-xl" style={{background:"var(--surface2)"}}>
                    <input type="checkbox" checked={form.terms} onChange={e=>set("terms",e.target.checked)} style={{accentColor:"var(--pink)",marginTop:2,flexShrink:0}}/>
                    <span className="text-sm font-600" style={{color:"var(--text-2)"}}>I agree to the <a href="#" style={{color:"var(--pink-light)"}}>Terms & Conditions</a> and <a href="#" style={{color:"var(--pink-light)"}}>Privacy Policy</a></span>
                  </label>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col items-center gap-4 py-4 text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl" style={{background:"var(--green-dim)",border:"2px solid var(--green)"}}>🎉</div>
                  <div className="fredoka text-3xl" style={{color:"var(--gold)"}}>You're registered!</div>
                  <div className="p-4 rounded-xl w-full" style={{background:"rgba(76,175,80,0.1)",border:"1px solid rgba(76,175,80,0.25)"}}>
                    <div className="font-800 text-sm mb-1" style={{color:"var(--green)"}}>📧 Check Your Email</div>
                    <p className="text-sm" style={{color:"var(--text-2)"}}>We sent a verification link to <strong style={{color:"var(--text)"}}>{form.email}</strong>. Click it to activate your account!</p>
                  </div>
                </div>
              )}

              {/* Nav buttons */}
              <div className={`flex gap-3 mt-6 ${step===3?"flex-col":""}`}>
                {step > 0 && step < 3 && (
                  <button type="button" className="btn btn-outline flex-1" onClick={() => setStep(s => s - 1)}>← Back</button>
                )}
                <button type="submit" className="btn btn-gold flex-1" style={{justifyContent:"center"}} disabled={loading}>
                  {loading ? "Creating account…" : step === 3 ? "Make a Deposit →" : step === 2 ? "Complete Registration" : <>Continue <ChevronRight size={16}/></>}
                </button>
              </div>
              {step === 3 && (
                <Link href="/login" className="text-sm font-700 text-center mt-3 block" style={{color:"var(--pink-light)"}}>Go to Login →</Link>
              )}
            </form>
          </div>

          <p className="text-xs text-center mt-4" style={{color:"var(--text-3)"}}>
            Already have an account?{" "}
            <Link href="/login" style={{color:"var(--pink-light)",fontWeight:700}}>Log In</Link>
          </p>
        </div>
      </main>
      <Footer/>
    </div>
  );
}
