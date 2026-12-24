import axios from "axios";
import type { CommentsResponse } from "../types/responses";

class CommentServices {
  async getPostComments(postId: string): Promise<CommentsResponse> {
    const { data } = await axios.get(
      "https://route-posts.routemisr.com/posts/" + postId +"/comments",
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data;
  }
}

export const commentServices = new CommentServices();