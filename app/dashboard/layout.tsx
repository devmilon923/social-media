import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import Navbar from "./layouts/navbar";
import Explore from "./layouts/explore";
import Friends from "./layouts/friends";
import SuggestedPeople from "./layouts/suggested";

export const metadata: Metadata = {
  title: "Feed",
  description: "This is an feed sections",
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <div className="grid grid-cols-8 gap-4 max-w-[1320px] mx-auto px-4 sm:px-6">
        <div className="col-span-2 h-screen overflow-y-scroll custom-scrollbar space-y-3 lg:pt-20 hidden lg:block">
          <Explore />
          <SuggestedPeople />
        </div>

        <div className="lg:col-span-4 pt-4 md:pt-20 col-span-8 h-screen overflow-y-scroll custom-scrollbar space-y-3 pb-32">
          {children}
        </div>

        <div className="col-span-2 h-screen overflow-y-scroll custom-scrollbar lg:pt-20 hidden lg:block">
          <Friends />
        </div>
      </div>
    </>
  );
}
