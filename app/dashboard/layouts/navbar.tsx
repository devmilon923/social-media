"use client";

import { useState } from "react";
import {
  Search,
  Home,
  Users,
  Bell,
  Mail,
  ChevronDown,
  Menu,
} from "lucide-react";
import Image from "next/image";
import logo from "../../assets/images/logo.svg";
import Link from "next/link";
import { useAuth } from "@/app/contextAPi/AuthContext";
import { useSelector } from "react-redux";
export default function Navbar() {
  const [expandSearch, setExpandSearch] = useState(false);
  const user = useSelector((state: any) => state.userSlice.user);
  console.log(user);
  return (
    <>
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 mb-40 bg-white border-b border-gray-200 z-40">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between gap-4 sm:gap-8">
            {/* Logo */}
            <div className="shrink-0">
              <Link href={"/dashboard"}>
                <Image alt="logo" src={logo} width={150} height={40} />
              </Link>
            </div>

            {/* Search Box - Desktop */}
            <div className="hidden md:flex flex-1 max-w-md">
              <div className="relative w-full">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="input search text"
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 text-gray-700 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white transition"
                />
              </div>
            </div>

            {/* Search Icon - Mobile */}
            <button
              onClick={() => setExpandSearch(!expandSearch)}
              className="md:hidden p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition text-gray-700"
            >
              <Search size={24} />
            </button>

            {/* Right Icons - Desktop Only */}
            <div className="hidden md:flex items-center gap-2 lg:gap-4">
              {/* Home Icon */}
              <button className="p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition text-gray-700">
                <Home size={24} />
              </button>

              {/* Users Icon */}
              <button className="p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition text-gray-700">
                <Users size={24} />
              </button>

              {/* Notifications Icon */}
              <button className="relative p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition text-gray-700">
                <Bell size={24} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
              </button>

              {/* Messages Icon */}
              <button className="relative p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition text-gray-700">
                <Mail size={24} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
              </button>

              {/* Profile Dropdown */}
              <button className="flex cursor-pointer items-center gap-2 pl-4 border-l border-gray-200 hover:opacity-75 transition">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-sm font-semibold text-gray-700">
                  DF
                </div>
                <span className="text-sm font-medium text-gray-700 hidden lg:block">
                  {user?.name}
                </span>
                <ChevronDown size={15} />
              </button>
            </div>
          </div>

          {/* Mobile Search Expanded */}
          {expandSearch && (
            <div className="md:hidden mt-3">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="input search text"
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 text-gray-700 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white transition"
                  autoFocus
                />
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Bottom Navigation - Mobile Only */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-40">
        <div className="flex items-center justify-around">
          {/* Home Icon */}
          <button className="flex-1 flex justify-center p-4 cursor-pointer hover:bg-gray-100 transition text-gray-700">
            <Home size={24} />
          </button>

          {/* Users Icon */}
          <button className="flex-1 flex justify-center p-4 cursor-pointer hover:bg-gray-100 transition text-gray-700">
            <Users size={24} />
          </button>

          {/* Notifications Icon */}
          <button className="relative flex-1 flex justify-center p-4 cursor-pointer hover:bg-gray-100 transition text-gray-700">
            <Bell size={24} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full"></span>
          </button>

          {/* Messages Icon */}
          <button className="relative flex-1 flex justify-center p-4 cursor-pointer hover:bg-gray-100 transition text-gray-700">
            <Mail size={24} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full"></span>
          </button>

          {/* More Menu */}
          <button className="flex-1 flex justify-center p-4 cursor-pointer hover:bg-gray-100 transition text-gray-700">
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Content Spacer - Mobile */}
      <div className="md:hidden h-16"></div>
    </>
  );
}
