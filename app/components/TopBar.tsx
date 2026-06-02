"use client";
import { useState } from "react";
import Link from "next/link";
import { HelpCircle, Gift, Users, LogOut, Wallet } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

export default function TopBar() {
  const { user, logout } = useAuth();
  return (
    <div className="topbar-desktop hidden lg:block w-full" style={{background:"var(--bg)",borderBottom:"1px solid var(--border)"}}>
      <div className="container">
        <div className="flex items-center justify-between h-11">
          <div className="flex items-center gap-5">
            {[{icon:HelpCircle,label:"Help",href:"/"},{icon:Gift,label:"Promotions",href:"/promotions"},{icon:Users,label:"Winners",href:"/winners"}].map(({icon:Icon,label,href})=>(
              <Link key={label} href={href} className="flex items-center gap-1.5 text-xs font-700" style={{color:"var(--text-3)"}}>
                <Icon size={12}/> {label}
              </Link>
            ))}
          </div>
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{background:"var(--surface2)",border:"1px solid var(--border)"}}>
                <Wallet size={13} style={{color:"var(--gold)"}}/>
                <span className="text-xs font-800" style={{color:"var(--text)"}}>£{Number(user.balance).toFixed(2)}</span>
                {user.bonusBalance > 0 && <span className="text-xs font-700" style={{color:"var(--pink-light)"}}>+£{Number(user.bonusBalance).toFixed(2)}</span>}
              </div>
              <span className="text-xs font-700" style={{color:"var(--text-2)"}}>Hi, {user.firstName || user.username}!</span>
              <Link href="/deposit" className="btn btn-gold btn-sm" style={{fontSize:11,padding:"6px 14px"}}>DEPOSIT</Link>
              <button onClick={logout} className="flex items-center gap-1 text-xs font-700" style={{background:"none",border:"none",cursor:"pointer",color:"var(--text-3)"}}>
                <LogOut size={12}/> Logout
              </button>
            </div>
          ) : (
            <GuestLoginForm/>
          )}
        </div>
      </div>
    </div>
  );
}

function GuestLoginForm() {
  const [u,setU]=useState("");
  const [p,setP]=useState("");
  const [err,setErr]=useState("");
  const { login } = useAuth();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!u||!p) return;
    const r = await login(u,p);
    if (!r.success) setErr(r.error||"Failed");
  };
  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2" autoComplete="on">
      {err && <span className="text-xs" style={{color:"#ef9a9a"}}>{err}</span>}
      <input className="input" style={{width:150,padding:"5px 10px",fontSize:12}} placeholder="Username or Email" value={u} onChange={e=>setU(e.target.value)} autoComplete="username"/>
      <input className="input" type="password" style={{width:125,padding:"5px 10px",fontSize:12}} placeholder="Password" value={p} onChange={e=>setP(e.target.value)} autoComplete="current-password"/>
      <button type="submit" className="btn btn-surface btn-sm" style={{fontSize:11,padding:"5px 12px"}}>LOG IN</button>
      <Link href="/register" className="btn btn-gold btn-sm" style={{fontSize:11,padding:"5px 12px"}}>JOIN NOW</Link>
    </form>
  );
}
