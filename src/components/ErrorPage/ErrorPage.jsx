import React from "react";
import Navbar from "../Navbar/MyNavbar";
import { NavLink, useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();
  return (
    <div>
      <Navbar />
      <h3>404 Halaman tidak ditemukan</h3>
      <p>Oopps.... Halaman yang kamu cari tidak ada.</p>
      <NavLink style={{ textDecoration: "none" }} to={"/"}>
        Home
      </NavLink>
      <button style={{ marginLeft: "5px" }} onClick={() => navigate(-1)}>
        Kembali
      </button>
    </div>
  );
};

export default ErrorPage;
