import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./AddDoa.css";
import axios from "axios";

const EditDoa = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doa, setDoa] = useState("");
  const [ayat, setAyat] = useState("");
  const [latin, setLatin] = useState("");
  const [artinya, setArtinya] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getEditDoa();
  }, []);

  const getEditDoa = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/${id}`);

      setDoa(response.data.doa);
      setAyat(response.data.ayat);
      setLatin(response.data.latin);
      setArtinya(response.data.artinya);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.put(`/api/${id}`, { doa, ayat, latin, artinya });

      alert("Berhasil update!");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-container">
      <div className="form-card">
        <button className="arrow" onClick={() => navigate("/dashboard")}>
          ← Kembali
        </button>
        <h2>Edit Doa</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Nama Doa</label>
            <input
              type="text"
              value={doa}
              onChange={(e) => setDoa(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Ayat</label>
            <input
              type="text"
              value={ayat}
              onChange={(e) => setAyat(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Latin</label>
            <input
              type="text"
              value={latin}
              onChange={(e) => setLatin(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Artinya</label>
            <input
              type="text"
              value={artinya}
              onChange={(e) => setArtinya(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditDoa;
