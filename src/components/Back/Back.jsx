import scss from "./Back.module.scss";
import img from "../../assets/images/Frame 49.svg";
import img2 from "../../assets/images/Frame 50.svg";
import { NavLink } from "react-router-dom";

const Back = () => {
  return (
    <div id={scss.back}>
      <div className="container">
        <div className={scss.back}>
          <div className={scss.blog}>
            <h5>‹ Back</h5>
            <p>Items 1-35 of 61</p>
          </div>
          <div className={scss.blog2}>
            <select>
              <option>Sort by Position</option>
              <option>Price</option>
            </select>
          </div>
          <div className={scss.img}>
            <NavLink>
              <img src={img} alt="" />
            </NavLink>
            <NavLink>
              <img src={img2} alt="" />
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Back;
