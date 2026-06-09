import scss from "./Footer.module.scss";

const Footer = () => {
  return (
    <footer className={scss.footer}>
      <div className="container">
        <div className={scss.top}>
          <div className={scss.text}>
            <h1>Sign Up To Our Newsletter.</h1>
            <p>Be the first to hear about the latest offers.</p>
          </div>

          <div className={scss.subscribe}>
            <input type="email" placeholder="Your Email" />
            <button>Subscribe</button>
          </div>
        </div>

        <div className={scss.bottom}>
          <ul>
            <li className={scss.title}>Information</li>
            <li>About Us</li>
            <li>About Zip</li>
            <li>Privacy Policy</li>
            <li>Search</li>
            <li>Terms</li>
            <li>Orders and Returns</li>
            <li>Contact Us</li>
            <li>Advanced Search</li>
            <li>Newsletter Subscription</li>
          </ul>

          <ul>
            <li className={scss.title}>PC Parts</li>
            <li>CPUs</li>
            <li>Add On Cards</li>
            <li>Hard Drives (Internal)</li>
            <li>Graphic Cards</li>
            <li>Keyboards / Mice</li>
            <li>Cases / Cooling</li>
            <li>RAM (Memory)</li>
            <li>Software</li>
            <li>Speakers / Headsets</li>
            <li>Motherboards</li>
          </ul>

          <ul>
            <li className={scss.title}>Desktop PCs</li>
            <li>Custom PCs</li>
            <li>Servers</li>
            <li>MSI All-In-One PCs</li>
            <li>HP / Compaq PCs</li>
            <li>ASUS PCs</li>
            <li>Tecs PCs</li>
          </ul>

          <ul>
            <li className={scss.title}>Laptops</li>
            <li>Everyday Use Notebooks</li>
            <li>MSI Workstation Series</li>
            <li>MSI Prestige Series</li>
            <li>Tablets and Pads</li>
            <li>Netbooks</li>
            <li>Infinity Gaming Notebooks</li>
          </ul>

          <ul>
            <li className={scss.title}>Address</li>
            <li>Address: 1234 Street Address City</li>
            <li>Phones: (00) 1234 5678</li>
            <li>Mon-Thu: 9:00 AM – 5:30 PM</li>
            <li>Fri: 9:00 AM – 6:00 PM</li>
            <li>Sat: 11:00 AM – 5:00 PM</li>
            <li>E-mail: shop@email.com</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
