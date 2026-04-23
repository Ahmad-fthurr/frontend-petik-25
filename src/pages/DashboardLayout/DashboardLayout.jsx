import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./DashboardLayout.css";
import { useEffect, useState } from "react";
import Nabvar from "../../components/Nabvar/Nabvar";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  useEffect(() => {
    const status = localStorage.getItem("isLogin");
    if (!status) {
      navigate("/login");
    }
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Nabvar search={search} setSearch={setSearch} />
        <main className="dashboard-content">
          {/* context itu global */}
          <Outlet context={{ search }} />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
