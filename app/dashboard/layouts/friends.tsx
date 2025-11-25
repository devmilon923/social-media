"use client";

import { Search } from "lucide-react";
import { useState, useMemo } from "react";
import Image from "next/image";
import YouMightLike from "./youMightLike";
import { useGetMFriendsQuery } from "@/app/redux/api/call/authApi";

interface Friend {
  id: number;
  name: string;
  avatar: any;
}

export default function Friends() {
  const { data, isLoading } = useGetMFriendsQuery({ status: "accepted" });
  const [searchQuery, setSearchQuery] = useState("");

  const friends: Friend[] = data?.data || [];

  // Filter friends based on search query
  const filteredFriends = useMemo(() => {
    if (!searchQuery.trim()) return friends;

    return friends.filter((friend) =>
      friend.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [friends, searchQuery]);

  if (isLoading)
    return <div className="text-gray-600 dark:text-gray-400">Loading...</div>;

  return (
    <div className="grid grid-cols-1 gap-3">
      <YouMightLike />
      <div className="bg-white dark:bg-[#112032] rounded-lg p-6 max-w-sm border border-gray-200 dark:border-[#244a79]">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-100">
            Your Friends
          </h2>
          <a
            href="#"
            className="text-blue-500 dark:text-blue-400 text-sm font-medium hover:text-blue-600 dark:hover:text-blue-300"
          >
            See All
          </a>
        </div>

        {/* Search Box */}
        <div className="mb-6">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500"
              size={18}
            />
            <input
              type="text"
              placeholder="Search friends..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 dark:focus:ring-blue-400 focus:bg-white dark:focus:bg-gray-700 transition text-sm"
            />
          </div>
        </div>

        {/* Friends List */}
        <div className="space-y-3">
          {filteredFriends.length > 0 ? (
            filteredFriends.map((friend) => (
              <button
                key={friend.id}
                className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition group"
              >
                {/* Left Content */}
                <div className="flex items-center gap-3 min-w-0">
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm overflow-hidden">
                      <Image
                        src={`${process.env.NEXT_PUBLIC_imageURL}${friend.avatar}`}
                        alt={friend.name}
                        width={48}
                        height={48}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Friend Info */}
                  <div className="min-w-0 text-left">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm group-hover:text-gray-700 dark:group-hover:text-gray-300 truncate">
                      {friend.name}
                    </h3>
                  </div>
                </div>
              </button>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <p className="text-sm">No friends found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
