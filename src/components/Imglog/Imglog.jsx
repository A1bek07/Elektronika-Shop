import scss from "./Imglog.module.scss";
import fr1 from "../../assets/images/Frame 22.svg";
import fr2 from "../../assets/images/Frame 23.svg";
import fr3 from "../../assets/images/Frame 26.svg";
import fr4 from "../../assets/images/Frame 27.svg";
import fr5 from "../../assets/images/Frame 34.svg";
import fr6 from "../../assets/images/Frame 25.svg";

const Imglog = () => {
  return (
    <div>
      <div className="container">
        <div className={scss.img}>
          <img src={fr1} alt="frame" />
          <img src={fr2} alt="frame" />
          <img src={fr3} alt="frame" />
          <img src={fr4} alt="frame" />
          <img src={fr5} alt="frame" />
          <img src={fr6} alt="frame" />
        </div>
      </div>
    </div>
  );
};

export default Imglog;
