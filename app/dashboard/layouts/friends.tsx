"use client";

import { Search } from "lucide-react";
import pepole1 from "../../assets/images/people1.png";
import pepole2 from "../../assets/images/people2.png";
import pepole3 from "../../assets/images/people3.png";
import Image from "next/image";
import YouMightLike from "./youMightLike";
interface Friend {
  id: number;
  name: string;
  title: string;
  avatar: any;
  isOnline?: boolean;
  lastSeen?: string;
}

export default function Friends() {
  const friends: Friend[] = [
    {
      id: 1,
      name: "Steve Jobs",
      title: "CEO of Apple",
      avatar: pepole1,
      lastSeen: "5 minute ago",
    },
    {
      id: 2,
      name: "Ryan Roslansky",
      title: "CEO of Linkedin",
      avatar: pepole3,
      isOnline: true,
    },
    {
      id: 3,
      name: "Dylan Field",
      title: "CEO of Figma",
      avatar: pepole1,
      isOnline: true,
    },
    {
      id: 4,
      name: "Steve Jobs",
      title: "CEO of Apple",
      avatar: pepole2,
      lastSeen: "5 minute ago",
    },
    {
      id: 5,
      name: "Ryan Roslansky",
      title: "CEO of Linkedin",
      avatar: pepole1,
      isOnline: true,
    },
    {
      id: 6,
      name: "Dylan Field",
      title: "CEO of Figma",
      avatar: pepole1,
      isOnline: true,
    },
    {
      id: 7,
      name: "Dylan Field",
      title: "CEO of Figma",
      avatar: pepole3,
      isOnline: true,
    },
    {
      id: 8,
      name: "Steve Jobs",
      title: "CEO of Apple",
      avatar: pepole2,
      lastSeen: "5 minute ago",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3">
      <YouMightLike />
      <div className="bg-white rounded-lg  p-6 max-w-sm">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-700">Your Friends</h2>
          <a
            href="#"
            className="text-blue-500 text-sm font-medium hover:text-blue-600"
          >
            See All
          </a>
        </div>

        {/* Search Box */}
        <div className="mb-6">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="input search text"
              className="w-full pl-10 pr-4 py-2.5 bg-gray-100 text-gray-700 placeholder-gray-400 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white transition text-sm"
            />
          </div>
        </div>

        {/* Friends List */}
        <div className="space-y-3">
          {friends.map((friend) => (
            <button
              key={friend.id}
              className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 cursor-pointer transition group"
            >
              {/* Left Content */}
              <div className="flex items-center gap-3 min-w-0">
                {/* Avatar */}
                <div className="relative shrink-0">
                  <div className="w-12 h-12  rounded-full flex items-center justify-center text-white font-bold text-sm">
                    <Image src={friend.avatar} alt="pepople" />
                  </div>
                  {/* Online Indicator */}
                  {friend.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
                  )}
                </div>

                {/* Friend Info */}
                <div className="min-w-0 text-left">
                  <h3 className="font-semibold text-gray-900 text-sm group-hover:text-gray-700 truncate">
                    {friend.name}
                  </h3>
                  <p className="text-gray-500 text-xs group-hover:text-gray-600 truncate">
                    {friend.title}
                  </p>
                </div>
              </div>

              {/* Right Content - Status */}
              {friend.lastSeen && (
                <span className="text-gray-500 text-xs whitespace-nowrap ml-2">
                  {friend.lastSeen}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
