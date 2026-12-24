import axios from "axios";
import type {
  CreatePostResponse,
  PostsResponse,
  singlePostResponse,
} from "../types/responses";

class PostServices {
  async getAllPosts(): Promise<PostsResponse> {
    const { data } = await axios.get(
      "https://route-posts.routemisr.com/posts",
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data;
  }

  async getPostDetails(postId: string): Promise<singlePostResponse> {
    const { data } = await axios.get(
      "https://route-posts.routemisr.com/posts/" + postId,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data;
  }


  async createPost(caption:string,file: File|null):Promise<CreatePostResponse>{
    const forData = new FormData()
   caption &&  forData.set("body",caption)
    file &&  forData.set("image",file)

    const {data} = await axios.post("https://route-posts.routemisr.com/posts", forData,{
      headers:{
        token:localStorage.getItem("token")
      }
    })
    return data;
  }
    
  async deletePost(postId: string) {
  const { data } = await axios.delete(
    `https://route-posts.routemisr.com/posts/${postId}`,
    {
      headers: {
        token: localStorage.getItem("token"),
      },
    }
  );

  return data;
}

async createComment(postId: string, content: string) {
  const { data } = await axios.post(
    `https://route-posts.routemisr.com/posts/${postId}/comments`,
    { content },
    {
      headers: {
        token: localStorage.getItem("token"),
      },
    }
  );

  return data;
}

async deleteComment(postId: string, commentId: string) {
  const { data } = await axios.delete(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
    {
      headers: {
        token: localStorage.getItem("token"),
      },
    }
  );

  return data;
}
async updateComment(postId: string, commentId: string, content: string) {
  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
    { content },
    {
      headers: {
        token: localStorage.getItem("token"),
      },
    }
  );

  return data;
}
}

export const postServices = new PostServices();