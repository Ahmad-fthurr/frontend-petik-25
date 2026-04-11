
import "./MyNavbar.css";

const MyNavbar = () => {
  return (
    <nav className="navbar-container">
      <div className="search-box">
        <span className="icon-search">🔍</span>
        <input 
          type="text" 
          placeholder="Cari kategori..." 
          name="search" 
          id="search" 
        />
      </div>
    </nav>
  );
};

export default MyNavbar;