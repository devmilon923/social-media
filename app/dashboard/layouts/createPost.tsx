"use client";

import { useState, useRef } from "react";
import { Send, Globe, Lock, ImageIcon } from "lucide-react";
import { useAuth } from "@/app/contextAPi/AuthContext";
import useAxiosSecure from "@/app/hooks/useAxiosSecure";
import { useCreatePostMutation } from "@/app/redux/api/call/postApi";
import { useSelector } from "react-redux";
import Image from "next/image";

export default function CreatePost() {
  const [createPost, { isLoading }] = useCreatePostMutation();
  const [postText, setPostText] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isPublic, setIsPublic] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logUser = useSelector((state: any) => state.userSlice.user);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handlePost = async () => {
    if (postText.trim() || selectedImage) {
      console.log({
        text: postText,
        image: selectedImage,
        isPublic: isPublic,
      });
      if (!postText) {
        return alert("Post title is required");
      }
      const formData = new FormData();
      formData.append("title", postText);
      const file = fileInputRef.current?.files?.[0];
      if (file) {
        formData.append("image", file);
      }
      formData.append("status", isPublic ? "public" : "private");
      // Reset form
      try {
        const result = await createPost(formData);
        console.log(result);
        setPostText("");
        setSelectedImage(null);
      } catch (error) {}
    }
  };

  const isPostDisabled = !postText.trim() && !selectedImage;

  return (
    <div className="bg-white dark:bg-[#112032] rounded-lg shadow-sm p-4 border border-gray-200 dark:border-[#244a79]">
      {/* Header with Avatar and Textarea */}
      <div className="flex gap-3 mb-3">
        {/* Avatar */}
        <Image
          src={`${process.env.NEXT_PUBLIC_imageURL}${logUser?.image}`}
          alt={logUser?.name}
          width={48}
          height={48}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center object-cover justify-center text-white font-bold text-xs shrink-0"
        />

        {/* Text Textarea */}
        <div className="flex-1">
          <textarea
            rows={2}
            placeholder="Write something ..."
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            className="w-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:focus:ring-blue-400 focus:bg-white dark:focus:bg-gray-700 transition text-sm font-medium resize-none"
          />
        </div>
      </div>

      {/* Selected Image Preview */}
      {selectedImage && (
        <div className="mb-3 relative rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
          <img
            src={selectedImage}
            alt="Selected"
            className="w-full max-h-56 object-cover"
          />
          <button
            onClick={handleRemoveImage}
            className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 dark:bg-black/70 dark:hover:bg-black/90 text-white rounded-full p-1.5 transition"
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      )}

      {/* Actions - Photo and Privacy Toggle */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-[#244a79] gap-2">
        {/* Photo Button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-3 py-1.5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition text-xs font-medium"
        >
          <ImageIcon size={16} />
          Photo
        </button>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
          className="hidden"
        />

        {/* Privacy Toggle */}
        <button
          onClick={() => setIsPublic(!isPublic)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition text-xs font-medium ml-auto ${
            isPublic
              ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
              : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
          }`}
        >
          {isPublic ? (
            <>
              <Globe size={14} />
              Public
            </>
          ) : (
            <>
              <Lock size={14} />
              Private
            </>
          )}
        </button>

        {/* Post Button */}
        <button
          onClick={handlePost}
          disabled={isPostDisabled}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg font-medium text-xs transition ${
            isPostDisabled
              ? "bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-500 cursor-not-allowed"
              : "bg-blue-500 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-700 text-white cursor-pointer"
          }`}
        >
          <Send size={14} />
          Post
        </button>
      </div>
    </div>
  );
}
