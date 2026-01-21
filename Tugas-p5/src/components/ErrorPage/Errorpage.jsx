import Navbar from "../Navbar/Navbar";
import { NavLink, useNavigate } from "react-router-dom";

const Errorpage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Navbar gambar={"/images/logo-IC-250px.png"}/>
      <div>
        <h3>404 Halaman tidak ditemukan</h3>
        <p>Oopps.... Halaman yang kamu cari tidak ada.</p>
        <NavLink style={{ textDecoration: "none" }} to={"/"}>
          Home
        </NavLink>
        <button style={{ marginLeft: "5px" }} onClick={() => navigate(-1)}>
          Kembali
        </button>
      </div>
    </div>
  );
};

export default Errorpage;
