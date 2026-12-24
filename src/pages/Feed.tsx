
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardBody } from "@heroui/react";
import { ImagePlus, PenSquare } from "lucide-react";

import { postServices } from "../services/postServices";
import type { Post } from "../interfaces/Post";
import PostCard from "../components/postCard";

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);

  async function getPosts() {
    try {
      const response = await postServices.getAllPosts();
      setPosts(response.data.posts);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div className="max-w-2xl mx-auto">

      {/* Create Post */}
      <Card className="my-5 bg-white shadow-sm">
        <CardBody className="p-4">
          <Link
            to="/create-post"
            className="flex items-center gap-3"
          >
            <div className="flex-1 bg-gray-100 hover:bg-gray-200 transition rounded-full px-5 py-3 text-gray-500">
              What's on your mind?
            </div>

            <div className="flex items-center gap-1 text-green-600">
              <ImagePlus size={22} />
              <span className="text-sm font-medium">Photo</span>
            </div>

            <PenSquare className="text-violet-600" size={22} />
          </Link>
        </CardBody>
      </Card>

      {/* Posts */}
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}

    </div>
  );
}
