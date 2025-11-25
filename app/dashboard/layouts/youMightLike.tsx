"use client";

interface SuggestedUser {
  id: string;
  requestId: string;
  name: string;
  title: string;
  avatar: any;
}
import Image from "next/image";
import {
  useActionMutation,
  useGetMFriendsQuery,
} from "@/app/redux/api/call/authApi";

export default function YouMightLike() {
  const { data, isLoading } = useGetMFriendsQuery({
    limit: 1,
    status: "pending",
  });
  const [action, {}] = useActionMutation();
  const suggestedUsers: SuggestedUser[] = data?.data || [];
  const handleAction = async (data: { status: string; id: string }) => {
    try {
      await action(data).unwrap();
    } catch (error) {}
  };
  return (
    <div className="bg-white dark:bg-[#112032]  rounded-lg  p-6 ">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-semibold text-gray-700 dark:text-white">
          You Might Like
        </h2>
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
              <div className="flex items-center justify-center text-white font-bold text-sm shrink-0">
                <Image
                  src={`${process.env.NEXT_PUBLIC_imageURL}${user.avatar}`}
                  alt={user.name}
                  width={48}
                  height={48}
                  className="w-8 h-8  rounded-full"
                />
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
              <button
                onClick={() =>
                  handleAction({ status: "rejected", id: user.requestId })
                }
                className="flex-1 font-bold px-4 py-2 text-gray-400  rounded-lg border border-gray-300 hover:bg-red-500 transition text-xs hover:text-white cursor-pointer"
              >
                Reject
              </button>
              <button
                onClick={() =>
                  handleAction({ status: "accepted", id: user.requestId })
                }
                className="flex-1 px-4 py-2 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition text-xs cursor-pointer"
              >
                Accept
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
