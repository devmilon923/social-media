"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

interface Story {
  id: number;
  name: string;
  avatar: string;
  imageUrl: string;
  isOwnStory?: boolean;
}

export default function StoriesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const stories: Story[] = [
    {
      id: 1,
      name: "Your Story",
      avatar: "",
      imageUrl: "",
      isOwnStory: true,
    },
    {
      id: 2,
      name: "Ryan Roslansky",
      avatar: "RR",
      imageUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    },
    {
      id: 3,
      name: "Ryan Roslansky",
      avatar: "RR",
      imageUrl:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop",
    },
    {
      id: 4,
      name: "Ryan Roslansky",
      avatar: "RR",
      imageUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop",
    },
    {
      id: 5,
      name: "Sarah Johnson",
      avatar: "SJ",
      imageUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop",
    },
    {
      id: 6,
      name: "Mike Chen",
      avatar: "MC",
      imageUrl:
        "https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=400&h=600&fit=crop",
    },
  ];

  const visibleStories = 4;
  const totalStories = stories.length;

  const canGoNext = currentIndex + visibleStories < totalStories;
  const canGoPrev = currentIndex > 0;

  const handleNext = () => {
    if (canGoNext) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (canGoPrev) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const displayedStories = stories.slice(
    currentIndex,
    currentIndex + visibleStories
  );

  return (
    <div className="bg-white dark:bg-[#112032] rounded-lg shadow-sm p-6 max-w-full">
      <div className="relative">
        {/* Stories Grid */}
        <div className="grid grid-cols-4 gap-4 transition-all duration-500 ease-in-out">
          {displayedStories.map((story) => (
            <div
              key={story.id}
              role="button"
              className="group relative flex flex-col items-center cursor-pointer opacity-100 transition-opacity duration-500"
            >
              {/* Story Card */}
              <div
                className="w-full aspect-3/4 rounded-lg shadow-md hover:shadow-lg transition overflow-hidden relative bg-gray-200 flex flex-col justify-between"
                style={{
                  backgroundImage: story.isOwnStory
                    ? "none"
                    : `url(${story.imageUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Overlay for Your Story */}
                {story.isOwnStory && (
                  <div className="absolute inset-0 bg-linear-to-br from-purple-500 via-purple-600 to-purple-700"></div>
                )}

                {/* Avatar - Top Left */}
                {!story.isOwnStory && (
                  <div className="absolute top-3 left-3 z-10">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-blue-500">
                      <span className="text-xs font-bold text-gray-700">
                        {story.avatar}
                      </span>
                    </div>
                  </div>
                )}

                {/* Plus Icon for Your Story */}
                {story.isOwnStory && (
                  <div className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2 z-10">
                    <button className="bg-blue-500 hover:bg-blue-600 text-white rounded-full p-3 shadow-lg transition">
                      <Plus size={24} />
                    </button>
                  </div>
                )}

                {/* Story Name - Bottom */}
                <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/60 to-transparent p-3">
                  <p className="text-sm font-medium text-white truncate">
                    {story.name}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Left Arrow */}
        {canGoPrev && (
          <button
            onClick={handlePrev}
            className="absolute left-6 cursor-pointer top-1/3 -translate-x-12 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition text-gray-700"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        {/* Right Arrow */}
        {canGoNext && (
          <button
            onClick={handleNext}
            className="absolute right-6 cursor-pointer top-1/3 translate-x-12 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition text-gray-700"
          >
            <ChevronRight size={24} />
          </button>
        )}
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-1.5 mt-6">
        {Array.from({ length: Math.ceil(totalStories / visibleStories) }).map(
          (_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index * visibleStories)}
              className={`h-2 rounded-full transition ${
                index === Math.floor(currentIndex / visibleStories)
                  ? "bg-blue-500 w-6"
                  : "bg-gray-300 w-2"
              }`}
            />
          )
        )}
      </div>
    </div>
  );
}
