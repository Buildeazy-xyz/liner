"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

function LoginForm() {
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/bingo";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrUsername || !pass) { setError("Please fill in all fields."); return; }
    setError(""); setLoading(true);
    const result = await login(emailOrUsername, pass);
    setLoading(false);
    if (result.success) {
      router.push(redirect);
    } else {
      setError(result.error || "Login failed. Please try again.");
    }
  };

  return (
    <div style={{ width:"100%", maxWidth:440 }}>
      <div className="card p-6 sm:p-8">
        <div className="text-center mb-7">
          <div className="fredoka text-3xl mb-1" style={{color:"var(--text)"}}>Welcome Back!</div>
          <p className="text-sm" style={{color:"var(--text-2)"}}>Log in to your BetProHQ account</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl text-sm font-600" style={{background:"rgba(244,67,54,0.1)",border:"1px solid rgba(244,67,54,0.25)",color:"#ef9a9a"}}>{error}</div>
        )}

        {/* ✅ Proper form tag fixes the browser warning */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" autoComplete="on">
          <div>
            <label className="block text-xs font-800 mb-1.5 uppercase tracking-wide" style={{color:"var(--text-2)"}}>Email or Username</label>
            <input
              className="input" type="text" placeholder="Enter your email or username"
              autoComplete="username"
              value={emailOrUsername} onChange={e=>setEmailOrUsername(e.target.value)}/>
          </div>
          <div>
            <label className="block text-xs font-800 mb-1.5 uppercase tracking-wide" style={{color:"var(--text-2)"}}>Password</label>
            <div className="relative">
              <input
                className="input" type={show?"text":"password"} placeholder="Enter your password"
                autoComplete="current-password"
                value={pass} onChange={e=>setPass(e.target.value)} style={{paddingRight:40}}/>
              <button type="button" onClick={()=>setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{color:"var(--text-3)",background:"none",border:"none",cursor:"pointer"}}>
                {show?<EyeOff size={16}/>:<Eye size={16}/>}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer text-sm font-600" style={{color:"var(--text-2)"}}>
              <input type="checkbox" style={{accentColor:"var(--pink)"}} autoComplete="off"/>
              Remember me
            </label>
            <a href="#" className="text-sm font-700" style={{color:"var(--pink-light)"}}>Forgot Password?</a>
          </div>

          <button type="submit" className="btn btn-pink btn-lg w-full mt-1" style={{width:"100%",justifyContent:"center"}} disabled={loading}>
            {loading ? "Logging in…" : <><LogIn size={17}/>LOG IN</>}
          </button>

          <div className="relative flex items-center gap-3 my-1">
            <div className="flex-1 h-px" style={{background:"var(--border)"}}/>
            <span className="text-xs" style={{color:"var(--text-3)"}}>OR</span>
            <div className="flex-1 h-px" style={{background:"var(--border)"}}/>
          </div>

          <div className="text-center text-sm" style={{color:"var(--text-2)"}}>
            Don't have an account?{" "}
            <Link href="/register" className="font-800" style={{color:"var(--gold)"}}>Join Now — It's Free!</Link>
          </div>
        </form>
      </div>
      <p className="text-xs text-center mt-4" style={{color:"var(--text-3)"}}>18+ · BeGambleAware.org · T&Cs Apply</p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",background:"var(--bg)"}}>
      <Navbar/>
      <main className="flex-1 flex items-center justify-center p-4 py-12">
        <Suspense fallback={<div style={{color:"var(--text-2)"}}>Loading…</div>}>
          <LoginForm/>
        </Suspense>
      </main>
      <Footer/>
    </div>
  );
}
