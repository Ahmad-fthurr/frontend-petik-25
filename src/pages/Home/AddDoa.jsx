import React, { useState } from "react";
import "./AddDoa.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddDoa = () => {
  const navigate = useNavigate();

  const [doa, setDoa] = useState("");
  const [ayat, setAyat] = useState("");
  const [latin, setLatin] = useState("");
  const [artinya, setArtinya] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`/api`, {
        doa,
        ayat,
        latin,
        artinya,
      });

      alert("Doa berhasil ditambahkan");
      navigate("/dashboard");
    } catch (error) {
      console.error(error.response);
    }
  };

  return (
    <div className="add-container">
      <div className="form-card">
        <button className="arrow" onClick={() => navigate("/dashboard")}>
          ← Kembali
        </button>
        <h2>Tambah Doa Baru</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Nama Doa</label>
            <input
              type="text"
              onChange={(e) => setDoa(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <textarea
              placeholder="Tuliskan arabnya..."
              onChange={(e) => setAyat(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Latin</label>
            <input type="text" onChange={(e) => setLatin(e.target.value)} />
          </div>
          <div className="input-group">
            <label>Artinya</label>
            <textarea
              placeholder=""
              onChange={(e) => setArtinya(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-submit">
            Simpan Doa
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDoa;
