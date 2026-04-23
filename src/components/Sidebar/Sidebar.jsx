import { NavLink } from "react-router-dom";
import "./Sidebar.css";


const Sidebar = () => {
  return (
    <div className="sidebar-content">
      <div className="logo-section">
        <span style={{marginLeft:"16px", fontWeight:"bold"}}>A-Doa</span>
      </div>
      <ul>
        <li>
          <NavLink to="/dashboard" end>
            Doa Harian
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
