import StoriesCarousel from "./layouts/storycarosel";
import CreatePost from "./layouts/createPost";
import GetPost from "./client/getPost";
export default async function Home() {
  return (
    <>
      <StoriesCarousel />
      <CreatePost />
      <GetPost />
    </>
  );
}
