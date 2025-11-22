import Image from "next/image";
import StoriesCarousel from "./layouts/storycarosel";
import CreatePost from "./layouts/createPost";
import PostCard from "./layouts/post";

export default function Home() {
  return (
    <>
      <StoriesCarousel />
      <CreatePost />
      <PostCard />
    </>
  );
}
