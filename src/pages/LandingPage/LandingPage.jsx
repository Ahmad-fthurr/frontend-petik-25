import React, { useEffect, useState } from "react";
import { FcSearch } from "react-icons/fc";
import "./LandingPage.css";
import doa from "../../assets/A-Doa.png";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const LandingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [doaList, setDoaList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const respon = await axios.get("/api");
        setDoaList(respon.data);
      } catch (error) {
        console.log(error.response);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            <div className="text">
              <img src={doa} alt="gambar" width={100} height={100} />
              <p>A-Doa</p>
            </div>

            <div className="search">
              <FcSearch style={{ fontSize: "20px", marginTop: "3px" }} />
              <div className="left">
                <input type="text" placeholder="Cari Doa..." />
              </div>
            </div>

            <div className="menu">
              <button className={location.pathname === "/" ? "active" : ""}>
                Beranda
              </button>
              <button onClick={() => navigate("/login")}>Masuk</button>
            </div>
          </div>
        </nav>

        <div className="hero">
          <h1>Temukan Doa Sehari-hari dengan Mudah</h1>
          <p>
            koleksi doa lengkap beserta teks Arab, Latin, dan terjemahannya.
          </p>
          <button className="doa" onClick={() => navigate("/login")}>
            Jelajahi Doa
          </button>
        </div>

        <div className="content">
          <h2>Daftar Doa</h2>
          <div className="bungkus">
            {doaList.length > 0 ? (
              doaList.slice(0, 6).map((item) => (
                <div className="kartu" key={item.id}>
                  <h3 className="ke1">{item.doa}</h3>
                  <p className="ke2">{item.ayat}</p>{" "}
                  <p className="ke3">Artinya: "{item.artinya}"</p>
                </div>
              ))
            ) : (
              <p>Memuat doa...</p>
            )}
          </div>
        </div>
        <footer className="footer">
          &copy; 2026 A-Doa Frontend - Ahmad Fathurrahman Ramdhani
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
