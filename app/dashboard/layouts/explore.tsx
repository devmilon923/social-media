"use client";

import {
  Play,
  BarChart3,
  Users,
  Bookmark,
  UserPlus,
  Gamepad2,
  Settings,
  Save,
} from "lucide-react";

interface ExploreItem {
  icon: React.ReactNode;
  label: string;
  isNew?: boolean;
}

export default function Explore() {
  const exploreItems: ExploreItem[] = [
    { icon: <Play size={24} />, label: "Learning" },
    { icon: <BarChart3 size={24} />, label: "Insights" },
    { icon: <UserPlus size={24} />, label: "Find friends" },
    { icon: <Bookmark size={24} />, label: "Bookmarks" },
    { icon: <Users size={24} />, label: "Group" },
    { icon: <Gamepad2 size={24} />, label: "Gaming", isNew: true },
    { icon: <Settings size={24} />, label: "Settings" },
    { icon: <Save size={24} />, label: "Save post" },
  ];

  return (
    <div className="bg-white dark:bg-[#112032] dark:text-white  p-6 rounded-lg">
      {/* Header */}
      <h2 className="text-xl font-semibold text-gray-700 dark:text-white mb-6">
        Explore
      </h2>

      {/* Menu Items */}
      <div className="space-y-1">
        {exploreItems.map((item, index) => (
          <button
            key={index}
            className="w-full  flex cursor-pointer items-center justify-between px-4 py-3 rounded-lg hover:bg-gray-200 transition group"
          >
            <div className="flex items-center gap-3">
              {/* Icon */}
              <div className="text-gray-600 dark:text-gray-100 group-hover:text-gray-800 transition">
                {item.icon}
              </div>
              {/* Label */}
              <span className="text-gray-700 dark:text-gray-300 font-medium group-hover:text-gray-900 transition">
                {item.label}
              </span>
            </div>

            {/* New Badge */}
            {item.isNew && (
              <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                New
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
