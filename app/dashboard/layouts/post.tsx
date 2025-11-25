"use client";

import { useState, useRef, useEffect } from "react";
import { Heart, MessageCircle, Share2, MoreVertical } from "lucide-react";
import Image from "next/image";
import userImage from "../../assets/images/profile-1.png";
import moment from "moment";
import {
  useAddCommentMutation,
  useAddReactionMutation,
  useAddRepliesMutation,
  useGetReactionMutation,
} from "@/app/redux/api/call/postApi";
import Modal from "./modal";
import Link from "next/link";
import ReactionsModal from "./reactionsModal";
import { useSelector } from "react-redux";

interface PostComment {
  id: number;
  author: string;
  avatar: string;
  text: string;
  timestamp: string;
  likes: number;
  isReact: string | null;
}

const REACTIONS = [
  { type: "like", emoji: "👍", label: "Like" },
  { type: "love", emoji: "❤️", label: "Love" },
  { type: "haha", emoji: "😄", label: "Haha" },
  { type: "wow", emoji: "😲", label: "Wow" },
  { type: "angry", emoji: "😠", label: "Angry" },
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
        className={`flex items-center justify-center ${buttonSize} hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors`}
      >
        <span className={`${emojiSize} ${currentReaction ? "scale-110" : ""}`}>
          {currentReaction
            ? REACTIONS.find((r) => r.type === currentReaction)?.emoji
            : "👍🏿"}
        </span>
      </button>

      {showReactions && (
        <div className="absolute bottom-full left-7 transform -translate-x-1/2 mb-2 flex gap-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full shadow-lg px-2 py-1 z-10">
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
  const [addReaction, { isLoading: reactionLoading }] =
    useAddReactionMutation();
  const [type, setType] = useState("");
  const [target, setTarget] = useState("");
  const [getReaction, {}] = useGetReactionMutation();

  const [likes, setLikes] = useState(122);
  const [isLiked, setIsLiked] = useState(false);
  const [comment, setComment] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [userReactions, setUserReactions] = useState([]);
  const [postReaction, setPostReaction] = useState<string | null>(null);
  const [commentReaction, setCommentReaction] = useState<string | null>(null);
  const [replyReactions, setReplyReactions] = useState<{
    [key: number]: string;
  }>({});
  const logUser = useSelector((state: any) => state.userSlice.user);

  const comments: PostComment = {
    id: data.lastComment.id,
    author: data.lastComment.user,
    avatar: data.lastComment.image,
    text: data.lastComment.text,
    timestamp: moment(data.lastComment.createdAt).fromNow(),
    likes: data.lastComment.reaction,
    isReact: data.lastComment.isReact,
  };

  const handlePostReaction = async (reaction: string) => {
    console.log("Post reaction:", {
      postId: data?.post?.id,
      react: reaction,
    });
    try {
      await addReaction({
        target_id: data?.post?.id,
        type: "post",
        react: reaction,
      });
      setPostReaction(reaction);
    } catch (error) {}
  };

  const handleCommentReaction = async (reaction: string) => {
    try {
      await addReaction({
        target_id: comments.id,
        type: "comment",
        react: reaction,
      });
      setCommentReaction(reaction);
    } catch (error) {}
  };

  const handleReplyReaction = async (replyId: number, reaction: string) => {
    try {
      await addReaction({
        target_id: replyId,
        type: "reply",
        react: reaction,
      });
      setReplyReactions((prev) => ({
        ...prev,
        [replyId]: reaction,
      }));
    } catch (error) {}
  };

  const handleCommentSubmit = async () => {
    if (comment?.trim()) {
      try {
        await addComment({ text: comment, id: data?.post.id });
        setComment("");
      } catch (error) {
        console.error("Error adding comment:", error);
      }
    }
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

  const showReactedUser = async (data: any) => {
    try {
      const result = await getReaction(data);
      setUserReactions(result.data.data);
    } catch (error) {}
    setIsOpen(true);
  };

  return (
    <div className="bg-white dark:bg-[#112032] dark:border-[#244a79] rounded-lg sm:rounded-lg shadow-sm border-t sm:border border-gray-200  w-full mx-auto">
      <ReactionsModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        userReactions={userReactions}
      />

      {/* Post Header */}
      <div className="p-3 sm:p-4 border-b dark:border-[#244a79] border-gray-200">
        <div className="flex items-start justify-between mb-2 sm:mb-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Image
              src={`${process.env.NEXT_PUBLIC_imageURL}${data.user.image}`}
              alt="Post"
              width={64}
              height={64}
              className="w-16 h-16 rounded-full object-cover p-3"
            />
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-xs sm:text-sm truncate">
                {data?.user?.name}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs">
                {moment(data.post.createdAt).fromNow()} • {data?.post?.status}
              </p>
            </div>
          </div>
          <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition shrink-0">
            <MoreVertical
              size={16}
              className="sm:w-[18px] text-gray-600 dark:text-gray-400"
            />
          </button>
        </div>
        <p className="text-gray-900 dark:text-gray-200 text-xs sm:text-sm font-medium">
          {data?.post?.title}
        </p>
      </div>

      {/* Post Image */}
      {data.post.image && (
        <div className="bg-white dark:bg-gray-800 aspect-video overflow-hidden">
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
      <div className="px-3 sm:px-4 py-2 sm:py-3 border-b dark:border-[#244a79] border-gray-200">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <div className="flex -space-x-2">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-white dark:border-none">
                👍
              </div>
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-white dark:border-none">
                😂
              </div>
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-white dark:border-none">
                ❤️
              </div>
            </div>
            <button
              onClick={() =>
                showReactedUser({ target_id: data.post?.id, type: "post" })
              }
              className="text-gray-600 dark:text-gray-400 hover:underline cursor-pointer text-xs mt-1"
            >
              {data.post.isReact !== null && "You and"}{" "}
              {data?.post.reaction_count} reactions
            </button>
          </div>
          <div className="flex items-center justify-center gap-3">
            <span className="text-gray-600 dark:text-gray-400 text-xs ml-1">
              {data?.post.comment_count} Comment
            </span>
            <span className="text-gray-600 dark:text-gray-400 text-xs whitespace-nowrap">
              {likes} Share
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-2 sm:px-4 py-2 sm:py-3 flex items-center justify-around gap-1 sm:gap-2 border-b border-gray-200 dark:border-[#244a79] bg-gray-50 dark:bg-[#0d1820]">
        <div className="flex-1 flex items-center justify-center">
          <ReactionButton
            onReaction={handlePostReaction}
            currentReaction={data.post.isReact}
            size="medium"
          />
        </div>

        <button className="flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition text-xs sm:text-sm">
          <MessageCircle
            size={16}
            className="sm:w-[18px] text-gray-600 dark:text-gray-400"
          />
          <span className="text-gray-700 dark:text-gray-300 font-medium hidden sm:inline">
            Comment
          </span>
        </button>

        <button className="flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition text-xs sm:text-sm">
          <Share2
            size={16}
            className="sm:w-[18px] text-gray-600 dark:text-gray-400"
          />
          <span className="text-gray-700 dark:text-gray-300 font-medium hidden sm:inline">
            Share
          </span>
        </button>
      </div>

      {/* Write Comment */}
      <div className="px-3 sm:px-4 py-2 sm:py-3 border-b dark:border-[#244a79] border-gray-200">
        <div className="flex items-center gap-2 sm:gap-3">
          <Image
            src={`${process.env.NEXT_PUBLIC_imageURL}${logUser?.image}`}
            alt={logUser?.name}
            width={48}
            height={48}
            className="w-7 h-7 sm:w-8 sm:h-8 bg-linear-to-br from-yellow-400 to-orange-500 rounded-full flex items-center object-cover justify-center text-white font-bold text-xs shrink-0"
          />

          <input
            value={comment || ""}
            onChange={(e: any) => setComment(e.target.value)}
            type="text"
            placeholder="Write a comment"
            className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 focus:outline-none focus:ring-1 focus:ring-blue-400 dark:focus:ring-blue-500 text-xs sm:text-sm"
          />
          <button
            onClick={handleCommentSubmit}
            className="p-1.5 sm:p-2 cursor-pointer text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition shrink-0"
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
            <button className="text-blue-500 dark:text-blue-400 text-xs font-medium hover:text-blue-600 dark:hover:text-blue-300 cursor-pointer">
              View previous comments
            </button>
          </div>

          {/* Comments */}
          <div className="px-3 sm:px-4 py-2 sm:py-3 space-y-3 sm:space-y-4">
            <div>
              <div className="flex gap-2 sm:gap-3">
                <Image
                  src={`${process.env.NEXT_PUBLIC_imageURL}${comments?.avatar}`}
                  alt={comments.author}
                  width={48}
                  height={48}
                  className="w-7 h-7 sm:w-8 sm:h-8 bg-linear-to-br from-yellow-400 to-orange-500 rounded-full flex items-center object-cover justify-center text-white font-bold text-xs shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="bg-gray-100 dark:bg-[#232E42] rounded-lg px-2 sm:px-3 py-1.5 sm:py-2">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-200 text-xs sm:text-sm">
                      {comments.author}
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm">
                      {comments.text}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 mt-1 sm:mt-2 ml-0 text-xs">
                    <ReactionButton
                      onReaction={handleCommentReaction}
                      currentReaction={comments.isReact}
                      size="small"
                    />
                    <span
                      onClick={() =>
                        showReactedUser({
                          target_id: comments?.id,
                          type: "comment",
                        })
                      }
                      className="text-gray-600 dark:text-gray-400 hover:underline cursor-pointer font-medium"
                    >
                      {comments.likes}
                    </span>

                    <span className="text-gray-500 dark:text-gray-500">•</span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {comments.timestamp}
                    </span>
                  </div>
                </div>
              </div>

              {/* Reply Input */}
              <div className="ml-6 sm:ml-11 mt-2 flex items-center gap-2">
                <Image
                  src={`${process.env.NEXT_PUBLIC_imageURL}${logUser?.image}`}
                  alt={logUser?.name}
                  width={48}
                  height={48}
                  className="w-7 h-7 sm:w-8 sm:h-8 bg-linear-to-br from-yellow-400 to-orange-500 rounded-full flex items-center object-cover justify-center text-white font-bold text-xs shrink-0"
                />
                <form onSubmit={handleReplies} className="w-full">
                  <input
                    name="replies"
                    type="text"
                    placeholder="Reply a comment"
                    className="flex-1 bg-gray-100 dark:bg-gray-700 w-full text-gray-700 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-400 dark:focus:ring-blue-500 text-xs"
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

              {/* Replies */}
              <div className="ml-6 sm:ml-11 mt-3 sm:mt-4 space-y-3 sm:space-y-4 border-l-2 border-gray-200 dark:border-gray-700 pl-3 sm:pl-4">
                {data.lastCommentReplies.length !== 0 &&
                  data?.lastCommentReplies.map((replies: any) => (
                    <div key={replies.id} className="flex gap-2 sm:gap-3">
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop"
                        alt="Reply Author"
                        className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="bg-gray-100 dark:bg-[#232E42] rounded-lg px-2 sm:px-3 py-1.5">
                          <h4 className="font-semibold text-gray-900 dark:text-gray-200 text-xs sm:text-sm">
                            {replies.user}
                          </h4>
                          <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm">
                            {replies.text}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3 mt-1 text-xs">
                          <ReactionButton
                            onReaction={(reaction) =>
                              handleReplyReaction(replies.id, reaction)
                            }
                            currentReaction={replies.isReact}
                            size="small"
                          />
                          <span
                            onClick={() =>
                              showReactedUser({
                                target_id: replies?.id,
                                type: "reply",
                              })
                            }
                            className="text-gray-600 dark:text-gray-400 hover:underline cursor-pointer font-medium"
                          >
                            {replies?.reaction}
                          </span>
                          <span className="text-gray-500 dark:text-gray-500">
                            •
                          </span>
                          <span className="text-gray-500 dark:text-gray-400">
                            {moment(replies.createdAt).fromNow()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                {data.lastCommentReplies.length === 4 && (
                  <div className="py-2">
                    <button className="text-blue-500 dark:text-blue-400 text-xs font-medium hover:text-blue-600 dark:hover:text-blue-300 cursor-pointer">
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
