import "./App.css";
import Content from "./components/Content/Content";
import Content2 from "./components/Content/Content2";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <>
      <Navbar gambar={"/images/logo-IC-250px.png"} />
      <div className="back">
       
       <div className="bungkusText">

      <p style={{ fontWeight:"bold", color:"rgb(238, 255, 0)", paddingTop:"20px" , fontSize:"25px", marginLeft:"30px"}}>
        Masa Depan Berawal dari Pilihan Tepat Hari Ini.
      </p>
      <p
        style={{fontWeight:"bold", color: "rgb(238, 255, 0)", padding:"35px", fontSize:"25px"}}
        >
        Pilih Masa Depan? Klik Sekarang!
      </p>

      <button
      className="buatan"
      type="submit"
      style={{
        fontWeight:"bold",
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
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          width: "100%",
          gap: "740px",
          color: "black",
          marginTop:"10px"

        }}
      >
        <h2 className="bimbel">BIMBEL</h2>
      </div>

      <div className="ubah">
        <div className="guru">
          <Content
          foto={"/images/les.jpeg"}
          judul={"English learning lessons"}
          tengah={"Miss, kokom, S.H"}
          akhir=""

        
        />

        <Content
          foto={"/images/kes.jpeg"}
          judul={"Health learning lessons"}
          tengah="Saffira Ramadaniyati, S.Farm "
          akhir=""
          />
           <Content
          foto={"/images/pro.jpeg"}
          judul={"Coding lessons"}
          tengah="Farsa, S.Kom "
          akhir=""
          />
          </div>
            </div>
            <div  style={{
          display: "flex",
          justifyContent: "center",
          width: "100%",
          gap: "740px",
          color: "black",
          marginTop:"10px"

        }}>
            <h2 className="siswasiswi">Siswa & Siswi</h2>
            </div>
            <div className="gabung">
          <div className="siswa">
        <Content2
          foto={"/images/sis2.jpeg"}
          judul={"Yuli"}
          akhir="Pendidikan Bahasa"
          />
          <Content2
          foto={"/images/sis3.jpeg"}
          judul={"Dea"}
          akhir="Keperawatan"
          />
          <Content2
          foto={"/images/sis.jpeg"}
          judul={"Yohan"}
          akhir="Teknik Informatika"
          />
          </div>
        </div>

      <Footer />
    </>
  );
}

export default App;
