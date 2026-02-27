import axios from "axios";
import React, { useEffect, useState } from "react";
import { Post } from "../components/post";

export const Posts = () => {
  const Base_URL = `${import.meta.env.VITE_BACKEND_URL}`;
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getPosts();
  }, []);

  const getPosts = async () => {
    try {
      const res = await axios.get(`${Base_URL}/api/posts`, {
        withCredentials: true,
      });
      setPosts(res.data.data);
      console.log(res.data.data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  return (
    <>
      {posts.length > 0 ? (
        <Post posts={posts} getPosts={getPosts} />
      ) : (
        <div className="text-center py-6 text-gray-500">No posts available</div>
      )}
    </>
  );
};
