import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

const AddPelanggan = () => {
  const navigate = useNavigate();

  const [pelanggan, setPelanggan] = useState([]);
  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [gender, setGender] = useState("");
  const [alamat, setAlamat] = useState(0);
  const [noHp, setNoHp] = useState(0);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getPelanggan();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/pelanggan`, {
        nama_pelanggan: namaPelanggan,
        gender,
        alamat,
        no_hp: noHp,
      });
      navigate(-1);
    } catch (error) {
      console.log(error.response.data);
    } finally {
      setLoading(false);
    }
  };

  const getPelanggan = async () => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/pelanggan`);
      setPelanggan(res.data.data);
    } catch (error) {
      console.log(error.response.data);
    }
  };
  return (
    <div className="users-page">
      <div className="users-header">
        <h3>Tambah Pelanggan</h3>
      </div>

      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="nama">Nama Pelanggan</label>
          <input
            type="text"
            id="nama"
            onChange={(e) => setNamaPelanggan(e.target.value)}
            required
          />
          {errors.nama && (
            <span className="error" style={{ color: "red" }}>
              {errors.nama_pelanggan}
            </span>
          )}
        </div>

          <div className="form-grid">
          <label htmlFor="gender">Gender</label>
          <select
            id="gender"
            onChange={(e) => {
              setGender(e.target.value);
            }}
            required
          >
            <option value="">-- Pilih gender --</option>
            <option value="P">Perempuan </option>
            <option value="L">Laki-Laki</option>
          </select>

          {errors.gender && (
            <span className="error" style={{ color: "red" }}>
              {errors.gender}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="alamat">Alamat</label>
          <input
            type="text"
            id="alamat"
            onChange={(e) => {
              setAlamat(e.target.value);
            }}
            required
          ></input>

          {errors.alamat && (
            <span className="error" style={{ color: "red" }}>
              {errors.alamat}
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
          {errors.noHp && (
            <span className="error" style={{ color: "red" }}>
              {errors.noHp}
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

export default AddPelanggan;
