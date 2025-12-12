import { Outlet } from "react-router-dom";
import "./Layout.css";
import Sidebar from "../SideBar/Sidebar";
import Navbar from "../NavbarComponent/Navbar";

const Layout = () => {
  const roleName = "Admin"; 

  return (
    <div className="layout-container">
      <Sidebar />

      <div className="content-area">
        <Navbar roleName={roleName}/>

        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
