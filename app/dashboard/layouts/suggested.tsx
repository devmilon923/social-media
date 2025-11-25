"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface SuggestedPerson {
  id: number;
  name: string;
  title: string;
  avatar: any;
  connected: boolean;
}

import {
  useGetNewPeopleQuery,
  useSendRequestMutation,
} from "@/app/redux/api/call/authApi";

export default function SuggestedPeople() {
  const [sendRequest, { isLoading: mutationLoading }] =
    useSendRequestMutation();
  const { data, isLoading } = useGetNewPeopleQuery({ limit: 4 });

  const [people, setPeople] = useState<SuggestedPerson[]>([]);

  const handleConnect = async (id: number) => {
    try {
      await sendRequest({ id });
      setPeople(
        people.map((person) =>
          person.id === id
            ? { ...person, connected: !person.connected }
            : person
        )
      );
    } catch (error) {}
  };
  useEffect(() => {
    if (data?.data) {
      setPeople(data.data);
    }
  }, [isLoading, data]);
  return (
    <div className="bg-white dark:bg-[#112032] rounded-lg shadow-sm border dark:border-none border-gray-200 p-4 max-w-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold dark:text-gray-200 text-gray-700">
          Suggested People
        </h2>
        <a
          href="#"
          className="text-blue-500 text-xs font-medium hover:text-blue-600"
        >
          See All
        </a>
      </div>

      {/* People List */}
      <div className="space-y-2">
        {people.map((person) => (
          <div
            key={person.id}
            className="flex items-center justify-between p-2  rounded-lg transition"
          >
            {/* User Info */}
            <div className="flex items-center gap-2 min-w-0">
              <Image
                src={`${process.env.NEXT_PUBLIC_imageURL}${person.avatar}`}
                alt={person.name}
                width={40}
                height={40}
                className="w-8 h-8  rounded-full"
              />
              <div className="min-w-0">
                <h3 className="font-medium text-gray-900 dark:text-gray-400 text-xs truncate">
                  {person.name}
                </h3>
              </div>
            </div>

            {/* Connect Button */}
            <button
              onClick={() => handleConnect(person.id)}
              className={`px-3 py-1 rounded-lg text-xs cursor-pointer font-medium transition whitespace-nowrap ml-2 ${
                person.connected
                  ? "bg-gray-200 text-gray-800 hover:bg-gray-300"
                  : "bg-blue-100 dark:border-[#244a79] dark:bg-blue-300 text-gray-600 hover:bg-gray-200 border border-gray-300"
              }`}
            >
              {person.connected ? "Connected" : "Connect"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
