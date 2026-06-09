import scss from "./Mouse.module.scss";
import img from "../../assets/images/Component 11.svg";
import { NavLink } from "react-router-dom";
import { useProduct } from "../../context/MainContext";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

const Mouse = () => {
  const { t } = useTranslation();

  const { data, deleteProduct, readProduct, addOrder } = useProduct();

  useEffect(() => {
    readProduct();
  }, []);

  const mice = data?.filter((item) => item.category === "mice");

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
                {mice?.length === 0 ? (
                  <h1 className={scss.empty}>{t("no_mice")}</h1>
                ) : (
                  <div className={scss.list}>
                    {mice?.slice(0, 4).map((item) => (
                      <div key={item._id} className={scss.card}>
                        <p className={scss.stock}>{t("in_stock")}</p>

                        <div className={scss.image}>
                          <img src={item.image} alt={item.title} />
                        </div>

                        <h2 className={scss.title}>{item.title}</h2>

                        <p className={scss.description}>{item.description}</p>

                        <p className={scss.price}>
                          {item.price} {t("som")}
                        </p>

                        <button
                          className={scss.cartBtn}
                          onClick={() => addOrder(item)}
                        >
                          {t("add_to_cart")}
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

export default Mouse;
