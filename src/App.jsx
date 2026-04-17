import { Route, Routes } from "react-router-dom";
import "./App.css";
import Kategori from "./pages/Kategori/Kategori";
import DashboardLayout from "./pages/DashboardLayout/DashboardLayout";
import AddKategori from "./pages/Kategori/AddKategori";
import Produk from "./pages/Produk/Produk";
import Pesanan from "./pages/Pesanan/Pesanan";
import Pelanggan from "./pages/Pelanggan/Pelanggan";
import Kartu from "./pages/Kartu/Kartu";
import Users from "./pages/Users/Users";
import History from "./pages/History/History";
import EditKategori from "./pages/Kategori/EditKategori";
import AddProduk from "./pages/Produk/AddProduk";
import AddKartu from "./pages/Kartu/AddKartu";
import AddPelanggan from "./pages/Pelanggan/AddPelanggan";
import Dashboard from "./pages/Dashboard/Dashboard";
import AddPesanan from "./pages/Pesanan/AddPesanan";
import EditPesanan from "./pages/Pesanan/EditPesanan";
import AddUser from "./pages/Users/AddUser";
import Login from "./pages/Login/Login";
import LandingPage from "./pages/LandingPage/LandingPage";
import Checkout from "./pages/Checkout/Checkout";
import LandingPageBelajar from "./pages/LandingPageBelajar/LandingPageBelajar";
import CheckoutBelajar from "./pages/CheckoutBelajar/CheckoutBelajar";
import CheckoutSelesai from "./pages/CheckoutBelajar/CheckoutSelesai";

//  function versi terbaru
function App() {
  // di tempat ini untuk buat logika jangan di dalam return
  const a = 10;
  const b = 20;
  console.log(a + b);

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPageBelajar />} />
        <Route path="/checkout/:uuid" element={<CheckoutBelajar />} />
        <Route path="/checkout/selesai" element={<CheckoutSelesai />} />
        {/* <Route path="/checkout" element={<Checkout />} /> */}
        {/* <Route path="/" element={<LandingPage />} /> */}
        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />

          {/* Pesanan */}
          <Route path="/dashboard/pesanan" element={<Pesanan />} />
          <Route path="/dashboard/pesanan/add" element={<AddPesanan />} />
          <Route
            path="/dashboard/pesanan/edit/:uuid"
            element={<EditPesanan />}
          />

          {/* Produk */}
          <Route path="/dashboard/produk" element={<Produk />} />
          <Route path="/dashboard/produk/add" element={<AddProduk />} />
          <Route path="/dashboard/produk/edit" element={<h1>edit</h1>} />

          {/* Jenis Produk */}
          <Route path="/dashboard/kategori" element={<Kategori />} />
          <Route path="/dashboard/kategori/add" element={<AddKategori />} />
          <Route
            path="/dashboard/kategori/edit/:uuid"
            element={<EditKategori />}
          />

          {/* Pelanggan */}
          <Route path="/dashboard/pelanggan" element={<Pelanggan />} />
          <Route path="/dashboard/pelanggan/add" element={<AddPelanggan />} />

          {/* Kartu */}
          <Route path="/dashboard/kartu" element={<Kartu />} />
          <Route path="/dashboard/kartu/add" element={<AddKartu />} />

          {/* Users */}
          <Route path="/dashboard/users" element={<Users />} />
          <Route path="/dashboard/users/add" element={<AddUser />} />

          {/* History */}
          <Route path="/dashboard/history" element={<History />} />
        </Route>
      </Routes>
      {/* <h1>To-do List: &rarr; &#9728; </h1>
      <ol>
        <li>&clubs; Mengerjakan tugas front-end</li>
        <li>&spades; Mempelajari tutorial react js</li>
        <li>&diams; Murojaah</li>
      </ol> */}
    </>
  );
}

export default App;

//  Ini versi yang terlama Class

// class Footer extends Component {
//   render() {
//     return(
//       <footer>
//         <h3>Copyright &copy;2026 Developed by Ahmad fathurrahman Ramdhani &#10003; </h3>
//         <span>Make with &#10084; &#128152; &#9733;</span>
//       </footer>
//     )
//   }
// }
