import { NavLink } from "react-router-dom";
import scss from "./Header.module.scss";
import lupa from "../../../assets/images/gg_search.svg";
import logo from "../../../assets/images/Logo (2).svg";
import userIcon from "../../../assets/images/Ellipse 8 (1).svg";
import { useAuth } from "../../../context/AuthContext";

import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import Badge, { badgeClasses } from "@mui/material/Badge";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useProduct } from "../../../context/MainContext";

const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -6px;
  }
`;

const Header = () => {
  const { user, logout } = useAuth();
  const { order } = useProduct();

  return (
    <div className={scss.wrapper}>
      <div className={scss.headerHeader}>
        <div className={scss.apple}>
          <h2>
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
          </h2>
          <a href="#">ShopNow</a>
        </div>

        <h2>English</h2>
        <input type="checkbox" />
      </div>

      <div className="container">
        <div className={scss.header}>
          <div className={scss.HeaderLogo}>
            <NavLink to="/">
              <img src={logo} alt="" />
            </NavLink>
          </div>

          <div className={scss.HeaderMenu}>
            <NavLink to="/">
              <p>Home</p>
            </NavLink>
            <NavLink to="/cotolog">
              <p>Catalog</p>
            </NavLink>
            <NavLink to="/contact">
              <p>Contact</p>
            </NavLink>
            <NavLink to="/about">
              <p>About</p>
            </NavLink>

            {!user && (
              <NavLink to="/register">
                <p>Register</p>
              </NavLink>
            )}

            {user && (
              <p
                onClick={logout}
                style={{
                  cursor: "pointer",
                  color: "black",
                  fontWeight: "600",
                  alignItems: "center",
                }}
              >
                Logout
              </p>
            )}

            <NavLink to="/products">
              <p>Products</p>
            </NavLink>
          </div>

          <div className={scss.HeaderBtn}>
            <NavLink to="/reviews">
              <button>Review</button>
            </NavLink>
          </div>

          <div className={scss.HeaderImg}>
            <NavLink to="/favorites">
              <IconButton>
                <ShoppingCartIcon fontSize="small" />
                <CartBadge
                  badgeContent={order.length}
                  color="primary"
                  overlap="circular"
                />
              </IconButton>
            </NavLink>

            {user && <img src={userIcon} alt="profile" />}
          </div>
        </div>
      </div>

      <hr />
    </div>
  );
};

export default Header;
