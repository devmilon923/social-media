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
  LogOut,
} from "lucide-react";
import Image from "next/image";
import logo from "../../assets/images/logo.svg";
import Link from "next/link";
import { useAuth } from "@/app/contextAPi/AuthContext";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { removeToken } from "@/app/redux/userSlice";

export default function Navbar() {
  const router = useRouter();
  const [expandSearch, setExpandSearch] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showMobileProfileDropdown, setShowMobileProfileDropdown] =
    useState(false);
  const user = useSelector((state: any) => state.userSlice.user);
  const dispatch = useDispatch();
  const handleLogout = () => {
    // Add your logout logic here
    console.log("Logging out...");
    dispatch(removeToken());
    // dispatch(authApi.util.resetApiState());
    localStorage.removeItem("auth");
    router.push("/");
  };

  return (
    <>
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 mb-40 bg-white dark:bg-[#112032] dark:border-none border-b border-gray-200 z-40">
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
                  className="w-full pl-10 pr-4 py-2 dark:bg-gray-800 bg-gray-100 text-gray-700 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#244a79] focus:bg-gray-200 transition"
                />
              </div>
            </div>

            {/* Search Icon - Mobile */}
            <button
              onClick={() => setExpandSearch(!expandSearch)}
              className="md:hidden p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition text-gray-700 "
            >
              <Search className="" size={24} />
            </button>

            {/* Right Icons - Desktop Only */}
            <div className="hidden md:flex items-center gap-2 lg:gap-4">
              {/* Home Icon */}
              <button className="p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition text-gray-700 dark:text-gray-400">
                <Home size={24} />
              </button>

              {/* Users Icon */}
              <button className="p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition text-gray-700 dark:text-gray-400">
                <Users size={24} />
              </button>

              {/* Notifications Icon */}
              <button className="relative p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition text-gray-700 dark:text-gray-400">
                <Bell size={24} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
              </button>

              {/* Messages Icon */}
              <button className="relative p-2 cursor-pointer hover:bg-gray-100 rounded-lg transition text-gray-700 dark:text-gray-400">
                <Mail size={24} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
              </button>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  className="flex cursor-pointer items-center gap-2 pl-4 border-l border-gray-200 hover:opacity-75 transition"
                >
                  <Image
                    src={`${process.env.NEXT_PUBLIC_imageURL}${user.image}`}
                    alt={user.name}
                    width={48}
                    height={48}
                    className="w-8 h-8 object-cover rounded-full flex items-center justify-center text-sm font-semibold text-gray-700 "
                  />

                  <span className="text-sm font-medium dark:text-gray-400 text-gray-700 hidden lg:block">
                    {user?.name}
                  </span>
                  <ChevronDown size={15} />
                </button>

                {/* Dropdown Menu */}
                {showProfileDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:border-[#244a79] dark:bg-[#112032] border border-gray-200 rounded-lg shadow-lg z-50">
                    <div className="p-4 border-b dark:border-[#244a79] border-gray-100">
                      <p className="text-sm font-medium text-gray-700">
                        {user?.name}
                      </p>
                      <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        handleLogout();
                        setShowProfileDropdown(false);
                      }}
                      className="w-full cursor-pointer flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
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
      <nav className="fixed bottom-0 left-0 right-0 dark:bg-[#112032] bg-white border-t border-gray-200 dark:border-none md:hidden z-40">
        <div className="flex items-center justify-around">
          {/* Home Icon */}
          <button className="flex-1 flex justify-center p-4 cursor-pointer hover:bg-gray-100 transition dark:text-gray-300 text-gray-700">
            <Home size={24} />
          </button>

          {/* Users Icon */}
          <button className="flex-1 flex justify-center p-4 cursor-pointer hover:bg-gray-100 transition dark:text-gray-300 text-gray-700">
            <Users size={24} />
          </button>

          {/* Notifications Icon */}
          <button className="relative flex-1 flex justify-center p-4 cursor-pointer hover:bg-gray-100 dark:text-gray-300 transition text-gray-700">
            <Bell size={24} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full"></span>
          </button>

          {/* Messages Icon */}
          <button className="relative dark:text-gray-300 flex-1 flex justify-center p-4 cursor-pointer hover:bg-gray-100 transition text-gray-700">
            <Mail size={24} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full"></span>
          </button>

          {/* Profile Menu - Mobile */}
          <div className="relative flex-1 flex justify-center">
            <button
              onClick={() =>
                setShowMobileProfileDropdown(!showMobileProfileDropdown)
              }
              className="p-4 cursor-pointer hover:bg-gray-100 transition text-gray-700"
            >
              <Image
                src={`${process.env.NEXT_PUBLIC_imageURL}${user.image}`}
                alt={user.name}
                width={24}
                height={24}
                className="w-6 h-6 rounded-full"
              />
            </button>

            {/* Mobile Profile Dropdown */}
            {showMobileProfileDropdown && (
              <div className="absolute bottom-20 right-0 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                <div className="p-4 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-700">
                    {user?.name}
                  </p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setShowMobileProfileDropdown(false);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Content Spacer - Mobile */}
      <div className="md:hidden h-16"></div>
    </>
  );
}
