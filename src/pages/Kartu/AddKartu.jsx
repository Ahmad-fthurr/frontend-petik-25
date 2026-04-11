import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

const AddKartu = () => {
  const navigate = useNavigate();

  const [kartu, setKartu] = useState([]);
  const [namaKartu, setNamaKartu] = useState("");
  const [kode, setKode] = useState(0);
  const [diskon, setDiskon] = useState(0);
  const [iuran, setIuran] = useState(0);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getKartu();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/kartu`, {
        nama: namaKartu,
        kode,
        diskon,
        iuran,
      });
      navigate(-1);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  const getKartu = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/kartu`);
      setKartu(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="users-page">
      <div className="users-header">
        <h3>Tambah Kartu</h3>
      </div>

      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="nama">Nama kartu</label>
           <select
            id="kode"
            onChange={(e) => {
              setNamaKartu(e.target.value);
            }}
            required
          >
            <option value="">-- Pilih Nama Kartu --</option>
            {kartu.map((item) => (
              <option>{item.nama}</option>
            ))}
          </select>
          {errors.nama && (
            <span className="error" style={{ color: "red" }}>
              {errors.nama_kartu}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="kode">Kode</label>
          <select
            id="kode"
            onChange={(e) => {
              setKode(e.target.value);
            }}
            required
          >
            <option value="">-- Pilih Kode --</option>
            {kartu.map((item) => (
              <option>{item.kode}</option>
            ))}
          </select>

          {errors.kode && (
            <span className="error" style={{ color: "red" }}>
              {errors.kode}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="diskon">Diskon</label>
          <input
            type="number"
            id="diskon"
            onChange={(e) => setDiskon(e.target.value)}
            required
          />
          {errors.diskon && (
            <span className="error" style={{ color: "red" }}>
              {errors.diskon}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="iuran">Iuran</label>
          <input
            type="number"
            id="iuran"
            onChange={(e) => setIuran(e.target.value)}
            required
          />

          {errors.iuran && (
            <span className="error" style={{ color: "red" }}>
              {errors.iuran}
            </span>
          )}
        </div>

        <div className="btn-group">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-delete"
            disabled={loading}
          >
            Batal
          </button>

          <button type="submit" className="btn-tambah" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddKartu;
