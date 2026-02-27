import React from "react";
import { Nav } from "./Nav";
import { Posts } from "../pages/Posts";

export const Home = () => {
  return (
    <div className="w-screen h-screen bg-[white]">
      <Nav />
      <Posts />
    </div>
  );
};
