import { useState } from "react";
// import posts from "../../posts.json";

// cara agar bisa di ubah data.json nya pake parameter trus data json nya impor ke app.jsx
// trus impor yang disini tidak usah
// list berupa komponen
const Article = ({ posts = [] }) => {
  //   kalau ada kata depan nya use itu namanya hok
  const [search, setSearch] = useState("");

  const handleChangeSearch = (e) => {
    // ini buat nangkep ketikan user apa saja, bukan search
    //  apa saja yang diketik user maka di simpan di variabel let search, tapi belum nampil
    // SPA (single page aplication) tidak merefresh
    setSearch (e.target.value);
  };

  const Cari = posts.filter((post) =>{
    return post.title.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <div>
      Cari Guru: <input type="text" onChange={handleChangeSearch} />
      <br />
      <small>Ditemukan <b>{Cari.length}</b> data dengan pencarian kata <b>{search}</b></small>
      {Cari.map((post, index) =>{
      {/* {posts.map((post, index) => { */}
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
