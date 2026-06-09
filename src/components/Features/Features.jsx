import scss from "./Features.module.scss";
import img from "../../assets/images/Support.svg";
import img2 from "../../assets/images/Account.svg";
import img3 from "../../assets/images/Saving.svg";

const Features = () => {
  return (
    <div id={scss.features}>
      <div className="container">
        <div className={scss.features}>
          <div className={scss.blog}>
            <img src={img} alt="" />
            <h4>Product Support</h4>
            <p>
              Up to 3 years on-site warranty available for your peace of mind.
            </p>
          </div>
          <div className={scss.blog}>
            <img src={img2} alt="" />
            <h4>Personal Account</h4>
            <p>
              With big discounts, free delivery and a dedicated support
              specialist.
            </p>
          </div>
          <div className={scss.blog}>
            <img src={img3} alt="" />
            <h4>Amazing Savings</h4>
            <p>
              Up to 70% off new Products, you can be sure of the best price.
            </p>
          </div>
        </div>
        <div className={scss.top}></div>
      </div>
    </div>
  );
};

export default Features;
