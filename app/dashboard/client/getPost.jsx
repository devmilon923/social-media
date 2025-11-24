"use client";
import { useEffect, useState } from "react";
import useAxiosSecure from "@/app/hooks/useAxiosSecure";
import PostCard from "../layouts/post";
import { useFeedQuery } from "@/app/redux/api/call/postApi";

export default function GetPost() {
  const api = useAxiosSecure();
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { data, isLoading } = useFeedQuery({ page: 1, limit: 10 });

  useEffect(() => {
    if (!isLoading && data) {
      try {
        console.log(data.data);
        setPosts(data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setError(error.message);
        setLoading(false);
      }
    }
  }, [isLoading, data]);

  // Now you can return early if needed
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      {posts?.map((post) => (
        <PostCard key={post.post.id} data={post} />
      ))}
    </>
  );
}
