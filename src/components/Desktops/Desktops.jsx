import scss from "./Desktops.module.scss";
import img from "../../assets/images/Component 11.svg";
import { NavLink } from "react-router-dom";
import { useProduct } from "../../context/MainContext";
import { useEffect } from "react";

const Desktops = () => {
  const { data, deleteProduct, readProduct, addOrder } = useProduct();

  useEffect(() => {
    readProduct();
  }, []);

  const keyboards = data?.filter((item) => item.category === "keyboards");

  return (
    <div id={scss.custome}>
      <div className="container">
        <div className={scss.custome}>
          <div className={scss.custometext}>
            <div className={scss.img}>
              <NavLink to="/gaming">
                <img src={img} alt="title" />
              </NavLink>
            </div>
            <div className={scss.blogt}>
              <div className={scss.products}>
                {keyboards?.length === 0 ? (
                  <h1 className={scss.empty}>No keyboard...</h1>
                ) : (
                  <div className={scss.list}>
                    {keyboards?.slice(0, 4).map((item) => (
                      <div key={item._id} className={scss.card}>
                        <p className={scss.stock}>In Stock</p>

                        <div className={scss.image}>
                          <img src={item.image} alt={item.title} />
                        </div>

                        <h2 className={scss.title}>{item.title}</h2>

                        <p className={scss.description}>{item.description}</p>

                        <p className={scss.price}>{item.price} som</p>

                        <button
                          className={scss.cartBtn}
                          onClick={() => addOrder(item)}
                        >
                          Add to Cart
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Desktops;
