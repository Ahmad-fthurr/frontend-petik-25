import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

const EditPesanan = () => {
  const navigate = useNavigate();

  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { uuid } = useParams();

  useEffect(() => {
    getPesananByUUID();
  }, []);

  const getPesananByUUID = async () => {
    setLoading(true);
    try {
      const pesanan = await axios.get(
        `${import.meta.env.VITE_API_URL}/pesanan/${uuid}`,
      );

      setNamaPelanggan(pesanan.data.data.pelanggan.nama);
      setTanggal(pesanan.data.data.tanggal);
      setTotal(pesanan.data.data.total);

      console.log(pesanan);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/pesanan/${uuid}`, {
        nama: namaPelanggan,
        tanggal,
        total,
      });
      navigate(-1);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="users-page">
      <div className="users-header">
        <h3>Edit Pesanan</h3>
      </div>

      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="nama">Nama pesanan</label>
          <input
            type="text"
            id="nama"
            value={namaPelanggan}
            onChange={(e) => setNamaPelanggan(e.target.value)}
            required
          />
          {errors.nama && (
            <span className="error" style={{ color: "red" }}>
              {errors.nama}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="tanggal">Tanggal</label>
          <input
            type="Date"
            id="tanggal"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            required
          />
          {errors.tanggal && (
            <span className="error" style={{ color: "red" }}>
              {errors.tanggal}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="total">Total</label>
          <input
            type="number"
            id="total"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            required
          />
          {errors.total && (
            <span className="error" style={{ color: "red" }}>
              {errors.total}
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

export default EditPesanan;
