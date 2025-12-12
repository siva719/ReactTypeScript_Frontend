import "./Navbar.css";

interface NavbarProps {
  roleName: string;
}

const Navbar = ({ roleName }: NavbarProps) => {
    // // const roleName = localStorage.get("roleName")
    // const roleName ="ADMIN"
  return (
    <div className="navbar">
      <span className="role-name">{roleName}</span>
      <span className="profile-icon">👤</span>
      <button className="logout-btn">Logout</button>
    </div>
  );
};

export default Navbar;
