"use client";

import { useState } from "react";
import { Heart, MessageCircle, Share2, MoreVertical } from "lucide-react";
import Image from "next/image";
import timelinePost from "../../assets/images/timeline_img.png";
import userImage from "../../assets/images/profile-1.png";
import moment from "moment";
interface PostComment {
  id: number;
  author: string;
  avatar: string;
  text: string;
  timestamp: string;
  likes: number;
}

export default function PostCard({ data }: { data: any }) {
  const [likes, setLikes] = useState(122);
  const [isLiked, setIsLiked] = useState(false);
  const comments: PostComment[] = [
    {
      id: 1,
      author: "Radovan SkillArena",
      avatar: "RS",
      text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
      timestamp: "21m",
      likes: 198,
    },
  ];

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  return (
    <div className="bg-white rounded-lg sm:rounded-lg shadow-sm border-t sm:border border-gray-200 w-full  mx-auto">
      {/* Post Header */}
      <div className="p-3 sm:p-4 border-b border-gray-200">
        <div className="flex items-start justify-between mb-2 sm:mb-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Image
              src={userImage}
              alt="Karim Saif"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover shrink-0"
            />
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 text-xs sm:text-sm truncate">
                {data?.user?.name}
              </h3>
              <p className="text-gray-500 text-xs">
                {moment(data.post.createdAt).fromNow()} • {data?.post?.status}
              </p>
            </div>
          </div>
          <button className="p-1 hover:bg-gray-100 rounded-full transition shrink-0">
            <MoreVertical size={16} className="sm:w-[18px] text-gray-600" />
          </button>
        </div>
        <p className="text-gray-900 text-xs sm:text-sm font-medium">
          {data?.post?.title}
        </p>
      </div>

      {/* Post Image */}
      {data.post.image && (
        <div className="bg-white aspect-video overflow-hidden">
          <Image
            src={`${process.env.NEXT_PUBLIC_imageURL}${data.post.image}`}
            alt="Post"
            width={100}
            height={100}
            className="w-full h-full rounded-2xl object-contain p-3"
          />
        </div>
      )}

      {/* Post Stats */}
      <div className="px-3 sm:px-4 py-2 sm:py-3 border-b border-gray-200">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 min-w-0">
            <div className="flex -space-x-2">
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-500 rounded-full border-2 border-white"></div>
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-400 rounded-full border-2 border-white"></div>
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-600 rounded-full border-2 border-white"></div>
              <div className="w-fit h-5 sm:w-fit px-1 sm:h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                +
                {data?.post.reaction_count > 3
                  ? data?.post.reaction_count - 3
                  : 100}
              </div>
            </div>
            <span className="text-gray-600 text-xs ml-1">
              {data?.post.comment_count} Comment
            </span>
          </div>
          <span className="text-gray-600 text-xs whitespace-nowrap">
            {likes} Share
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-2 sm:px-4 py-2 sm:py-3 flex items-center justify-around gap-1 sm:gap-2 border-b border-gray-200 bg-gray-50">
        <button
          onClick={handleLike}
          className="flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-gray-200 rounded-lg transition text-xs sm:text-sm"
        >
          <span className="text-base sm:text-lg">😄</span>
          <span className="text-gray-700 font-medium hidden sm:inline">
            Haha
          </span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-gray-200 rounded-lg transition text-xs sm:text-sm">
          <MessageCircle size={16} className="sm:w-[18px] text-gray-600" />
          <span className="text-gray-700 font-medium hidden sm:inline">
            Comment
          </span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-gray-200 rounded-lg transition text-xs sm:text-sm">
          <Share2 size={16} className="sm:w-[18px] text-gray-600" />
          <span className="text-gray-700 font-medium hidden sm:inline">
            Share
          </span>
        </button>
      </div>

      {/* Write Comment */}
      <div className="px-3 sm:px-4 py-2 sm:py-3 border-b border-gray-200">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-linear-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0">
            DF
          </div>
          <input
            type="text"
            placeholder="Write a comment"
            className="flex-1 bg-gray-100 text-gray-700 placeholder-gray-500 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 focus:outline-none focus:ring-1 focus:ring-blue-400 text-xs sm:text-sm"
          />
          <button className="p-1.5 sm:p-2 cursor-pointer text-gray-400 hover:text-gray-600 transition shrink-0">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* View Comments */}
      <div className="px-3 sm:px-4 py-2">
        <button className="text-blue-500 text-xs font-medium hover:text-blue-600 cursor-pointer">
          View 4 previous comments
        </button>
      </div>

      {/* Comments */}
      <div className="px-3 sm:px-4 py-2 sm:py-3 space-y-3 sm:space-y-4">
        {comments.map((comment) => (
          <div key={comment.id}>
            <div className="flex gap-2 sm:gap-3">
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=32&h=32&fit=crop"
                alt={comment.author}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="bg-gray-100 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2">
                  <h4 className="font-semibold text-gray-900 text-xs sm:text-sm">
                    {comment.author}
                  </h4>
                  <p className="text-gray-700 text-xs sm:text-sm">
                    {comment.text}
                  </p>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 mt-1 sm:mt-2 ml-0 text-xs">
                  <button className="text-gray-600 hover:text-red-500 transition">
                    <Heart size={13} className="sm:w-3.5" />
                  </button>
                  <span className="text-gray-600 font-medium">
                    {comment.likes}
                  </span>
                  <button className="text-gray-600 hover:text-blue-500 font-medium transition">
                    Like
                  </button>
                  <span className="text-gray-500">•</span>
                  <button className="text-gray-600 hover:text-blue-500 font-medium transition">
                    Reply
                  </button>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-500">{comment.timestamp}</span>
                </div>
              </div>
            </div>

            {/* Reply Input */}
            <div className="ml-6 sm:ml-11 mt-2 flex items-center gap-2">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=24&h=24&fit=crop"
                alt="User"
                className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover shrink-0"
              />
              <input
                type="text"
                placeholder="Write a comment"
                className="flex-1 bg-gray-100 text-gray-700 placeholder-gray-500 rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-400 text-xs"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
