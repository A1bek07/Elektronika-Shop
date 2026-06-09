import React from "react";
import scss from "./About.module.scss";
import img from "../../assets/images/Rectangle 54.svg";
import img2 from "../../assets/images/Rectangle 11.svg";
import logo from "../../assets/images/Frame 205.svg";
import tema from "../../assets/images/Group 174.svg";
import img3 from "../../assets/images/Rectangle 11 (1).svg";
import img4 from "../../assets/images/Rectangle 13 (1).svg";
import img5 from "../../assets/images/Rectangle 11 (2).svg";

const About = () => {
  return (
    <div>
      <div className={scss.abot_tema}>
        <h1>About Us</h1>
      </div>
      <div className={scss.blog}>
        <div className={scss.blog_text}>
          <h1>A Family That Keeps On Growing</h1>
          <div className={scss.p1}>
            <p>
              We always aim to please the home market, supplying great computers
              and hardware at great prices to non-corporate customers, through
              our large Melbourne CBD showroom and our online store.
            </p>
          </div>
          <div className={scss.p2}>
            <p>
              Shop management approach fosters a strong customer service focus
              in our staff. We prefer to cultivate long-term client
              relationships rather than achieve quick sales, demonstrated in the
              measure of our long-term success.
            </p>
          </div>
        </div>
        <div className={scss.blog_img}>
          <img src={img} alt="" />
        </div>
      </div>
      <div className={scss.blog2}>
        <div className={scss.blog_img}>
          <img src={img2} alt="" />
        </div>
        <div className={scss.blog_text}>
          <div className={scss.tema}>
            <img src={logo} alt="" />
            <h1>Shop.com</h1>
          </div>
          <p>
            Shop.com is a proudly Australian owned, Melbourne based supplier of
            I.T. goods and services, operating since 1991. Our client base
            encompasses individuals, small business, corporate and government
            organisations. We provide complete business IT solutions, centred on
            high quality hardware and exceptional customer service.
          </p>
        </div>
      </div>
      <div className={scss.blog3}>
        <div className={scss.blog_text}>
          <div className={scss.tema}>
            <img src={tema} alt="" />
            <h1>Now You're In Safe Hands</h1>
          </div>
          <p>
            Experience a 40% boost in computing from last generation. MSI
            Desktop equips the 10th Gen. Intel® Core™ i7 processor with the
            upmost computing power to bring you an unparalleled gaming
            experience. *Performance compared to i7-9700. Specs varies by model.
          </p>
        </div>
        <div className={scss.blog_img}>
          <img src={img3} alt="" />
        </div>
      </div>

      <div className={scss.blog4}>
        <div className={scss.blog_img}>
          <img src={img4} alt="" />
        </div>
        <div className={scss.blog_text}>
          <div className={scss.tema}>
            <img src={logo} alt="" />
            <h1>The Highest Quality of Products</h1>
          </div>
          <p>
            We guarantee the highest quality of the products we sell. Several
            decades of successful operation and millions of happy customers let
            us feel certain about that. Besides, all items we sell pass thorough
            quality control, so no characteristics mismatch can escape the eye
            of our professionals.
          </p>
        </div>
      </div>
      <div className={scss.blog3}>
        <div className={scss.blog_text}>
          <div className={scss.tema}>
            <img src={tema} alt="" />
            <h1>We Deliver to Any Regions</h1>
          </div>
          <p>
            We deliver our goods all across Australia. No matter where you live,
            your order will be shipped in time and delivered right to your door
            or to any other location you have stated. The packages are handled
            with utmost care, so the ordered products will be handed to you safe
            and sound, just like you expect them to be.
          </p>
        </div>
        <div className={scss.blog_img}>
          <img src={img5} alt="" />
        </div>
      </div>
    </div>
  );
};

export default About;
