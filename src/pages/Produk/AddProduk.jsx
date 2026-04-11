import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

const AddProduk = () => {
  const navigate = useNavigate();

  const [namaProduk, setNamaProduk] = useState("");
  const [stok, setStok] = useState(0);
  const [minStok, setMinStok] = useState(0);
  const [harga, setHarga] = useState(0);
  const [kategori, setKategori] = useState("");
  const [gambar, setGambar] = useState(null);
  const [preview, setPreview] = useState(null);

  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/jenis-produk`,
      );
      setCategories(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/produk`,
        {
          nama_barang: namaProduk,
          stok,
          min_stok: minStok,
          harga,
          jenis_produk_id: kategori,
          gambar,
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      navigate(-1);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeImage = (e) => {
    const file = e.target.files[0];
    setGambar(file);
    setPreview(URL.createObjectURL(file)); // untuk review gambar
  };

  return (
    <div className="users-page">
      <div className="users-header">
        <h3>Tambah Produk</h3>
      </div>

      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="nama">Nama Produk</label>
          <input
            type="text"
            id="nama"
            placeholder=" Contoh: Meja"
            onChange={(e) => setNamaProduk(e.target.value)}
            required
          />
          {errors.nama && (
            <span className="error" style={{ color: "red" }}>
              {errors.nama_produk}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="stok">Stok</label>
          <input
            type="number"
            id="stok"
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
          <label htmlFor="min_stok">Minimal Stok</label>
          <input
            type="number"
            id="min_stok"
            onChange={(e) => setMinStok(e.target.value)}
            required
          />

          {errors.min_stok && (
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
            onChange={(e) => setHarga(e.target.value)}
            required
          />
          {errors.harga && (
            <span className="error" style={{ color: "red" }}>
              {errors.harga}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="nama_kategori">Nama Kategori</label>
          <select
            id="nama_kategori"
            onChange={(e) => setKategori(e.target.value)}
            required
          >
            <option value="">-- Pilih Kategori --</option>
            {categories.map((e) => (
              <option value={e.id}>{e.nama}</option>
            ))}
          </select>

          {errors.kategori && (
            <span className="error" style={{ color: "red" }}>
              {errors.kategori}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="Gambar">Gambar</label>
          <input
            type="file"
            id="gambar"
            accept="image/*"
            onChange={handleChangeImage}
          />
          {preview && <img src={preview} alt="image-preview" width={220} />}
          {errors.global && (
            <span className="error" style={{ color: "red" }}>
              {errors.global}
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

export default AddProduk;
