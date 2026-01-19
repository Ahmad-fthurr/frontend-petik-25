import { useState } from "react";
import Search from "../Search/Search";
// import posts from "../../posts.json";

// cara agar bisa di ubah data.json nya pake parameter trus data json nya impor ke app.jsx
// trus impor yang disini tidak usah
// list berupa komponen
const Article = ({ posts = [] }) => {
  //   kalau ada kata depan nya use itu namanya hok

  const [filterteredPost, setFilterPost] = useState(posts);
  const [PostTotal, setPostTotal] = useState(posts.length);

  const onChangeSearch = (searchTerm) => {
    const filteredData = posts.filter((post) => {
      return post.title.toLowerCase().includes(searchTerm.toLowerCase());
    });
    setFilterPost(filteredData);
    setPostTotal(filteredData.length);
  };

  return (
    <div>
      <Search totalPost={PostTotal} onSearchChange={onChangeSearch} />
      {filterteredPost.map((post, index) => {
        return (
          // index adalah key  post adalah ambil data satu satu karna di map
          <div key={index}>
            <h3>{post.title}</h3>
            <small>
              {post.author} - Date: {post.date}, tags:{post.tags}
            </small>
          </div>
        );
      })}
    </div>
  );
};

export default Article;
