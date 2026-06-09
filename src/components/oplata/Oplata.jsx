import React, { useEffect, useState } from "react";
import scss from "./Oplata.module.scss";
import { NavLink } from "react-router-dom";

const Oplata = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`${scss.paymentContainer} ${isVisible ? scss.active : ""}`}>
      <div className={scss.bgGlowTop}></div>
      <div className={scss.bgGlowBottom}></div>

      <div className={scss.successCard}>
        <div className={scss.animationWrapper}>
          <div className={scss.circleGlow}></div>

          <div className={scss.successCircle}>
            <svg
              className={scss.checkmarkSvg}
              xmlns="http://w3.org"
              viewBox="0 0 52 52"
            >
              <circle
                className={scss.checkmarkCirclePath}
                cx="26"
                cy="26"
                r="25"
                fill="none"
              />
              <path
                className={scss.checkmarkCheck}
                fill="none"
                d="M14.1 27.2l7.1 7.2 16.7-16.8"
              />
            </svg>
          </div>

          <div className={scss.particles}>
            {[...Array(6)].map((_, i) => (
              <span
                key={i}
                className={`${scss.particle} ${scss[`p${i + 1}`]}`}
              ></span>
            ))}
          </div>
        </div>

        <div className={scss.textContainer}>
          <h1 className={scss.statusText}>Payment Successful</h1>
          <p className={scss.subText}>Your transaction has been completed</p>
        </div>
        <NavLink to="/">
          <button className={scss.doneButton}>Done</button>
        </NavLink>
      </div>
    </div>
  );
};

export default Oplata;
