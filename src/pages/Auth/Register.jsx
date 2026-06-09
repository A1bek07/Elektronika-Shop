import { useState } from "react";
import scss from "./Register.module.scss";
import logo from "../../assets/images/google.jpg";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { reducer, signUpWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");

  const hundlSave = () => {
    const obj = {
      name: name,
      Email: Email,
      Password: Password,
      id: Date.now(),
    };

    addProduct(obj);
    setPassword("");
    setName("");
    setEmail("");
  };

  async function handlReducer() {
    if (!Email || !Password) {
      return alert("Fill all fields!");
    }

    if (Password.length < 6) {
      return alert("Password must be at least 6 characters");
    }

    try {
      await reducer(Email.trim(), Password);

      setName("");
      setEmail("");
      setPassword("");

      console.log("Register success ✅");

      navigate("/");
    } catch (error) {
      console.log("Error:", error.code || error.message);
    }
  }

  return (
    <div>
      <div id={scss.register}>
        <div className="container">
          <div className={scss.register}>
            <div className={scss.inpRes}>
              <h1>Create an account</h1>
              <h3>Enter your details below</h3>

              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                placeholder="Name"
              />
              <br />

              <input
                onChange={(e) => setEmail(e.target.value)}
                value={Email}
                type="text"
                placeholder="Email or Phone Number"
              />
              <br />

              <input
                onChange={(e) => setPassword(e.target.value)}
                value={Password}
                type="password"
                placeholder="Password"
              />
              <br />

              <button id={scss.ok} onClick={handlReducer}>
                Create Account
              </button>
              <br />

              <button id={scss.google} onClick={() => signUpWithGoogle()}>
                <img src={logo} alt="" />
                Sign up with Google
              </button>

              <div className={scss.perehod}>
                <h2>Already have account?</h2>
                <a href="/login">Log in</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
