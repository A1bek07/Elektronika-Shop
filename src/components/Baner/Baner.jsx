import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import scss from "./Baner.module.scss";
import ban from "../../assets/images/Group 56.svg";

const Baner = () => {
  return (
    <div id={scss.baner}>
      <div className="container">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          loop={true}
        >
          <SwiperSlide>
            <div className={scss.banerimg}>
              <img src={ban} alt="banner 1" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className={scss.banerimg}>
              <img
                src="https://img.freepik.com/free-psd/black-friday-facebook-cover-banner-template_120329-6571.jpg?semt=ais_hybrid&w=740&q=80"
                alt="banner 2"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className={scss.banerimg}>
              <img
                src="https://img.freepik.com/free-psd/black-friday-super-sale-web-banner-background-template_120329-5119.jpg?semt=ais_hybrid&w=740&q=80"
                alt="banner 2"
              />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default Baner;
