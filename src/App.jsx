import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home/Home.jsx";
import Blog from "./pages/Blogs/Blog.jsx";
import DetailBlog from "./pages/DetailBlog/DetailBlog.jsx";
import About from "./pages/About/About.jsx";
import ErrorPage from "./components/ErrorPage/ErrorPage.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Blog />} />
        <Route path="/posts/:id" element={<DetailBlog />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<ErrorPage/>} />
      </Routes>
    </>
  );
}

export default App;
