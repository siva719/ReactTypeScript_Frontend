import { useState } from "react";
// import authService from "../../api/authService";
// import showToast from "../../utils/Toast";
import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../context/auth";
import './Login.css'

const Login = () => {
  const [details, setDetails] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();
  // const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDetails({
      ...details,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // try {
    //   const res = await authService.login(details);

    //   if (res.status === "success") {
    //     login(res.user, res.token);
    //     showToast(res.message, "green");
    //     navigate("/");
    //   }
    // } catch (err: any) {
    //   showToast(err.message, "red");
    //  }
  };

  return (
  <div className="login-container">
    <div className="login-card">
      <form onSubmit={handleLogin} className="login-form">
        <h2>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={details.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={details.password}
          onChange={handleChange}
        />

        <button type="submit">Login</button>
         <p className="register-link">
        Don’t have an account? <Link to="/register">Register</Link>
      </p>
      </form>
     
    </div>
  </div>
);
};

export default Login;
