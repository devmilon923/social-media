"use client";

import { useState, useRef } from "react";
import { Image, Send, Globe, Lock } from "lucide-react";
import { useAuth } from "@/app/contextAPi/AuthContext";
import useAxiosSecure from "@/app/hooks/useAxiosSecure";
import { useCreatePostMutation } from "@/app/redux/api/call/postApi";

export default function CreatePost() {
  const api = useAxiosSecure();
  const [createPost, { isLoading }] = useCreatePostMutation();
  const [postText, setPostText] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isPublic, setIsPublic] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);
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
    <div className="bg-white rounded-lg shadow-sm p-4">
      {/* Header with Avatar and Textarea */}
      <div className="flex gap-3 mb-3">
        {/* Avatar */}
        <div className="w-10 h-10 bg-linear-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0">
          DF
        </div>

        {/* Text Textarea */}
        <div className="flex-1">
          <textarea
            rows={2}
            placeholder="Write something ..."
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            className="w-full  text-gray-700 placeholder-gray-500 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-gray-100 focus:bg-white transition text-sm font-medium resize-none"
          />
        </div>
      </div>

      {/* Selected Image Preview */}
      {selectedImage && (
        <div className="mb-3 relative rounded-lg overflow-hidden">
          <img
            src={selectedImage}
            alt="Selected"
            className="w-full max-h-56 object-cover"
          />
          <button
            onClick={handleRemoveImage}
            className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 transition"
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
      <div className="flex items-center justify-between pt-3 border-t border-gray-200 gap-2">
        {/* Photo Button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-3 py-1.5 text-gray-600 hover:bg-gray-100 rounded-lg transition text-xs font-medium"
        >
          <Image size={16} />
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
              ? "bg-blue-50 text-blue-600"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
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
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600 text-white cursor-pointer"
          }`}
        >
          <Send size={14} />
          Post
        </button>
      </div>
    </div>
  );
}
