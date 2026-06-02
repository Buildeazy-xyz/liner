"use client";
import Link from "next/link";
const payments=["VISA","Mastercard","PayPal","Paysafecard","NETELLER","Skrill"];
const links=[{l:"About Us",h:"/"},{l:"Responsible Gambling",h:"/"},{l:"Privacy Policy",h:"/"},{l:"Terms & Conditions",h:"/"},{l:"Cookie Policy",h:"/"},{l:"Contact Us",h:"/"}];
export default function Footer(){
  return(
    <footer style={{background:"var(--bg)",borderTop:"1px solid var(--border)"}}>
      <div className="py-5" style={{borderBottom:"1px solid var(--border)"}}>
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {payments.map(p=>(
              <div key={p} className="px-3 py-2 rounded-lg font-800 text-xs" style={{background:"var(--surface2)",color:"var(--text-2)",border:"1px solid var(--border)"}}>{p}</div>
            ))}
            <div className="px-3 py-2 rounded-lg font-800 text-xs" style={{background:"var(--surface2)",color:"var(--text-2)",border:"1px solid var(--border)"}}>BeGambleAware.org</div>
            <div className="w-7 h-7 rounded-full flex items-center justify-center font-900 text-xs" style={{background:"var(--red)",color:"#fff"}}>18+</div>
            <div className="px-3 py-2 rounded-lg font-800 text-xs" style={{background:"var(--surface2)",color:"var(--text-2)",border:"1px solid var(--border)"}}>GAMSTOP</div>
          </div>
        </div>
      </div>
      <div className="py-4" style={{borderBottom:"1px solid var(--border)"}}>
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {links.map(({l,h},i)=>(
              <span key={l} className="flex items-center gap-4">
                <Link href={h} className="text-xs font-600 transition-colors" style={{color:"var(--text-3)"}}>{l}</Link>
                {i<links.length-1&&<span style={{color:"var(--border2)",fontSize:10}}>|</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="py-5">
        <div className="container text-center">
          <p className="text-xs leading-relaxed max-w-2xl mx-auto mb-2" style={{color:"var(--text-3)"}}>
            BetProHQ is operated by BetProHQ Limited. Licensed and regulated by the UK Gambling Commission. Gambling is only legal for those 18+. Please gamble responsibly.
            Visit <a href="#" style={{color:"var(--pink-light)"}}>BeGambleAware.org</a> or call 0808 8020 133.
          </p>
          <p className="text-xs" style={{color:"var(--text-3)"}}>© 2025 BetProHQ Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
