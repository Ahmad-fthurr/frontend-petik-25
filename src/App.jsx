import { Route, Routes } from "react-router-dom";
import "./App.css";
import DashboardLayout from "./pages/DashboardLayout/DashboardLayout";
import Home from "./pages/Home/Home";
import AddDoa from "./pages/Home/AddDoa";
import EditDoa from "./pages/Home/EditDoa";
import Login from "./pages/Login/Login";
import LandingPage from "./pages/LandingPage/LandingPage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="/dashboard/add" element={<AddDoa />} />
          <Route path="/dashboard/edit/:id" element={<EditDoa />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
