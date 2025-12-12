import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import authService from "../../api/authService";
// import showToast from "../../utils/Toast";
import "./Signup.css";
import { RegisterPayload } from "../../Models/RequestPayLoad";

const Signup = () => {
  const navigate = useNavigate();

  const [details, setDetails] = useState<RegisterPayload >({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // try {
    //   await authService.register(details);
    //   showToast("Registered successfully!", "success");
    //   navigate("/login");
    // } catch (error) {
    //   showToast("Registration failed", "error");
    // }
  };

  return (
    <div className="register-container fadeIn">
      <form className="register-card" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={details.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={details.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="mobile"
          placeholder="Mobile Number"
          value={details.mobile}
          maxLength={10}
          onChange={(e) => {
            if (/^\d*$/.test(e.target.value)) handleChange(e);
          }}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={details.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>

        <p className="login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
