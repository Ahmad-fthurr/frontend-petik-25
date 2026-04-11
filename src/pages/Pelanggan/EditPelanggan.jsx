import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

const EditPelanggan = () => {
  const navigate = useNavigate();

  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [alamat, setAlamat] = useState("");
  const [noHp, setNoHp] = useState("");

  const [users, setUsers] = useState([]);
  const [selectUser, setSelectUser] = useState("");

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { uuid } = useParams();

  useEffect(() => {
    getPelangganByUUID();
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/users`);
    setUsers(res.data.data);
  };

  const getPelangganByUUID = async () => {
    setLoading(true);
    try {
      const produk = await axios.get(
        `${import.meta.env.VITE_API_URL}/pelanggan/${uuid}`,
      );

      setNamaPelanggan(produk.data.data.nama);
      setAlamat(produk.data.data.alamat);
      setNoHp(produk.data.data.no_hp);
      setSelectUser(produk.data.data.user_id);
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
      (await axios.put(`${import.meta.env.VITE_API_URL}/pelanggan/${uuid}`, {
        nama: namaPelanggan,
        alamat,
        no_hp: noHp,
        user_id: Number(selectUser),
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
        <h3>Edit Pelanggan</h3>
      </div>

      <form onSubmit={handleSubmit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="nama">Nama Pelanggan</label>
          <input
            type="text"
            id="nama"
            value={namaPelanggan}
            onChange={(e) => setNamaPelanggan(e.target.value)}
            required
          />
          {errors.namaPelanggan && (
            <span className="error" style={{ color: "red" }}>
              {errors.namaPelanggan}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="alamat">Alamat</label>
          <input
            type="text"
            id="alamat"
            value={alamat}
            onChange={(e) => setAlamat(e.target.value)}
            required
          />
          {errors.alamat && (
            <span className="error" style={{ color: "red" }}>
              {errors.alamat}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="no_hp">No Hp</label>
          <input
            type="text"
            id="no_hp"
            value={noHp}
            onChange={(e) => setNoHp(e.target.value)}
            required
          />
          {errors.noHp && (
            <span className="error" style={{ color: "red" }}>
              {errors.noHp}
            </span>
          )}
        </div>

        <label htmlFor="user_id">User</label>
        <select
          id="user_id"
          value={selectUser}
          onChange={(e) => setSelectUser(e.target.value)}
          required
        >
          <option value="">-- Pilih User --</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.username}
            </option>
          ))}
        </select>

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

export default EditPelanggan;
