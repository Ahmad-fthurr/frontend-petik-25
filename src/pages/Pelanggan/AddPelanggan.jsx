import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

const AddPelanggan = () => {
  const navigate = useNavigate();

  const [kartu, setKartuList] = useState([]);
  const [selectedKartu, setSelectedKartu] = useState("");

  const [pelanggan, setPelanggan] = useState([]);
  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [gender, setGender] = useState("");
  const [noHp, setNoHp] = useState(0);
  const [alamat, setAlamat] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getPelanggan();
    getKartu();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/pelanggan`, {
        nama: namaPelanggan,
        gender,
        alamat,
        tgl_lahir: tanggalLahir,
        no_hp: noHp,
        kartu_id: selectedKartu,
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

  const getKartu = async () => {
    try {
      const resu = await axios.get(`${import.meta.env.VITE_API_URL}/kartu`);
      setKartuList(resu.data.data);
    } catch (error) {
      console.log(error.response);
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
          <label htmlFor="Date">Tanggal Lahir</label>
          <input
            type="Date"
            id="tanggal"
            onChange={(e) => {
              setTanggalLahir(e.target.value);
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
          <label htmlFor="kartu">Kartu</label>
          <select
            id="kartu"
            onChange={(e) => {
              setSelectedKartu(e.target.value);
            }}
            required
          >
            <option value="">-- Pilih Kartu --</option>
            {kartu.map((item) => (
              <option value={item.id}>{item.kode}</option>
            ))}
          </select>

          {errors.kode && (
            <span className="error" style={{ color: "red" }}>
              {errors.kode}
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
