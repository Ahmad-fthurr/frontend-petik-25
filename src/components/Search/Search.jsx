import { useState } from "react";

const Search = ({ totalPost, onSearchChange }) => {
  const [search, setSearch] = useState("keyword");

  const handleChangeSearch = (e) => {
    const keyword = e.target.value.toLowerCase();
    setSearch(keyword);
    // const Cari = posts.filter((post) => {
    //   return post.title.toLowerCase().includes(search.toLowerCase());
    
    // mengirim hasil dari setSearch diatas  ke artikel 
    onSearchChange(keyword);
  };
  return (
    <div>
      Cari data: <input type="text" onChange={handleChangeSearch} />
      <br />
      <small>
        Ditemukan <b>{totalPost}</b> data dengan pencarian kata <b>{search}</b>
      </small>
    </div>
  );
};

export default Search;
