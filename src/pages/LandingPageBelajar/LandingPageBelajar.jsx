import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/AxiosInstance";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

const LandingPageBelajar = () => {
  const navigate = useNavigate();

  const [produkList, setProdukList] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    getProduk();
    const token = localStorage.getItem("token");
    if (token) {
      setUser(jwtDecode(token));
    }
  }, []);

  const getProduk = async () => {
    try {
      const response = await axiosInstance.get(
        `${import.meta.env.VITE_API_URL}/produk`,
      );

      //   console.log(response);
      setProdukList(response.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleBeli = (uuid) => {
    if (!user) {
      navigate("/login");
      return;
    }
    navigate(`/checkout/${uuid}`);
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <div>
      <nav>
        <strong>PeTIK Niaga</strong>
        {user ? (
          <span>
            Halo, {user.username}
            <button onClick={handleLogout}>Logout</button>
          </span>
        ) : (
          <a href="/login">Masuk</a>
        )}
      </nav>
      <div>
        {produkList.map((produk) => (
          <div
            key={produk.id}
            style={{ border: "1px solid #ccc", margin: "8px", padding: "8px" }}
          >
            <h4>{produk.nama_barang}</h4>
            <p>Harga: {produk.harga}</p>
            <p>Stok: {produk.stok}</p>
            <button
              onClick={() => handleBeli(produk.uuid)}
              disabled={produk.stok === 0}
            >
              {produk.stok === 0 ? "Habis" : "Beli"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingPageBelajar;
