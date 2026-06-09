import scss from "./Contact.module.scss";

const Contact = () => {
  return (
    <div className={scss.contact}>
      <div className={scss.container}>
        <div className={scss.left}>
          <h2>Contact Us</h2>
          <p>
            We love hearing from you, our Shop customers. Please contact us and
            we will get back to you as soon as possible.
          </p>

          <form className={scss.form}>
            <div className={scss.row}>
              <div>
                <label>Your Name *</label>
                <input type="text" placeholder="Your Name" />
              </div>

              <div>
                <label>Your Email *</label>
                <input type="email" placeholder="Your Email" />
              </div>
            </div>

            <div>
              <label>Your Phone Number</label>
              <input type="tel" placeholder="Your Phone" />
            </div>

            <div>
              <label>What's on your mind? *</label>
              <textarea
                rows="5"
                placeholder="Just us a note and we’ll get back to you as quickly as possible"
              />
            </div>

            <button type="submit">Submit</button>
          </form>
        </div>

        <div className={scss.right}>
          <div className={scss.info}>
            <h4>Address:</h4>
            <p>Bishkek, Kyrgyzstan</p>
          </div>

          <div className={scss.info}>
            <h4>Phone:</h4>
            <a href="tel:+996709837266">+996 709 837 266</a>
          </div>

          <div className={scss.info}>
            <h4>We are open:</h4>
            <p>Mon - Thu: 9:00 AM - 5:30 PM</p>
            <p>Fri: 9:00 AM - 6:00 PM</p>
            <p>Sat: 11:00 AM - 5:00 PM</p>
          </div>

          <div className={scss.info}>
            <h4>E-mail:</h4>
            <a href="mailto:turusbek158@gmail.com">turusbek158@gmail.com</a>
          </div>

          <div className={scss.info}>
            <h4>Instagram:</h4>
            <a
              href="https://instagram.com/sagynbekov_00_"
              target="_blank"
              rel="noopener noreferrer"
            >
              @sagynbekov_00_
            </a>
          </div>

          <div className={scss.info}>
            <h4>WhatsApp:</h4>
            <a
              href="https://wa.me/996709837266"
              target="_blank"
              rel="noopener noreferrer"
            >
              +996 709 837 266
            </a>
          </div>

          <div className={scss.info}>
            <h4>Telegram:</h4>
            <a
              href="https://t.me/A1bek077"
              target="_blank"
              rel="noopener noreferrer"
            >
              @A1bek077
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
