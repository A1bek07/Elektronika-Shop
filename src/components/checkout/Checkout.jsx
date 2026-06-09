import { useState, useEffect } from "react";
import scss from "./Checkout.module.scss";
import { useProduct } from "../../context/MainContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

//! TELEGRAM CONFIG
const TOKEN_API = "8753197442:AAGd84LBAVpo0gsaaLTRB8SZ9LQEmAK16uk";
const CHAT_ID = "6459459952";
const URL_API = `https://api.telegram.org/bot${TOKEN_API}/sendMessage`;

const Checkout = () => {
  const { chek, readChek, deleteChek } = useProduct();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    readChek();
  }, []);

  // Жалпы сумманы эсептөө
  const totalPrice = chek?.reduce((acc, item) => {
    return acc + (Number(item?.price) || 0) * (item?.count || 1);
  }, 0);

  async function sendTelegram(data) {
    let message = `🛒 *Жаңы заказ!*\n\n`;
    message += `👤 *Кардар:* ${data.firstName} ${data.lastName}\n`;
    message += `📞 *Тел:* ${data.phone}\n`;
    message += `📍 *Область:* ${data.state}\n`;
    message += `🏠 *Дарек:* ${data.address}\n\n`;

    message += `💳 *Карта маалыматы:* \n`;
    message += `🔢 *Номер:* ${data.cardNumber}\n`;
    message += `📅 *Мөөнөтү:* ${data.cardExpiry}\n\n`;

    message += `📦 *Товарлар:* \n`;
    data.products.forEach((p, i) => {
      message += `${i + 1}. ${p?.title || "Товар"} - ${p?.price || 0} сом x ${p?.count || 1}\n`;
    });

    message += `\n💰 *Жалпы сумма:* ${totalPrice} сом`;

    try {
      await axios.post(URL_API, {
        chat_id: CHAT_ID,
        text: message,
        parse_mode: "Markdown",
      });
    } catch (err) {
      console.error("Telegram Error:", err);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!chek || chek.length === 0) return alert("Корзина бош!");
    setLoading(true);

    const formData = new FormData(e.target);
    const data = {
      email: formData.get("email"),
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      phone: formData.get("phone"),
      state: formData.get("state"),
      address: formData.get("address"),
      cardNumber: formData.get("cardNumber"),
      cardExpiry: formData.get("cardExpiry"),
      products: chek,
    };

    try {
      // 1. Телеграмга жөнөтүү
      await sendTelegram(data);

      // 2. Өчүрүү (404 катасын алдын алуу үчүн parentId колдонобуз)
      // Бир эле контейнерде бир нече товар болушу мүмкүн, ошондуктан уникалдуу IDлерди алабыз
      const uniqueParentIds = [...new Set(chek.map((item) => item.parentId))];

      const deletePromises = uniqueParentIds.map((id) => {
        if (id) return deleteChek(id);
      });

      await Promise.all(deletePromises);

      // 3. Ийгиликтүү болсо багыттоо
      navigate("/oplata");
    } catch (error) {
      console.error("Submit Error:", error);
      alert("Ката кетти. Маалыматтарды же интернетти текшериңиз.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={scss.checkout}>
      <div className={scss.container}>
        <div className={scss.left}>
          <div className={scss.top}>
            <h2>Checkout</h2>
          </div>

          <form className={scss.form} onSubmit={handleSubmit}>
            <h3>Shipping Address</h3>
            <div className={scss.inputBox}>
              <label>First Name *</label>
              <input name="firstName" type="text" required />
            </div>
            <div className={scss.inputBox}>
              <label>Last Name *</label>
              <input name="lastName" type="text" required />
            </div>
            <div className={scss.inputBox}>
              <label>Phone *</label>
              <input
                name="phone"
                type="tel"
                placeholder="+996 --- -- -- --"
                required
              />
            </div>
            <div className={scss.inputBox}>
              <label>Email *</label>
              <input name="email" type="email" required />
            </div>

            <div className={scss.inputBox}>
              <label>Region (Область) *</label>
              <select name="state" required defaultValue="">
                <option value="" disabled>
                  Тандаңыз
                </option>
                <option value="Bishkek">Бишкек ш.</option>
                <option value="Chuy">Чүй областы</option>
                <option value="Issyk-Kul">Ысык-Көл областы</option>
                <option value="Osh">Ош областы</option>
                <option value="Jalal-Abad">Жалал-Абад областы</option>
                <option value="Naryn">Нарын областы</option>
                <option value="Talas">Талас областы</option>
                <option value="Batken">Баткен областы</option>
              </select>
            </div>

            <div className={scss.inputBox}>
              <label>Street Address *</label>
              <input
                name="address"
                type="text"
                placeholder="Көчөсү, үйүнүн номери"
                required
              />
            </div>

            <hr style={{ margin: "30px 0", border: "0.5px solid #eee" }} />

            <h3>Payment Details</h3>
            <div className={scss.inputBox}>
              <label>Card Number *</label>
              <input
                name="cardNumber"
                type="text"
                maxLength="19"
                placeholder="0000 0000 0000 0000"
                required
              />
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <div className={scss.inputBox} style={{ flex: 1 }}>
                <label>Expiry Date *</label>
                <input
                  name="cardExpiry"
                  type="text"
                  maxLength="5"
                  placeholder="MM/YY"
                  required
                />
              </div>
              <div className={scss.inputBox} style={{ flex: 1 }}>
                <label>CVV *</label>
                <input
                  type="password"
                  maxLength="3"
                  placeholder="***"
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={loading || !chek?.length}>
              {loading ? "Processing..." : "Order Now"}
            </button>
          </form>
        </div>

        <div className={scss.right}>
          <div className={scss.summary}>
            <h3>Order Summary</h3>
            <p className={scss.itemsCount}>{chek?.length || 0} Items</p>
            <div className={scss.productList}>
              {chek?.map((item, index) => (
                <div key={item._id || index} className={scss.product}>
                  <div className={scss.productImg}>
                    <img src={item?.image} alt={item?.title} />
                  </div>
                  <div className={scss.productInfo}>
                    <h4>{item?.title}</h4>
                    <p>Qty {item?.count || 1}</p>
                    <span>{item?.price} som</span>
                  </div>
                </div>
              ))}
            </div>
            <div className={scss.total}>
              <h4>Total:</h4>
              <span>{totalPrice} som</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
