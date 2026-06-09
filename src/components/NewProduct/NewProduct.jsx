import scss from "./NewProduct.module.scss";
import { useProduct } from "../../context/MainContext";
import { useEffect } from "react";

const NewProduct = () => {
  const { data, deleteProduct, readProduct } = useProduct();

  useEffect(() => {
    readProduct();
  }, []);

  return (
    <div className="container">
      <section className={scss.products}>
        <div className={scss.top}>
          <h1>New Products</h1>
        </div>

        <div className={scss.list}>
          {data?.length === 0 ? (
            <h2 className={scss.empty}>No Products...</h2>
          ) : (
            data?.slice(0, 5).map((item, index) => (
              <div key={item._id || index} className={scss.card}>
                <p className={scss.stock}>● in stock</p>

                <div className={scss.image}>
                  <img src={item.image} alt={item.title} />
                </div>

                <div className={scss.rating}>
                  ⭐⭐⭐⭐☆ <span>Reviews (4)</span>
                </div>

                <h3 className={scss.title}>{item.title}</h3>

                <p className={scss.description}>{item.description}</p>

                <p className={scss.oldPrice}>{item.price} som</p>
                <h2 className={scss.price}>{item.price} som</h2>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default NewProduct;
