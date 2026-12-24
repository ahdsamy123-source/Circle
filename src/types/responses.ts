
import type { CreatePost } from "../interfaces/createPost";
import type { Comment } from "../interfaces/comment";
import type { Post } from "../interfaces/Post";
import type { CommentsPagination, Pagination } from "./Pagination";

export type PostsResponse = {
  success: boolean;
  message: string;
  data: {
    posts: Post[];
  };
  meta: {
    pagination: Pagination;
  };
};

export type singlePostResponse = {
  success: boolean;
  message: string;
  data: {
    post: Post;
  };
};

export type CommentsResponse = {
  success: boolean;
  message: string;
  data: {
    comments: Comment[];
  };
  meta: {
    Pagination: CommentsPagination;
  };
};

export type CreatePostResponse = {
  success: boolean;
  message: string;
  data: {
    post: CreatePost;
  };
};
