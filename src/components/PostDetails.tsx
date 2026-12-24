
import { useParams } from "react-router-dom";
import {
  MoreVertical,
  Trash2,
  Pencil,
  Check,
  X,
} from "lucide-react";

import { postServices } from "../services/postServices";
import { useEffect, useState, useContext } from "react";
import type { Post } from "../interfaces/Post";
import PostCard from "../components/postCard";
import { commentServices } from "../services/commentServices";
import type { Comment as PostComment } from "../interfaces/comment";
import { Button, Input, Avatar } from "@heroui/react";
import { AuthContext } from "../contexts/authContext";

export default function PostDetails() {
  const { postId } = useParams();
  const { user } = useContext(AuthContext);

  const [post, setPost] = useState<Post>();
  const [comments, setComments] = useState<PostComment[]>([]);
  const [comment, setComment] = useState("");
  const [isSending, setIsSending] = useState(false);

  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editedContent, setEditedContent] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  async function getPostDetails() {
    if (!postId) return;

    const response = await postServices.getPostDetails(postId);
    setPost(response.data.post);
  }

  async function getPostComments() {
    if (!postId) return;

    const response = await commentServices.getPostComments(postId);
    setComments(response.data.comments ?? []);
  }

  useEffect(() => {
    getPostDetails();
    getPostComments();
  }, [postId]);

  const handleCreateComment = async () => {
    if (!post || !comment.trim()) return;

    try {
      setIsSending(true);

      await postServices.createComment(post._id, comment);

      setComment("");
      await getPostComments();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSending(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!post) return;
    if (!confirm("Delete this comment?")) return;

    try {
      await postServices.deleteComment(post._id, commentId);
      await getPostComments();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEditComment = async (commentId: string) => {
    if (!post || !editedContent.trim()) return;

    try {
      setIsUpdating(true);

      await postServices.updateComment(
        post._id,
        commentId,
        editedContent
      );

      setEditingCommentId(null);
      setEditedContent("");

      await getPostComments();
    } catch (error) {
      console.error(error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="w-full max-w-[600px] mx-auto flex flex-col gap-4 py-4">

      {/* Post */}
      {post && <PostCard comment={comments} post={post} />}

      {/* Create Comment */}
      <div className="flex items-center gap-2">
        <Avatar
          src={user?.photo}
          name={user?.name}
          size="sm"
        />

        <Input
          placeholder="Write a comment..."
          value={comment}
          onValueChange={setComment}
          className="flex-1"
          radius="full"
          variant="bordered"
        />

        <Button
          color="primary"
          radius="full"
          isLoading={isSending}
          onPress={handleCreateComment}
          isDisabled={!comment.trim()}
        >
          Send
        </Button>
      </div>

      {/* Comments */}
      <div className="flex flex-col gap-4">

        {comments.map((item) => {
          const isOwner = user?._id === item.commentCreator?._id;
          const isEditing = editingCommentId === item._id;

          return (
            <div key={item._id} className="flex items-start gap-3">

              {/* Comment Owner Avatar */}
              <Avatar
                src={item.commentCreator?.photo}
                name={item.commentCreator?.name}
                size="sm"
                className="shrink-0"
              />

              {/* Comment Content */}
              <div className="flex-1 min-w-0">

                <div className="bg-gray-100 rounded-2xl px-4 py-3">

                  <div className="flex items-center justify-between gap-2 mb-1">

                    <p className="font-semibold text-sm text-gray-800">
                      {item.commentCreator?.name}
                    </p>

                    {/* Owner Menu */}
                    {isOwner && (
                      isEditing ? (
                        <div className="flex items-center gap-1">
                          <Button
                            isIconOnly
                            size="sm"
                            color="success"
                            variant="light"
                            isLoading={isUpdating}
                            onPress={() => handleEditComment(item._id)}
                          >
                            <Check size={17} />
                          </Button>

                          <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                            onPress={() => {
                              setEditingCommentId(null);
                              setEditedContent("");
                            }}
                          >
                            <X size={17} />
                          </Button>
                        </div>
                      ) : (
                        <details className="relative">
                          <summary className="list-none cursor-pointer p-1 rounded-full hover:bg-gray-200">
                            <MoreVertical size={18} className="text-gray-600" />
                          </summary>

                          <div className="absolute right-0 top-7 z-50 w-40 rounded-xl border bg-white p-2 shadow-lg">

                            <Button
                              variant="light"
                              size="sm"
                              className="w-full justify-start"
                              onPress={() => {
                                setEditingCommentId(item._id);
                                setEditedContent(item.content);
                              }}
                            >
                              <Pencil size={16} />
                              Edit Comment
                            </Button>

                            <Button
                              color="danger"
                              variant="light"
                              size="sm"
                              className="w-full justify-start"
                              onPress={() => handleDeleteComment(item._id)}
                            >
                              <Trash2 size={16} />
                              Delete Comment
                            </Button>

                          </div>
                        </details>
                      )
                    )}

                  </div>

                  {isEditing ? (
                    <Input
                      value={editedContent}
                      onValueChange={setEditedContent}
                      placeholder="Edit your comment..."
                      size="sm"
                      variant="bordered"
                    />
                  ) : (
                    <p className="text-sm text-gray-700 break-words whitespace-pre-wrap">
                      {item.content}
                    </p>
                  )}

                </div>

                <p className="text-xs text-gray-400 mt-1 ml-3">
                  {new Date(item.createdAt).toLocaleString()}
                </p>

              </div>
            </div>
          );
        })}

        {comments.length === 0 && (
          <p className="text-center text-gray-400 py-5">
            No comments yet. Be the first to comment!
          </p>
        )}

      </div>
    </div>
  );
}
