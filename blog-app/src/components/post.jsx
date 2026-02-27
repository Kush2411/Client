import axios from "axios";
import { toast } from "react-toastify";

export const Post = ({ posts, getPosts }) => {
  const Base_URL = `${import.meta.env.VITE_BACKEND_URL}`;
  const deletePosts = async (postId) => {
    try {
      const res = await axios.delete(`${Base_URL}/api/posts/${postId}`, {
        withCredentials: true,
      });
      if (res.status === 200) {
        toast.success("Post deleted successfully");
        getPosts();
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };
  return (
    <div className="flex justify-center mt-8 px-4">
      <div className="w-full max-w-6xl">
        <div className="overflow-x-auto bg-white shadow-md">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
                  Username
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
                  Title
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
                  Tags
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
                  Content
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {posts?.length > 0 ? (
                posts.map((post, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 text-sm text-gray-800 border">
                      {post.username}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 border">
                      {post.title}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 border">
                      <div className="flex flex-wrap gap-2">
                        {post.tags?.map((tag, i) => (
                          <span
                            key={i}
                            className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 border max-w-md truncate">
                      {post.content}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 border">
                      <button
                        className="bg-red-500 hover:bg-red-700 text-white px-3 py-1 rounded-md text-xs"
                        onClick={() => deletePosts(post._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500">
                    No posts found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
