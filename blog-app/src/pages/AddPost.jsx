import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const AddPost = () => {
  const navigate = useNavigate();
  const Base_URL = `${import.meta.env.VITE_BACKEND_URL}`;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    username: "",
    tags: "",
  });

  const [errorData, setErrorData] = useState({
    title: "",
    content: "",
    username: "",
    tags: "",
  });
  const validateForm = () => {
    let errors = {};

    if (!formData.username.trim()) {
      errors.username = "Username is required";
    }

    if (!formData.title.trim()) {
      errors.title = "Title is required";
    }

    if (!formData.tags.trim()) {
      errors.tags = "Tags are required";
    }

    if (!formData.content.trim()) {
      errors.content = "Content is required";
    }

    setErrorData(errors);
    return Object.keys(errors).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);

      const payload = {
        ...formData,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag !== ""),
      };

      const res = await axios.post(`${Base_URL}/api/posts`, payload, {
        withCredentials: true,
      });

      if (res.status === 201) {
        toast.success("Post added successfully!");
        setFormData({
          title: "",
          content: "",
          username: "",
          tags: "",
        });
        navigate("/");
      }
    } catch (error) {
      toast.error("Failed to add post!");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-8">
        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Add New Post
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
            />
            {errorData.username && (
              <p className="text-red-500 text-sm mt-1">{errorData.username}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Title
            </label>
            <input
              type="text"
              placeholder="Post title"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
            {errorData.title && (
              <p className="text-red-500 text-sm mt-1">{errorData.title}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Tags
            </label>
            <input
              type="text"
              placeholder="react, node, javascript"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={formData.tags}
              onChange={(e) =>
                setFormData({ ...formData, tags: e.target.value })
              }
            />
            {errorData.tags && (
              <p className="text-red-500 text-sm mt-1">{errorData.tags}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Content
            </label>
            <textarea
              placeholder="Write your post content here..."
              className="w-full border border-gray-300 rounded-lg px-4 py-3 h-36 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={formData.content}
              onChange={(e) =>
                setFormData({ ...formData, content: e.target.value })
              }
            />
            {errorData.content && (
              <p className="text-red-500 text-sm mt-1">{errorData.content}</p>
            )}
          </div>

          <button
            disabled={loading}
            className={`w-full py-3 rounded-lg font-medium text-white transition cursor-pointer
              ${loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}
            `}
          >
            {loading ? "Adding Post..." : "Add Post"}
          </button>
        </form>
      </div>
    </div>
  );
};
