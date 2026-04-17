import axios from "axios";
import { useEffect, useState } from "react";
import "./LandingPage.css";
import { FcSearch } from "react-icons/fc";
import { TiShoppingCart } from "react-icons/ti";
import axiosInstance from "../../utils/AxiosInstance";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [active, setActive] = useState("Semua");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    setLoading(true);
    try {
      const [resCat, resProd] = await Promise.all([
        axiosInstance.get(`${import.meta.env.VITE_API_URL}/jenis-produk`),
        axiosInstance.get(`${import.meta.env.VITE_API_URL}/produk`),
      ]);

      setCategories(resCat.data.data);
      setProducts(resProd.data.data);
      setFilteredProducts(resProd.data.data);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };
  const handleFilter = (categoryName) => {
    setActive(categoryName);

    if (categoryName === "Semua") {
      setFilteredProducts(products);
    } else {
      const result = products.filter((product) => {
        const namaKatProduk = categories.find(
          (c) => c.id === product.jenis_produk_id,
        )?.nama;

        return namaKatProduk === categoryName;
      });
      setFilteredProducts(result);
    }
  };

  const handleCheckout = (product) => {
    navigate("/checkout", { state: { product: product } });
  };

  const categoryName = (jenis_produk_id) => {
    const kat = categories.find((c) => c.id === jenis_produk_id);
    return kat ? kat.nama : "-";
  };

  return (
    <div>
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            <div className="text">
              <h2
                style={{
                  background: "#0081cc",
                  color: "white",
                  padding: "5px 15px 5px 15px",
                  borderRadius: "10px",
                }}
              >
                P
              </h2>
            </div>
            <div className="menu">
              <p>PeTIK Niaga</p>

              <li>Beranda</li>
              <li>Produk</li>
              <li>Tentang</li>
              <li>Kontak</li>
            </div>
          </div>

          <div className="search">
            <FcSearch style={{ fontSize: "20px", marginTop: "3px" }} />
            <div className="left">
              <input type="text" placeholder="Cari produk..." />
            </div>
            <TiShoppingCart style={{ fontSize: "30px" }} />
            <button className="logout">Logout</button>
          </div>
        </nav>

        <section className="hero">
          <div className="hero-text">
            <h1>Belanja Mudah, Harga Terbaik</h1>
            <p>Temukan berbagai produk berkualitas di Petik Niaga</p>
            <button className="btn">Lihat Produk</button>
          </div>
        </section>

        <section className="kategori">
          <h2 style={{ color: "#2254a3" }}>Kategori</h2>

          <div className="kategori-list">
            <button
              className={`kategori-btn ${active === "Semua" ? "active" : ""}`}
              onClick={() => handleFilter("Semua")}
            >
              Semua
            </button>

            {loading ? (
              <p>Loading...</p>
            ) : (
              categories.map((item) => (
                <button
                  key={item.uuid}
                  className={`kategori-btn ${
                    active === item.nama ? "active" : ""
                  }`}
                  onClick={() => handleFilter(item.nama)}
                >
                  {item.nama}
                </button>
              ))
            )}
          </div>
        </section>

        <section className="product-display">
          {loading ? (
            <p>Loading produk...</p>
          ) : filteredProducts ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <div key={product.uuid} className="product-card">
                  <div className="card-image">
                    <img src={product.url} alt={product.nama} />
                  </div>
                  <div className="card-content">
                    <span className="card-category">
                      {categoryName(product.jenis_produk_id)}
                    </span>
                    <h3 className="card-title">{product.nama_barang}</h3>
                    <p className="card-stok">Stok: {product.stok}</p>
                    <p className="card-price">
                      Rp {product.harga?.toLocaleString("id-ID")}
                    </p>
                    <div className="card-buttons">
                      <button className="btn-cart">+ Keranjang</button>
                      <button
                        className="btn-buy"
                        onClick={() => handleCheckout(product)}
                      >
                        Beli
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p></p>
          )}
        </section>
      </div>
      <footer className="footer">
        <h3>Petik Niaga</h3>
        <p>Belanja mudah, harga terbaik, pengiriman cepat</p>
        <p className="copyright">© 2026 Petik Niaga. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
