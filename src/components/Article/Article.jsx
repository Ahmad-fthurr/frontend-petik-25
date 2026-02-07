import axios from "axios";
import { useState } from "react";
import Search from "../Search/Search";
import { NavLink, useActionData } from "react-router-dom";
import { useEffect } from "react";
// import posts from "../../posts.json";

// cara agar bisa di ubah data.json nya pake parameter trus data json nya impor ke app.jsx
// trus impor yang disini tidak usah
// list berupa komponen
const Article = () => {
  //   kalau ada kata depan nya use itu namanya hok

  const [posts, setPosts] = useState([]);
  const [filterteredPost, setFilterPost] = useState(posts);
  const [PostTotal, setPostTotal] = useState(posts.length);
  const [authors, setAuthors] = useState([]);

  // useEffect(() => {
  // // sideEffect: Contoh untuk pengambilan data
  // console.log("Komponen dipasang atau data berubah");

  // return () => {
  //   // cleanup: membersihkan efek
  //   console.log("Membersihkan sebelum komponen di lepas ");
  // };
  //   setFilterPost(posts);
  //   setPostTotal(posts.length)
  // }, [setFilterPost]);
  // efek berjalan jika data pada array berubah, jika array kosong
  // maka hanya berjalan sekali saat komponen pertama kali di muat(mount)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postsResponse = await axios.get(
          "https://jsonplaceholder.typicode.com/posts",
        );

        const usersResponse = await axios.get(
          "https://jsonplaceholder.typicode.com/users",
        );

        console.log(usersResponse);

        console.log(postsResponse);

        setFilterPost(postsResponse.data);

        setPostTotal(postsResponse.data.length);

        setPosts(postsResponse.data);

        setAuthors(usersResponse.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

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
        const author = authors.find((user) => user.id == post.userId);
        return (
          // index adalah key  post adalah ambil data satu satu karna di map
          <div key={index}>
            <h3>{post.userId}.</h3>
            <NavLink to={`/posts/${post.id}`}>
              <h3>{post.title}</h3>
            </NavLink>
            <small>
              - Author: <b>{author.name}</b> username: <b>{author.username}</b>
            </small>
          </div>
        );
      })}
    </div>
  );
};

export default Article;
