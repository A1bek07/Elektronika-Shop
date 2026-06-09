import scss from "./Custome.module.scss";
import img1 from "../../assets/images/Component 6.svg";
import { NavLink } from "react-router-dom";
import { useEffect } from "react";
import { useProduct } from "../../context/MainContext";

const Custome = () => {
  const { data, readProduct, addOrder } = useProduct();

  useEffect(() => {
    readProduct();
  }, []);

  const processors = data?.filter((item) => item.category === "processors");

  return (
    <div className={scss.customePage}>
      <div className="container">
        <div className={scss.custome}>
          <div className={scss.custometext}>
            <NavLink to="/custome" className={scss.img}>
              <img src={img1} alt="logo" />
            </NavLink>
          </div>

          <div className={scss.blogt}>
            <div className={scss.products}>
              {processors?.length === 0 ? (
                <h1 className={scss.empty}>No Processors...</h1>
              ) : (
                <div className={scss.list}>
                  {processors?.slice(0, 4).map((item) => (
                    <div key={item._id} className={scss.card}>
                      <p className={scss.stock}>In Stock</p>

                      <div className={scss.image}>
                        <img src={item.image} alt={item.title} />
                      </div>

                      <h2 className={scss.title}>{item.title}</h2>

                      {/* Дескрипшн ушул жерге кошулду */}
                      <p className={scss.description}>{item.description}</p>

                      <p className={scss.price}>{item.price} som</p>

                      {/* корзина */}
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
  );
};

export default Custome;
