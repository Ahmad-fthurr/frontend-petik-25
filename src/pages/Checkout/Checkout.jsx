import React, { useState } from "react";
import "./Checkout.css";
import { useLocation, useNavigate } from "react-router-dom";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state;

  const [jumlah, setJumlah] = useState(1);

  if (!data) {
    return <h2>Data tidak ditemukan</h2>;
  }

  // gunakan optional chaining + default value
  const harga = data?.harga ?? 0;
  const total = harga * jumlah;

  return (
    <div className="order-container">
      <div className="header">
        <span onClick={() => navigate(-1)} className="back">
          ← Kembali
        </span>
        <p>Checkout</p>
      </div>
      <div className="bwah-header"></div>

      <div className="content">
        <div className="card1">
          <h3>Detail Produk</h3>

          <div className="produk">
            <img src={data?.url || "https://picsum.photos/100"} alt="" />
            <div>
              <small>{data?.kategori || "Kategori"}</small>
              <h4>{data?.nama_barang || "Nama Barang"}</h4>
              <p className="harga">
                Rp {Number(harga).toLocaleString("id-ID")}
              </p>
              <p>Stok: {data?.stok ?? 0}</p>
            </div>
          </div>
        </div>

        <div className="card2">
          <h3>Informasi Pembelian</h3>

          <label>Jumlah</label>
          <div className="jumlah">
            <button onClick={() => setJumlah(jumlah > 1 ? jumlah - 1 : 1)}>
              -
            </button>
            <p>{jumlah}</p>
            <button
              onClick={() =>
                setJumlah(jumlah < (data?.stok ?? jumlah) ? jumlah + 1 : jumlah)
              }
            >
              +
            </button>
          </div>

          <div className="summary">
            <div>
              <span>Harga Satuan</span>
              <span>Rp {Number(harga).toLocaleString("id-ID")}</span>
            </div>
            <div>
              <span>Jumlah</span>
              <span>{jumlah}</span>
            </div>
            <hr />
            <div className="total">
              <span>Total</span>
              <span>Rp {Number(total).toLocaleString("id-ID")}</span>
            </div>
          </div>

          <button
            className="btn-bayar"
            onClick={() =>
              navigate("/pembayaran", { state: { ...data, jumlah, total } })
            }
          >
            Lanjut Pembayaran →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
