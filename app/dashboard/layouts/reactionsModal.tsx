"use client";
import { useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";

interface ReactionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userReactions?: any;
}

const reactions = [
  { type: "like", emoji: "👍", label: "Like" },
  { type: "love", emoji: "❤️", label: "Love" },
  { type: "haha", emoji: "😄", label: "Haha" },
  { type: "wow", emoji: "😲", label: "Wow" },
  { type: "angry", emoji: "😠", label: "Angry" },
];

const dummyUserReactions = [
  { id: 1, name: "Sarah Ahmed", reaction: "like", avatar: "SA" },
  { id: 2, name: "John Smith", reaction: "love", avatar: "JS" },
  { id: 3, name: "Emma Wilson", reaction: "haha", avatar: "EW" },
  { id: 4, name: "Alex Chen", reaction: "wow", avatar: "AC" },
  { id: 5, name: "Maria Garcia", reaction: "like", avatar: "MG" },
  { id: 6, name: "James Brown", reaction: "angry", avatar: "JB" },
  { id: 7, name: "Lisa Johnson", reaction: "love", avatar: "LJ" },
];

export default function ReactionsModal({
  isOpen,
  onClose,
  userReactions = dummyUserReactions,
}: ReactionsModalProps) {
  const [selectedReaction, setSelectedReaction] = useState(null);

  const filteredUsers = selectedReaction
    ? userReactions.filter((u: any) => u.reaction === selectedReaction)
    : userReactions;

  const reactionCounts = reactions.map((r) => ({
    ...r,
    count: userReactions.filter((u: any) => u.reaction === r.type).length,
  }));

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
        <div className="w-full sm:w-full md:max-w-md dark:bg-[#112032] bg-white pb-3 rounded-t-2xl sm:rounded-2xl shadow-lg flex flex-col max-h-[90vh] sm:max-h-[80vh]">
          {/* Header */}
          <div className="relative border-b dark:border-[#244a79] border-gray-100 px-6 py-4 shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold dark:text-gray-100 text-gray-900">
                  Reactions
                </h2>
                <p className="text-sm dark:text-gray-400 text-gray-500 mt-0.5">
                  {filteredUsers.length}{" "}
                  {filteredUsers.length === 1 ? "person" : "people"}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Reaction Tabs */}
          <div className="px-6 py-4 border-b dark:border-[#244a79] border-gray-100 shrink-0">
            <div className="flex gap-2 overflow-x-auto pb-2">
              <button
                onClick={() => setSelectedReaction(null)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  selectedReaction === null
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                All
              </button>
              {reactionCounts.map((r: any) => (
                <button
                  key={r.type}
                  onClick={() => setSelectedReaction(r.type)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    selectedReaction === r.type
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}
                >
                  <span className="text-base">{r.emoji}</span>
                  <span className="text-xs">{r.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredUsers.length > 0 ? (
              <div className="divide-y dark:divide-gray-700 divide-gray-100">
                {filteredUsers.map((user: any) => {
                  const reaction = reactions.find(
                    (r) => r.type === user.reaction
                  );
                  return (
                    <div
                      key={user.id}
                      className="px-6 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Image
                          src={`${process.env.NEXT_PUBLIC_imageURL}${user.avatar}`}
                          alt={user.name}
                          width={12}
                          height={12}
                          className="w-9 h-9 bg-linear-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-xs shrink-0"
                        ></Image>
                        <p className="font-medium dark:text-gray-200 text-gray-900 text-sm truncate">
                          {user.name}
                        </p>
                      </div>
                      <div className="text-lg ml-2 shrink-0">
                        {reaction?.emoji}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="h-32 flex items-center justify-center dark:text-gray-500 text-gray-400">
                <p className="text-sm">No reactions found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

// Demo component
export function ReactionsModalDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen dark:bg-gray-900 bg-gray-50">
      <button
        onClick={() => setIsOpen(true)}
        className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
      >
        Open Reactions Modal
      </button>

      <ReactionsModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
