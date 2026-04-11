import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

const EditKartu = () => {
  const navigate = useNavigate();

  const [namaKartu, setNamaKartu] = useState("");
  const [kode, setKode] = useState("");
  const [diskon, setDiskon] = useState("");
  const [iuran, setIuran] = useState("");

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { uuid } = useParams();

  useEffect(() => {
    getkartuByUUID();
  }, []);

  const getkartuByUUID = async () => {
    setLoading(true);
    try {
      const kartu = await axios.get(
        `${import.meta.env.VITE_API_URL}/kartu/${uuid}`,
      );

      setNamaKartu(kartu.data.data.nama);
      setKode(kartu.data.data.kode);
      setDiskon(kartu.data.data.diskon);
      setIuran(kartu.data.data.iuran);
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
      (await axios.put(`${import.meta.env.VITE_API_URL}/kartu/${uuid}`, {
        nama: namaKartu,
        kode,
        diskon,
        iuran,
      }),
        navigate(-1));
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="users-page">
      <div className="users-header">
        <h3>Edit Kartu</h3>
      </div>

      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="nama">Nama Kartu</label>
          <input
            type="text"
            id="nama"
            value={namaKartu}
            onChange={(e) => setNamaKartu(e.target.value)}
            required
          />
          {errors.namaKartu && (
            <span className="error" style={{ color: "red" }}>
              {errors.namaKartu}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="Kode">Kode</label>
          <input
            type="text"
            id="kode"
            value={kode}
            onChange={(e) => setKode(e.target.value)}
            required
          />
          {errors.kode && (
            <span className="error" style={{ color: "red" }}>
              {errors.kode}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="diskon">Diskon</label>
          <input
            type="text"
            id="diskon"
            value={diskon}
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
            type="text"
            id="iuran"
            value={iuran}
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

export default EditKartu;
