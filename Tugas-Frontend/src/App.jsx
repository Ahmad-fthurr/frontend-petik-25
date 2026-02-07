import "./App.css";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import Search from "./components/Search/Search";
import TambahLayanan from "./components/TambahLayanan/Tambah";
import dataSekolah from "./posts.json";
import { useState } from "react";

function App() {
  const [dataGuru, setDataGuru] = useState(dataSekolah);
  const handleTambah = (guruBaru) => {
    // [Data Baru, ...Data Lama]
    // biar gak bingung 
    setDataGuru([guruBaru, ...dataGuru]); 
  };
  return (
    <>
      <Navbar gambar={"/images/logo-IC-250px.png"} />
      <div className="back">
        <div className="bungkusText">
          <p
            style={{
              fontWeight: "bold",
              color: "rgb(238, 255, 0)",
              paddingTop: "20px",
              fontSize: "25px",
              marginLeft: "30px",
            }}
          >
            Masa Depan Berawal dari Pilihan Tepat Hari Ini.
          </p>
          <p
            style={{
              fontWeight: "bold",
              color: "rgb(238, 255, 0)",
              padding: "35px",
              fontSize: "25px",
            }}
          >
            Pilih Masa Depan? Klik Sekarang!
          </p>

          <button
            className="buatan"
            type="submit"
            style={{
              fontWeight: "bold",
              border: "none",
              borderRadius: "5px",
              fontSize: "20px",
              padding: "5px",
              marginLeft: "40px",
              backgroundColor: "rgb(17, 185, 93)",
              color: "white",
            }}
          >
            Selengkapnya
          </button>
        </div>
      </div>

      <TambahLayanan setTambah={handleTambah} />

      <Search posts={dataGuru} />

      <Footer />
    </>
  );
}

export default App;
