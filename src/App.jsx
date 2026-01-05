import "./App.css";
import Card from "./components/Card/Card";
// import Card2 from "./components/Card/Card2";
import Content from "./components/Content/Content";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <h3>Daftar Pelanggan</h3>

      <Content nama="Ucup" membership={"Platinum"} />
      <Content nama="Bambang" membership={"Gold"} />
      <Content nama="Budi" membership={"Silver"} />

      <h3>Yuk berlangganan membership!</h3>
    <div className="card-wrapper">
     <Card 
     title={"Free"} 
     price={"0"}
     benefit1={"Gratis tanpa biaya langganan"}
     benefit2={"Bisa melihat katalog & update terbaru"}
     benefit3={"Akses dasar ke fitur utama"}
     benefit4={"Dukungan komunitas"}
     />

     <Card 
     title={"Gold"} 
     isPopuler = {true}
     price={"100"}
     benefit1={"Prioritas layanan pelanggan"}
     benefit2={"Akses premium terpilih"}
     benefit3={"Promo & diskon khusus member"}
     benefit4={"Dukungan komintas di utamakan"}
     />

     <Card 
     title={"Platinum"} 
     price={"200"}
     benefit1={"Akses penuh fitur premium "}
     benefit2={"Prioritas tertinggi support & layanan"}
     benefit3={"Penawaran ekslusif & early access"}
     benefit4={"Promo & diskon khusus member"}
     />
     </div>

      {/*==== ini latihan === */}
      {/* <Card nama={"Silver"} angka={"$0"} />
      <br />
      <Card2 nama={"Platinum"} />
      <br />
      <Card nama={"Gold"} angka={"$180"} /> */}
        <br />
      <Footer />
    </>
  );
}

export default App;
