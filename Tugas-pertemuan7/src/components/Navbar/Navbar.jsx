import "./Navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = ({ gambar }) => {
  return (
    <header className="bungkus">
      <nav className="navbar">
        <div className="awal">
          <img src={gambar} />
          <h2 className="judul">MAN Insan Cendikia Sambas</h2>
        </div>
        <div>
          <ul>
            <li>
              <NavLink
                to={"/"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Beranda
              </NavLink>
            </li>
            <li>
              <NavLink
                to={"/about"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                About
              </NavLink>
            </li>
            <li>
     
              <NavLink
                to={"/profile"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Profile
              </NavLink>
            </li>
              <li>
     
              <NavLink
                to={"/news"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                News
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
