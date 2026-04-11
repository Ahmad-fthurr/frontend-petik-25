import { Route, Routes } from "react-router-dom";
import "./App.css";
import Kategori from "./pages/Kategori/Kategori";
import DashboardLayout from "./pages/Dashboard/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<h1>Hello Word</h1>} />


      <Route path="/dashboard" element={<DashboardLayout />}>

        <Route index element={<h1>Selamat Datang di Dashboard</h1>} />

        <Route path="kategori" element={<Kategori />} />

        <Route path="pesanan" element={<h1>Pesanan</h1>} />

        <Route path="produk" element={<h1>Produk</h1>} />

        <Route path="pelanggan" element={<h1>Pelanggan</h1>} />

        <Route path="kartu" element={<h1>Kartu</h1>} />

        <Route path="users" element={<h1>Users</h1>} />
        
        <Route path="history" element={<h1>History</h1>} />
      </Route>
    </Routes>
  );
}

export default App;