"use client";

import Image from "next/image";
import { useState } from "react";

interface SuggestedPerson {
  id: number;
  name: string;
  title: string;
  avatar: any;
  connected: boolean;
}

import pepole1 from "../../assets/images/people1.png";
import pepole2 from "../../assets/images/people2.png";
import pepole3 from "../../assets/images/people3.png";

export default function SuggestedPeople() {
  const [people, setPeople] = useState<SuggestedPerson[]>([
    {
      id: 1,
      name: "Steve Jobs",
      title: "CEO of Apple",
      avatar: pepole1,
      connected: false,
    },
    {
      id: 2,
      name: "Ryan Roslansky",
      title: "CEO of Linkedin",
      avatar: pepole3,
      connected: false,
    },
    {
      id: 3,
      name: "Dylan Field",
      title: "CEO of Figma",
      avatar: pepole2,
      connected: false,
    },
  ]);

  const handleConnect = (id: number) => {
    setPeople(
      people.map((person) =>
        person.id === id ? { ...person, connected: !person.connected } : person
      )
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 max-w-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-700">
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
                src={person.avatar}
                alt={person.name}
                width={40}
                height={40}
                className="rounded-full object-cover shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-medium text-gray-900 text-xs truncate">
                  {person.name}
                </h3>
                <p className="text-gray-600 text-xs truncate">{person.title}</p>
              </div>
            </div>

            {/* Connect Button */}
            <button
              onClick={() => handleConnect(person.id)}
              className={`px-3 py-1 rounded-lg text-xs cursor-pointer font-medium transition whitespace-nowrap ml-2 ${
                person.connected
                  ? "bg-gray-200 text-gray-800 hover:bg-gray-300"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-300"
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
