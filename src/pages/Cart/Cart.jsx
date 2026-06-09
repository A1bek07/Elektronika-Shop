import React, { useEffect } from "react";
import { useProduct } from "../../context/MainContext";

const Cart = () => {
  const { order, readOrder, deleteOrder, increaseCount, decreaseCount } =
    useProduct();

  useEffect(() => {
    readOrder();
  }, []);

  const totalSum = order.reduce(
    (acc, item) => acc + Number(item.totalPrice) * item.count,
    0,
  );

  return (
    <div style={{ padding: "30px" }}>
      <h1>Cart</h1>

      {order.length === 0 ? (
        <h2>Cart empty</h2>
      ) : (
        order.map((item) => (
          <div
            key={item._id}
            style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
              marginBottom: "20px",
              border: "1px solid gray",
              padding: "15px",
            }}
          >
            <img src={item.image} alt="" width={120} />

            <div>
              <h3>{item.title}</h3>

              <p>
                <b>CPU:</b> {item.config?.cpu}
              </p>
              <p>
                <b>RAM:</b> {item.config?.ram}
              </p>
              <p>
                <b>SSD:</b> {item.config?.ssd}
              </p>

              <h4>Price: {item.totalPrice}</h4>

              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => decreaseCount(item)}>-</button>
                <h3>{item.count}</h3>
                <button onClick={() => increaseCount(item)}>+</button>
              </div>

              <button
                style={{ marginTop: "10px" }}
                onClick={() => deleteOrder(item._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}

      <h2>Total: {totalSum}</h2>
    </div>
  );
};

export default Cart;
