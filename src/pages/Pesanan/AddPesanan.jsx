import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

const AddPesanan = () => {
  const navigate = useNavigate();

  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [tanggal, setTanggal] = useState(0);
  const [total, setTotal] = useState(0);
  const [noHp, setNoHp] = useState(0);

  const [pesanan, setPesanan] = useState([]);
  const [pelanggan, setPelanggan] = useState([]);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getPesanan();
    getPelanggan();
  }, []);

  const getPesanan = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/pesanan`);
      setPesanan(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getPelanggan = async () => {
    try {
      const resut = await axios.get(
        `${import.meta.env.VITE_API_URL}/pelanggan`,
      );
      setPelanggan(resut.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/pesanan`,
        {
          pelanggan_id: namaPelanggan,
          tanggal: tanggal,
          total: total,
          no_hp: noHp,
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
        <h3>Tambah Pesanan</h3>
      </div>

      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="nama">Nama Pelanggan</label>
          <select
            id="nama_pelanggan"
            onChange={(e) => setNamaPelanggan(e.target.value)}
            required
          >
            <option value="">-- Pilih Nama--</option>
            {pelanggan.map((e) => (
              <option value={e.id}>{e.nama}</option>
            ))}
          </select>
          {errors.nama && (
            <span className="error" style={{ color: "red" }}>
              {errors.namaPelanggan}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="total">Total</label>
          <input
            type="number"
            id="total"
            onChange={(e) => setTotal(e.target.value)}
            required
          />

          {errors.total && (
            <span className="error" style={{ color: "red" }}>
              {errors.total}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="tanggal">Tanggal</label>
          <input
            type="Date"
            id="tanggal"
            onChange={(e) => setTanggal(e.target.value)}
            required
          />
          {errors.stok && (
            <span className="error" style={{ color: "red" }}>
              {errors.tanggal}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="no_hp">No Hp</label>
          <input
            type="number"
            id="no_hp"
            onChange={(e) => setNoHp(e.target.value)}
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

export default AddPesanan;
