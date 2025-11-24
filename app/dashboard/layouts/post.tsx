"use client";

import { useState, useRef, useEffect } from "react";
import { Heart, MessageCircle, Share2, MoreVertical } from "lucide-react";
import Image from "next/image";
import userImage from "../../assets/images/profile-1.png";
import moment from "moment";
import {
  useAddCommentMutation,
  useAddRepliesMutation,
} from "@/app/redux/api/call/postApi";

interface PostComment {
  id: number;
  author: string;
  avatar: string;
  text: string;
  timestamp: string;
  likes: number;
}

const REACTIONS = [
  { type: "like", emoji: "👍", label: "Like" },
  { type: "love", emoji: "❤️", label: "Love" },
  { type: "haha", emoji: "😄", label: "Haha" },
  { type: "wow", emoji: "😲", label: "Wow" },
  { type: "angry", emoji: "😠", label: "Angry" },
  { type: "remove", emoji: "👍🏿", label: "remove" },
];

const ReactionButton = ({
  onReaction,
  currentReaction,
  size = "medium",
}: {
  onReaction: (reaction: string) => void;
  currentReaction?: string | null;
  size?: "small" | "medium";
}) => {
  const [showReactions, setShowReactions] = useState(false);
  const reactionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        reactionRef.current &&
        !reactionRef.current.contains(event.target as Node)
      ) {
        setShowReactions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleReactionSelect = (reactionType: string) => {
    onReaction(reactionType);
    setShowReactions(false);
  };

  const toggleReactions = () => {
    setShowReactions(!showReactions);
  };

  const buttonSize = size === "small" ? "w-6 h-6" : "w-8 h-8";
  const emojiSize = size === "small" ? "text-sm" : "text-lg";

  return (
    <div className="relative" ref={reactionRef}>
      <button
        onClick={toggleReactions}
        className={`flex items-center justify-center ${buttonSize} hover:bg-gray-100 rounded-full transition-colors`}
      >
        <span className={`${emojiSize} ${currentReaction ? "scale-110" : ""}`}>
          {currentReaction
            ? REACTIONS.find((r) => r.type === currentReaction)?.emoji
            : "👍🏿"}
        </span>
      </button>

      {showReactions && (
        <div className="absolute bottom-full left-7 transform -translate-x-1/2 mb-2 flex gap-1 bg-white border border-gray-200 rounded-full shadow-lg px-2 py-1 z-10">
          {REACTIONS.map((reaction) => (
            <button
              key={reaction.type}
              onClick={() => handleReactionSelect(reaction.type)}
              className="hover:scale-125 transform transition-transform duration-150"
              title={reaction.label}
            >
              <span className={emojiSize}>{reaction.emoji}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default function PostCard({ data }: { data: any }) {
  const [addComment, { isLoading }] = useAddCommentMutation();
  const [addReplies, { isLoading: replieLoading }] = useAddRepliesMutation();
  const [likes, setLikes] = useState(122);
  const [isLiked, setIsLiked] = useState(false);
  const [comment, setComment] = useState(null);

  // State for reactions
  const [postReaction, setPostReaction] = useState<string | null>(null);
  const [commentReaction, setCommentReaction] = useState<string | null>(null);
  const [replyReactions, setReplyReactions] = useState<{
    [key: number]: string;
  }>({});

  const comments: PostComment = {
    id: data.lastComment.id,
    author: data.lastComment.user,
    avatar: "RS",
    text: data.lastComment.text,
    timestamp: moment(data.lastComment.createdAt).fromNow(),
    likes: data.lastComment.reaction,
  };

  // Reaction handlers
  const handlePostReaction = (reaction: string) => {
    console.log("Post reaction:", reaction);
    setPostReaction(reaction);
  };

  const handleCommentReaction = (reaction: string) => {
    console.log("Comment reaction:", reaction, "for comment ID:", comments.id);
    setCommentReaction(reaction);
  };

  const handleReplyReaction = (replyId: number, reaction: string) => {
    console.log("Reply reaction:", reaction, "for reply ID:", replyId);
    setReplyReactions((prev) => ({
      ...prev,
      [replyId]: reaction,
    }));
  };

  const handleCommentSubmit = async () => {
    try {
      await addComment({ text: comment, id: data?.post.id });
      setComment(null);
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const handleReplies = async (e: any) => {
    e.preventDefault();
    try {
      await addReplies({
        text: e.target.replies.value,
        comment_id: e.target.comment_id.value,
        post_id: data.post.id,
      });
      e.target.replies.value = "";
    } catch (error) {
      console.error("Error adding reply:", error);
    }
  };

  // Fix: Get current reaction label safely
  const getCurrentReactionLabel = (reaction: string | null) => {
    if (!reaction) return "Like";
    return REACTIONS.find((r) => r.type === reaction)?.label;
  };

  return (
    <div className="bg-white rounded-lg sm:rounded-lg shadow-sm border-t sm:border border-gray-200 w-full mx-auto">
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
        <div className="flex-1 flex items-center justify-center">
          <ReactionButton
            onReaction={handlePostReaction}
            currentReaction={postReaction}
            size="medium"
          />
        </div>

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
            value={comment || ""}
            onChange={(e: any) => setComment(e.target.value)}
            type="text"
            placeholder="Write a comment"
            className="flex-1 bg-gray-100 text-gray-700 placeholder-gray-500 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 focus:outline-none focus:ring-1 focus:ring-blue-400 text-xs sm:text-sm"
          />
          <button
            onClick={handleCommentSubmit}
            className="p-1.5 sm:p-2 cursor-pointer text-gray-400 hover:text-gray-600 transition shrink-0"
          >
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

      {comments.text && (
        <div>
          {/* View Comments */}
          <div className="px-3 sm:px-4 py-2">
            <button className="text-blue-500 text-xs font-medium hover:text-blue-600 cursor-pointer">
              View previous comments
            </button>
          </div>

          {/* Comments */}
          <div className="px-3 sm:px-4 py-2 sm:py-3 space-y-3 sm:space-y-4">
            <div>
              <div className="flex gap-2 sm:gap-3">
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=32&h=32&fit=crop"
                  alt={comments.author}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="bg-gray-100 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2">
                    <h4 className="font-semibold text-gray-900 text-xs sm:text-sm">
                      {comments.author}
                    </h4>
                    <p className="text-gray-700 text-xs sm:text-sm">
                      {comments.text}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 mt-1 sm:mt-2 ml-0 text-xs">
                    <ReactionButton
                      onReaction={handleCommentReaction}
                      currentReaction={commentReaction}
                      size="small"
                    />
                    <span className="text-gray-600 font-medium">
                      {comments.likes}
                    </span>

                    <span className="text-gray-500">•</span>
                    <button className="text-gray-600 hover:text-blue-500 font-medium transition">
                      Reply
                    </button>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-500">{comments.timestamp}</span>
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
                <form onSubmit={handleReplies} className="w-full">
                  <input
                    name="replies"
                    type="text"
                    placeholder="Write a comment"
                    className="flex-1 bg-gray-100 w-full text-gray-700 placeholder-gray-500 rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-400 text-xs"
                  />
                  <input
                    name="comment_id"
                    type="text"
                    hidden
                    defaultValue={comments.id}
                  />
                  <button type="submit" className="hidden"></button>
                </form>
              </div>

              {/* Example Replies */}
              <div className="ml-6 sm:ml-11 mt-3 sm:mt-4 space-y-3 sm:space-y-4 border-l-2 border-gray-200 pl-3 sm:pl-4">
                {/* Reply 1 */}
                {data.lastCommentReplies.length !== 0 &&
                  data?.lastCommentReplies.map((replies: any) => (
                    <div key={replies.id} className="flex gap-2 sm:gap-3">
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop"
                        alt="Reply Author"
                        className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="bg-gray-100 rounded-lg px-2 sm:px-3 py-1.5">
                          <h4 className="font-semibold text-gray-900 text-xs sm:text-sm">
                            {replies.user}
                          </h4>
                          <p className="text-gray-700 text-xs sm:text-sm">
                            {replies.text}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3 mt-1 text-xs">
                          <ReactionButton
                            onReaction={(reaction) =>
                              handleReplyReaction(replies.id, reaction)
                            }
                            currentReaction={replyReactions[replies.id]}
                            size="small"
                          />
                          <span className="text-gray-600 font-medium">5</span>
                          <span className="text-gray-500">•</span>
                          <span className="text-gray-500">
                            {moment(replies.createdAt).fromNow()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                {data.lastCommentReplies.length === 4 && (
                  <div className="py-2">
                    <button className="text-blue-500 text-xs font-medium hover:text-blue-600 cursor-pointer">
                      View previous replies
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
