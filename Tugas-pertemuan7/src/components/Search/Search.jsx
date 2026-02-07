import { useState } from "react";
import Content from "../Content/Content";

const Search = ({ posts = [] }) => {
  const [search, setSearch] = useState("");

  const handleChangeSearch = (e) => {
    setSearch(e.target.value);
  };

  const Cari = posts.filter((post) => {
    return post.Nama.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div>
      <div
        style={{
          marginTop: "10px",
          display: "flex",
          justifyContent: "end",
          marginInlineEnd: "80px",
          color: "black",
        }}
      >
        Search{" "}
        <input
          type="text"
          style={{
            backgroundColor: "white",
            marginLeft: "5px",
            color: "black",
          }}
          onChange={handleChangeSearch}
        />
        <br />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "end",
          marginInlineEnd: "68px",
          color: "black",
        }}
      >
        <small>
          Ditemukan <b>{Cari.length}</b> data dengan pencarian kata {}
          <b>{search}</b>
        </small>
      </div>
      <div
        style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}
      >
        {Cari.map((post, index) => {
          return (
            // index adalah key  post adalah ambil data satu satu karna di map

            <Content
              key={index}
              judul={post.Nama}
              foto={post.Image}
              tengah={post.Bimbel}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Search;
