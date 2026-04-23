import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Nabvar = ({ search, setSearch }) => {
  const navigate = useNavigate();

  const role = localStorage.getItem("userRole");

  const handleLogout = () => {
    const yakin = window.confirm("Apakah anda ingin Logout?");

    if (yakin) {
      localStorage.removeItem("isLogin");
      navigate("/");
    }
  };
  return (
    <nav className="navbar-container">
      <div className="search-box">
        <span className="icon-search">🔍</span>
        <input
          type="text"
          placeholder="Cari doa..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="user-profile">
        {role === "admin" && <div className="admin">AD</div>}
      </div>
      <button type="submit" onClick={handleLogout} className="btn-logout">
        Logout
      </button>
    </nav>
  );
};

export default Nabvar;
