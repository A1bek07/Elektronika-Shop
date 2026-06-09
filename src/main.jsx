import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import MainContext from "./context/MainContext.jsx";
import AuthContext from "./context/AuthContext.jsx";
// import "./i18n.js";

createRoot(document.getElementById("root")).render(
  <AuthContext>
    <MainContext>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MainContext>
  </AuthContext>,
);
