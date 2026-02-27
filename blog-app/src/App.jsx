import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Home } from "./components/Home";
import { AddPost } from "./pages/AddPost";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-post" element={<AddPost />} />
      </Routes>
    </>
  );
}

export default App;
