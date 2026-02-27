import { useNavigate } from "react-router-dom";

export const Nav = () => {
  const navigate = useNavigate();
  return (
    <header className="w-full bg-[#D4D4D4] shadow-sm">
      <div className="flex flex-row items-center justify-between px-6 py-2">
        <div className="text-2xl font-bold text-gray-800">
          Blog<span className="text-blue-600">ify</span>
        </div>

        <button
          className="bg-green-700 text-white px-5 py-3 font-medium hover:bg-green-800 transition cursor-pointer"
          onClick={() => {
            navigate("/add-post");
          }}
        >
          Add Post
        </button>
      </div>
    </header>
  );
};
