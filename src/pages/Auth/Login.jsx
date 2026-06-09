import { useState } from "react";
import scss from "./Login.module.scss";
import { useAuth } from "../../context/AuthContext";
import { NavLink, useNavigate } from "react-router-dom";

const Login = () => {
  const { reducer } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      return alert("Fill in all fields!");
    }

    if (password.length < 6) {
      return alert("Password must be at least 6 characters");
    }

    try {
      await reducer(email.trim(), password);

      setEmail("");
      setPassword("");

      console.log("Login success ");

      navigate("/");
    } catch (error) {
      console.log("Error:", error.code || error.message);
    }
  };

  return (
    <div id={scss.login}>
      <div className={scss.form}>
        <h1>Login</h1>

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="Email Address"
        />

        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
        />

        <NavLink to="/register">
          <p className={scss.forgot}>Forgot password?</p>
        </NavLink>

        <button onClick={handleLogin} className={scss.mainBtn}>
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
