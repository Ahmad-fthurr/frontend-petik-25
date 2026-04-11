import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Kategori.css";
// Pastikan file petik.jpeg ada di folder src/assets/
import LogoPetik from "../../assets/petik.jpeg";

const Kategori = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getProductCategories();
  }, []);

  const getProductCategories = async () => {
    try {
      const result = await axios.get(
        "https://apiniaga.psjpetik.my.id/api/v1/jenis-produk",
      );
      setCategories(result.data.data);
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };

  return (
    <div className="kategori-container">
      <div className="kategori-top-bar">
        <div className="title-group">
          <h3>Daftar Kategori</h3>
        </div>

        <div className="action-group">
          <img src={LogoPetik} alt="Logo PeTIK" className="logo-above-btn" />
          <NavLink to="/dashboard/kategori/add" className="btn-add">
            Tambah Kategori
          </NavLink>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Gambar</th>
              <th className="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category, index) => (
              <tr key={category.id || index}>
                <td>{index + 1}</td>
                <td>{category.nama}</td>
                <td>
                  <img
                    src={category.url}
                    alt={category.nama}
                    width={80}
                    style={{ borderRadius: "8px" }}
                  />
                </td>
                <td>
                  <button className="btn-edit">Edit</button>
                  <button className="btn-delete">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Kategori;
