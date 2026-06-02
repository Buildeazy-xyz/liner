import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import TickerBar from "./components/TickerBar";
import Sidebar from "./components/Sidebar";
import HeroBanner from "./components/HeroBanner";
import WinnersPanel from "./components/WinnersPanel";
import BingoRooms from "./components/BingoRooms";
import DailyJackpot from "./components/DailyJackpot";
import FeaturedSlots from "./components/FeaturedSlots";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column" }}>
      <div className="topbar-desktop"><TopBar/></div>
      <Navbar/>
      <TickerBar/>
      <div className="flex flex-1">
        <div className="sidebar-desktop"><Sidebar/></div>
        <main className="flex-1 min-w-0 p-3 sm:p-4 lg:p-5" style={{ background:"var(--bg2)" }}>
          <div className="flex flex-col gap-4" style={{ maxWidth:1040 }}>
            {/* Hero + Winners */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 min-w-0"><HeroBanner/></div>
              <div className="w-full lg:w-60 flex-shrink-0"><WinnersPanel/></div>
            </div>
            {/* Bingo Rooms + Jackpot */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 min-w-0"><BingoRooms/></div>
              <div className="w-full lg:w-56 flex-shrink-0"><DailyJackpot/></div>
            </div>
            {/* Slots */}
            <FeaturedSlots/>
          </div>
        </main>
      </div>
      <Footer/>
    </div>
  );
}
