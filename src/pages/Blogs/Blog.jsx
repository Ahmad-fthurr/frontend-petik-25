import Article from "../../components/Article/Article";
import React from "react";
import posts from "../../posts.json";
import Navbar from "../../components/Navbar/MyNavbar";
import MyNavbar from "../../components/Navbar/MyNavbar";

const Blogs = () => {
  return (
    <div>
      <MyNavbar />
      <h1>Daftar Artikel</h1>
      <Article />
    </div>
  );
};

export default Blogs;
