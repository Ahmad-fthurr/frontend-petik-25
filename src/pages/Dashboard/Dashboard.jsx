import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import MyNavbar from "../../components/Nabvar/MyNavbar";
import "./Dashboard.css"; // Buat file ini atau taruh di App.css

const DashboardLayout = () => {
  return (
    <div className="container-main">
      <aside className="sidebar-wrapper">
        <Sidebar />
      </aside>
      <div className="content-wrapper">
        <header className="navbar-wrapper">
          <MyNavbar />
        </header>
        <main className="main-content">
          <Outlet /> 
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;