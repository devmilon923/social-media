"use client";

interface SuggestedUser {
  id: number;
  name: string;
  title: string;
  avatar: any;
}
import Image from "next/image";
import pepole3 from "../../assets/images/people3.png";

export default function YouMightLike() {
  const suggestedUsers: SuggestedUser[] = [
    {
      id: 1,
      name: "Radovan SkillArena",
      title: "Founder & CEO of Trophy™",
      avatar: pepole3,
    },
  ];

  return (
    <div className="bg-white rounded-lg  p-6 ">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-semibold text-gray-700">You Might Like</h2>
        <a
          href="#"
          className="text-blue-500 text-sm font-medium hover:text-blue-600"
        >
          See All
        </a>
      </div>

      {/* Suggested Users List */}
      <div className="space-y-4">
        {suggestedUsers.map((user) => (
          <div key={user.id} className="flex flex-col gap-4 p-4 transition">
            {/* User Info */}
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div className="w-12 h-12  rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
                <Image src={user.avatar} alt="like-pepole" />
              </div>

              {/* Name and Title */}
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-600 text-sm truncate">
                  {user.name}
                </h3>
                <p className="text-gray-500 text-xs truncate">{user.title}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button className="flex-1 font-bold px-4 py-2 text-gray-400  rounded-lg border border-gray-300 hover:bg-blue-500 transition text-xs hover:text-white cursor-pointer">
                Ignore
              </button>
              <button className="flex-1 px-4 py-2 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition text-xs cursor-pointer">
                Follow
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
