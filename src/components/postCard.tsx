
import { Card, CardBody, Avatar, Button } from "@heroui/react";

import {
  Heart,
  MessageCircle,
  Share2,
  Trash2,
  MoreVertical,
} from "lucide-react";

import { useContext, useState } from "react";
import { Link } from "react-router-dom";

import type { Post } from "../interfaces/Post";
import { postServices } from "../services/postServices";
import { AuthContext } from "../contexts/authContext";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const { user } = useContext(AuthContext);

  const isOwner = user?._id === post.user._id;
console.log("Current User:", user?._id);
console.log("Post Owner:", post.user._id);
console.log("Is Owner:", isOwner);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeletePost = async () => {
    if (!isOwner) return;

    if (!confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {
      setIsDeleting(true);

      await postServices.deletePost(post._id);

      window.location.reload();
    } catch (error) {
      console.error("Delete post error:", error);
      alert("Failed to delete post");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto my-5 bg-white">
      <CardBody className="p-4 gap-4">

        {/* User Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar
              src={post.user.photo}
              name={post.user.name}
              size="lg"
            />

            <div>
              <h3 className="font-bold text-gray-800">
                {post.user.name}
              </h3>

              <p className="text-sm text-gray-500">
                @{post.user.username}
              </p>

              <p className="text-xs text-gray-400">
                {new Date(post.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Post Menu */}
          {isOwner && (
            <details className="relative">
              <summary className="list-none cursor-pointer p-2 hover:bg-gray-100 rounded-full">
                <MoreVertical size={22} className="text-gray-600" />
              </summary>

              <div className="absolute right-0 top-10 z-50 bg-white shadow-lg rounded-xl border border-gray-200 w-40 p-2">
                <Button
                  color="danger"
                  variant="light"
                  className="w-full justify-start"
                  isLoading={isDeleting}
                  onPress={handleDeletePost}
                >
                  <Trash2 size={17} />
                  Delete Post
                </Button>
              </div>
            </details>
          )}
        </div>

        {/* Post Body */}
        <p className="text-gray-700">{post.body}</p>

        {/* Post Image */}
        {post.image && (
          <img
            src={post.image}
            alt="Post"
            className="w-full rounded-xl object-cover max-h-96"
          />
        )}

        {/* Post Statistics */}
        <div className="flex justify-between text-sm text-gray-500 border-t border-gray-200 pt-3">
          <span>{post.likesCount} Likes</span>

          <div className="flex gap-3">
            <span>{post.commentsCount} Comments</span>
            <span>{post.sharesCount} Shares</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-around border-t border-gray-200 pt-3">
          <Button
            variant="light"
            className="flex-1"
            startContent={<Heart size={18} />}
          >
            Like
          </Button>

          <Link to={"/" + post._id}>
            <Button
              variant="light"
              className="flex-1"
              startContent={<MessageCircle size={18} />}
            >
              Comment
            </Button>
          </Link>

          <Button
            variant="light"
            className="flex-1"
            startContent={<Share2 size={18} />}
          >
            Share
          </Button>
        </div>

        {/* Top Comment */}
        {post.topComment && (
          <div className="bg-gray-100 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <Avatar
                src={post.topComment.commentCreator.photo}
                name={post.topComment.commentCreator.name}
                size="sm"
              />

              <span className="font-semibold text-sm text-gray-800">
                {post.topComment.commentCreator.name}
              </span>
            </div>

            <p className="text-sm text-gray-600 mt-2">
              {post.topComment.content}
            </p>
          </div>
        )}

      </CardBody>
    </Card>
  );
}
