import { Link } from "react-router-dom";
import './Sidebar.css'
const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Management Panel</h2>

      <ul className="sidebar-menu">
        <li>
          <Link to="/users" className="sidebar-link">User Management</Link>
        </li>
        <li>
          <Link to="/tasks" className="sidebar-link">Task Management</Link>
        </li>
        <li>
          <Link to="/roles" className="sidebar-link">Role Management</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;