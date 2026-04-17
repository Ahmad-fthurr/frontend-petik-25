import { useLocation } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const location = useLocation();
  const product = location.state?.product;

  if (!product) return <p>Tidak ada produk yang di pilih</p>;

  return (
    <div className="Container">
      <div className="top-bar">
        <p> ← kembali</p>
        <h3>Checkout</h3>
      </div>
        <p>Anda akan membeli: {product.nama_barang}</p>
        <p>Harga: Rp {product.harga.toLocaleString("id-ID")}</p>
    </div>
  );
};

export default Checkout;
