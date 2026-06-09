import scss from "./Home.module.scss";
import Baner from "../../components/Baner/Baner";
import NewProduct from "../../components/NewProduct/NewProduct";
import Custome from "../../components/Custome/Custome";
import Msi from "../../components/Msi/Msi";
import Desktops from "../../components/Desktops/Desktops";
import Gaming from "../../components/Gaming/Gaming";
import Imglog from "../../components/Imglog/Imglog";
import Follow from "../../components/Follow/Follow";
import Testimonial from "../../components/Testimonial/Testimonial";
import Mouse from "../../components/mouse/Mouse";

const Home = () => {
  return (
    <div id={scss.home}>
      <Baner />
      <NewProduct />
      <Custome />
      <Msi />
      <Desktops />
      <Gaming />
      <Mouse />
      <Imglog />
      <Follow />
      <Testimonial />
    </div>
  );
};

export default Home;
