import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import Register from "../pages/Auth/Register";
import Login from "../pages/Auth/Login";
import About from "../pages/Auth/About";
import Contact from "../pages/Auth/Contact";
import Favorites from "../pages/Favorites/Favorites";
import Products from "../pages/Products/Products";
import Custome from "../components/Custome/Custome";
import Msi from "../components/Msi/Msi";
import Desktops from "../components/Desktops/Desktops";
import Gaming from "../components/Gaming/Gaming";
import NewProduct from "../components/NewProduct/NewProduct";
import Checkout from "../components/checkout/Checkout";
import Catalog from "../pages/catalog/Catalog";
import Oplata from "../components/oplata/Oplata";
import Reviews from "../components/Reviews/Reviews";

const Mainroutes = () => {
  const routes = [
    {
      link: "/",
      element: <Home />,
    },

    {
      link: "/cotolog",
      element: <Catalog />,
    },

    {
      link: "/contact",
      element: <Contact />,
    },
    {
      link: "/login",
      element: <Login />,
    },
    {
      link: "/about",
      element: <About />,
    },
    {
      link: "/register",
      element: <Register />,
    },
    {
      link: "/favorites",
      element: <Favorites />,
    },

    {
      link: "/products",
      element: <Products />,
    },

    {
      link: "/custome",
      element: <Custome />,
    },

    {
      link: "/msi",
      element: <Msi />,
    },

    {
      link: "/desktops",
      element: <Desktops />,
    },

    {
      link: "/gaming",
      element: <Gaming />,
    },
    {
      link: "/new",
      element: <NewProduct />,
    },

    {
      link: "/checkout",
      element: <Checkout />,
    },

    {
      link: "/oplata",
      element: <Oplata />,
    },

    {
      link: "/reviews",
      element: <Reviews />,
    },
  ];
  return (
    <Routes>
      {routes.map((item) => (
        <Route path={item.link} element={item.element} />
      ))}
    </Routes>
  );
};

export default Mainroutes;
