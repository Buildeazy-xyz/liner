import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/AuthContext";
import MobileNav from "./components/MobileNav";

export const metadata: Metadata = {
  title: "BetProHQ Bingo — Play Bingo Online | Win Big Today",
  description: "Play bingo online at BetProHQ. 90-ball, 75-ball, jackpot rooms and more. New players: Deposit £10, Play with £40. 18+ T&Cs Apply.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
          <MobileNav />
        </AuthProvider>
      </body>
    </html>
  );
}
