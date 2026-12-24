
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/authContext";
import { postServices } from "../services/postServices";
import type { Post } from "../interfaces/Post";
import PostCard from "../components/postCard";
import { Avatar } from "@heroui/react";

export default function Profile() {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getMyPosts() {
      try {
        const response = await postServices.getAllPosts();

        const myPosts = response.data.posts.filter(
          (post) => post.user._id === user?._id
        );

        setPosts(myPosts);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }

    if (user?._id) {
      getMyPosts();
    }
  }, [user]);

  if (!user) {
    return <p className="text-center">Loading profile...</p>;
  }

  return (
    <div className="max-w-2xl mx-auto py-6">
      <div className="bg-white rounded-xl p-6 mb-5 text-center">
        <Avatar
          src={user.photo}
          name={user.name}
          className="w-24 h-24 mx-auto mb-3"
        />

        <h2 className="text-xl font-bold text-gray-800">
          {user.name}
        </h2>

        <p className="text-gray-500">@{user.username}</p>

        <p className="mt-3 text-gray-600">
          {posts.length} Posts
        </p>
      </div>

      <h2 className="font-bold text-xl mb-4 text-white">
        My Posts
      </h2>

      {isLoading ? (
        <p className="text-white">Loading posts...</p>
      ) : posts.length > 0 ? (
        posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))
      ) : (
        <p className="text-gray-400 text-center">
          You haven't shared any posts yet.
        </p>
      )}
    </div>
  );
}
