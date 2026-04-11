import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

const EditProduk = () => {
  const navigate = useNavigate();

  const [namaBarang, setNamaBarang] = useState("");
  const [stok, setStok] = useState(0);
  const [minStok, setMinStok] = useState(0);
  const [harga, setHarga] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { uuid } = useParams();

  useEffect(() => {
    getProdukByUUID();
  }, []);

  const getProdukByUUID = async () => {
    setLoading(true);
    try {
      const produk = await axios.get(
        `${import.meta.env.VITE_API_URL}/produk/${uuid}`,
      );

      setNamaBarang(produk.data.data.nama_barang);
      setStok(produk.data.data.stok);
      setMinStok(produk.data.data.min_stok);
      setHarga(produk.data.data.harga);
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
      await axios.put(`${import.meta.env.VITE_API_URL}/produk/${uuid}`, {
        nama_barang: namaBarang,
        stok,
        min_stok: minStok,
        harga,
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
        <h3>Edit Produk</h3>
      </div>

      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="nama">Nama Produk</label>
          <input
            type="text"
            id="nama"
            value={namaBarang}
            onChange={(e) => setNamaBarang(e.target.value)}
            required
          />
          {errors.namaBarang && (
            <span className="error" style={{ color: "red" }}>
              {errors.namaBarang}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="stok">Stok</label>
          <input
            type="number"
            id="stok"
            value={stok}
            onChange={(e) => setStok(e.target.value)}
            required
          />
          {errors.stok && (
            <span className="error" style={{ color: "red" }}>
              {errors.stok}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="minStok">Min Stok</label>
          <input
            type="number"
            id="minStok"
            value={minStok}
            onChange={(e) => setMinStok(e.target.value)}
            required
          />
          {errors.minStok && (
            <span className="error" style={{ color: "red" }}>
              {errors.minStok}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="harga">Harga</label>
          <input
            type="number"
            id="harga"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            required
          />
          {errors.harga && (
            <span className="error" style={{ color: "red" }}>
              {errors.harga}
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

export default EditProduk;
