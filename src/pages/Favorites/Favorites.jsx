import React, { useEffect, useState } from "react";
import scss from "./Favorites.module.scss";
import { useProduct } from "../../context/MainContext";
import { NavLink } from "react-router-dom";

const Favorites = () => {
  const { order, readOrder, deleteOrder, addChek } = useProduct();

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    readOrder();
  }, []);

  useEffect(() => {
    setCartItems(order);
  }, [order]);

  const handleCount = (id, action) => {
    const updated = cartItems.map((item) => {
      if (item._id === id) {
        let newCount = item.count || 1;
        if (action === "plus") newCount += 1;
        if (action === "minus" && newCount > 1) newCount -= 1;
        return { ...item, count: newCount };
      }
      return item;
    });
    setCartItems(updated);
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * (item.count || 1),
    0,
  );

  const shipping = cartItems.length > 0 ? 21 : 0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const clearCart = async () => {
    for (let item of order) {
      await deleteOrder(item._id);
    }
  };

  // 🔥 FIX 1: checkout data fix
  const handleCheckout = async () => {
    if (order.length === 0) return;

    // ✅ бардык товарды жөнөтүү (1 эмес)
    await addChek(cartItems);

    // ✅ cart тазалоо
    await clearCart();
  };

  return (
    <div className={scss.cart}>
      <h1 className={scss.title}>Shopping Cart</h1>

      <div className={scss.wrapper}>
        <div className={scss.left}>
          <div className={scss.tableHead}>
            <p>Item</p>
            <p>Price</p>
            <p>Qty</p>
            <p>Subtotal</p>
            <p></p>
          </div>

          <div className={scss.items}>
            {cartItems.length === 0 ? (
              <h2 className={scss.empty}>Cart is empty</h2>
            ) : (
              cartItems.map((item) => (
                <div key={item._id} className={scss.item}>
                  <div className={scss.product}>
                    <img src={item.image} alt={item.title} />
                    <div className={scss.info}>
                      <h3>{item.title}</h3>
                    </div>
                  </div>

                  <p className={scss.price}>{item.price} som</p>

                  <div className={scss.qty}>
                    <button onClick={() => handleCount(item._id, "minus")}>
                      -
                    </button>
                    <span>{item.count || 1}</span>
                    <button onClick={() => handleCount(item._id, "plus")}>
                      +
                    </button>
                  </div>

                  <p className={scss.subtotal}>
                    {(item.price * (item.count || 1)).toFixed(2)} som
                  </p>

                  <button
                    className={scss.remove}
                    onClick={() => deleteOrder(item._id)}
                  >
                    ✕
                  </button>
                </div>
              ))
            )}
          </div>

          <div className={scss.buttons}>
            <button className={scss.btnLight}>Continue Shopping</button>

            <button className={scss.btnDark} onClick={clearCart}>
              Clear Shopping Cart
            </button>
          </div>
        </div>

        <div className={scss.right}>
          <h2>Summary</h2>

          <div className={scss.form}>
            <label>Country</label>
            <select>
              <option>Australia</option>
              <option>Kyrgyzstan</option>
              <option>USA</option>
            </select>

            <label>State/Province</label>
            <input type="text" placeholder="Enter state" />

            <label>Zip/Postal Code</label>
            <input type="text" placeholder="Enter zip code" />
          </div>

          <div className={scss.discount}>
            <h3>Apply Discount Code</h3>
            <input type="text" placeholder="Enter discount code" />
            <button>Apply Discount</button>
          </div>

          <div className={scss.total}>
            <div className={scss.row}>
              <span>Subtotal</span>
              <span>{subtotal.toFixed(2)} som</span>
            </div>

            <div className={scss.row}>
              <span>Shipping</span>
              <span>{shipping.toFixed(2)} som</span>
            </div>

            <div className={scss.row}>
              <span>Tax (10%)</span>
              <span>{tax.toFixed(2)} som</span>
            </div>

            <div className={scss.rowTotal}>
              <span>Order Total</span>
              <span>{total.toFixed(2)} som</span>
            </div>
          </div>

          {/* 🔥 FIX 2: checkout now uses correct function */}
          <NavLink to="/checkout">
            <button className={scss.checkout} onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </NavLink>

          <button className={scss.paypal}>Checkout with Mbank</button>
        </div>
      </div>
    </div>
  );
};

export default Favorites;
