import scss from "./Testimonial.module.scss";

const Testimonial = () => {
  return (
    <section className={scss.testimonial}>
      <span className={scss.quote}>“</span>

      <p className={scss.text}>
        My first order arrived today in perfect condition. From the time I sent
        a question about the item to making the purchase, to the shipping and
        now the delivery, your company, Tecs, has stayed in touch. Such great
        service. I look forward to shopping on your site in the future and would
        highly recommend it.
      </p>

      <span className={scss.author}>- Tama Brown</span>

      <div className={scss.bottom}>
        <button className={scss.reviewBtn}>Leave Us A Review</button>

        <div className={scss.dots}>
          <span className={`${scss.dot} ${scss.active}`}></span>
          <span className={scss.dot}></span>
          <span className={scss.dot}></span>
          <span className={scss.dot}></span>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
