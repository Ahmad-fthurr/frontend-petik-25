import { NavLink } from "react-router-dom";
import "./Sidebar.css";
import { jwtDecode } from "jwt-decode";
import logoPetik from "../../assets/petik.jpeg";

const Sidebar = () => {
  const token = localStorage.getItem("token");
  const decoded = jwtDecode(token);
  const role = decoded.role;
  console.log(role);

  const menuAdmin = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/dashboard/pesanan", label: "Pesanan" },
    { to: "/dashboard/produk", label: "Produk" },
    { to: "/dashboard/kategori", label: "Kategori" },
    { to: "/dashboard/pelanggan", label: "Pelanggan" },
    { to: "/dashboard/kartu", label: "Kartu" },
    { to: "/dashboard/History", label: "History" },
  ];

  const menuPelanggan = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/dashboard/pesanan", label: "Pesanan" },
    { to: "/dashboard/History", label: "History" },
  ];

  const MenuList = role === "pelanggan" ? menuPelanggan : menuAdmin;

  return (
    <div className="sidebar-content">
      <div className="logo-section">
        <img src={logoPetik} style={{ width: "40px" }} />
        <span className="petik">PeTIK Niaga</span>
      </div>
      <ul>
        {MenuList.map((menu) => (
          <li key={menu.to}>
            <NavLink
              to={menu.to}
              className={({ isActive }) => (isActive ? "menu active" : "menu")}
              end
            >
              {menu.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
