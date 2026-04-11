import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Produk = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [currentpage, setCurrentPage] = useState(1);
  const [produk, setProduk] = useState([]);

  useEffect(() => {
    getProduct();
  }, []);

  const getProduct = async () => {
    try {
      const result = await axios.get(`${import.meta.env.VITE_API_URL}/produk`);
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/jenis-produk`,
      );
      setProduk(result.data.data);
      setCategories(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const categoryName = (jenis_produk_id) => {
    const category = categories.find((c) => c.id === jenis_produk_id);
    return category ? category.nama : "-";
  };

  const ITEMS_PER_PAGE = 10;

  const totalPages = Math.ceil(produk.length / ITEMS_PER_PAGE) || 1;

  const pagiData = produk.slice(
    (currentpage - 1) * ITEMS_PER_PAGE,
    currentpage * ITEMS_PER_PAGE,
  );

  const handleEdit = async (uuid) => {
    navigate(`/dashboard/produk/edit/${uuid}`);
  };

  const handleDelete = async (uuid) => {
    const msg = window.confirm("Yakin ingin menghapus Produk ini?");
    if (!msg) return;

    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/produk/${uuid}`);
      getProduct();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="produk-container">
      <h3>Daftar Produk</h3>
      <NavLink to="/dashboard/produk/add">Tambah Produk</NavLink>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Harga</th>
              <th>stok</th>
              <th>Kategori</th>
              <th>Gambar</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {pagiData.map((item, index) => (
              <tr key={item.uuid || index}>
                <td>{(currentpage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                <td>{item.nama_barang}</td>
                <td>Rp {item.harga.toLocaleString("id-ID")}</td>
                <td>{item.stok}</td>
                <td>{categoryName(item.jenis_produk_id)}</td>
                <td>{item.url && <img src={item.url} width={120} />}</td>
                {/* <td>
                  {
                    categories.find((cat) => cat.id === item.jenis_produk_id).nama
                  }
                // cara sendiri  </td> */}
                <td>
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(item.uuid)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(item.uuid)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button
          className="btn-page"
          disabled={currentpage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          &laquo; Prev
        </button>
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            className="btn-page"
            disabled={currentpage === i + 1}
            key={i}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button
          className="btn-page"
          disabled={currentpage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          &raquo; Next
        </button>
      </div>
    </div>
  );
};

export default Produk;
