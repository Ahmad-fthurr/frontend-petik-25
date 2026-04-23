import React, { useEffect, useState } from "react";
import "./Home.css";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

const Home = () => {
  const navigate = useNavigate();
  const [doaList, setDoaList] = useState([]);
  const [loading, setLoading] = useState(true);

  // ini untuk ambil role dari local kita
  const role = localStorage.getItem("userRole");
  useEffect(() => {
    getDoa();
  }, []);

  const getDoa = async () => {
    try {
      const response = await fetch("/api");
      const data = await response.json();
      setDoaList(data);
      setLoading(false);
    } catch (error) {
      console.error(error.response);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const yakin = window.confirm("Yakin ingin menghapus doa ini?");
    if (!yakin) return;
    try {
      await axios.delete(`/api/${id}`);
      getDoa();
      alert("Doa berhasil dihapus!");
    } catch (error) {
      console.log(error.response);
    }
  };
  
  const handleEdit = (id) => {
    navigate(`/dashboard/edit/${id}`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Menyiapkan daftar doa...</p>
      </div>
    );
  }

  return (
    <div className="home-container">
      <header className="home-header">
        <h2 className="title">Daftar Doa</h2>
        <p className="subtitle">Menampilkan {doaList.length} doa sehari-hari</p>
        {role === "admin" && (
          <NavLink className="btn-add-doa" to="/dashboard/add">
            Tambah Doa
          </NavLink>
        )}
      </header>

      <div className="doa-grid">
        {doaList.map((item, index) => (
          <div key={index} className="doa-card">
            <div className="card-index">#{index + 1}</div>
            <h3 className="doa-title">{item.doa}</h3>

            <div className="content-section">
              <p className="arabic">{item.ayat}</p>
              <p className="latin">{item.latin}</p>
              <div className="line"></div>
              <p className="translation">
                <strong>Artinya:</strong> "{item.artinya}"
              </p>
            </div>
            {role === "admin" && (
              <div className="admin-actions">
                <button
                  className="btn-edit"
                  onClick={() => handleEdit(item.id)}
                >
                  Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(item.id)}
                >
                  Hapus
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
