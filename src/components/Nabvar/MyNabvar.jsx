import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const MyNabvar = ({ search, setSearch }) => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getUserLogin = () => {
    try {
      const token = localStorage.getItem("token");
      const decode = jwtDecode(token);
      setUsername(decode.username)
      // console.log(decode);
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    getUserLogin();
  }, []);

  return (
    <nav className="navbar-container">
      <div className="search-box" style={{ marginLeft: "60px" }}>
        <span className="icon-search" style={{ fontSize: "20px" }}>
          🔍
        </span>
        <input
          style={{ marginTop: "30px", padding: "2px" }}
          type="text"
          placeholder=" Search..."
          name="search"
          id="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <li>{username}</li>
        <li>Profile</li>
        <li>
          <button className="logout" onClick={handleLogout}>
            Logout
          </button>
        </li>
      </div>
    </nav>
  );
};

export default MyNabvar;
