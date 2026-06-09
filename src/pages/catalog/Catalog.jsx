import { useState, useEffect } from "react";
import scss from "./Catalog.module.scss";
import { useProduct } from "../../context/MainContext";
import Baner from "../../components/Baner/Baner";

const Catalog = () => {
  const { data, readProduct, addOrder } = useProduct();

  const [price, setPrice] = useState(null);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    readProduct();
  }, []);

  const filtered = data?.filter((item) => {
    const matchesPrice = price ? Number(item.price) <= price : true;

    const matchesCategory =
      category === "all" ? true : item.category === category;

    const matchesSearch = item.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    return matchesPrice && matchesCategory && matchesSearch;
  });

  const categories = [
    { id: "laptops", name: "Laptops" },
    { id: "processors", name: "Processors" },
    { id: "monitors", name: "Monitors" },
    { id: "keyboards", name: "Keyboards" },
    { id: "mice", name: "Mice" },
  ];

  //! ADD TO CART
  const handleAddToCart = async (item) => {
    const newOrder = {
      title: item.title,
      image: item.image,
      price: item.price,
      count: 1,
    };

    await addOrder(newOrder);
  };

  return (
    <div className="container">
      <Baner />

      <div className={scss.catalog}>
        {/* SIDEBAR */}
        <div className={scss.sidebar}>
          <h3>Filters</h3>

          <button
            onClick={() => {
              setPrice(null);
              setCategory("all");
              setSearch("");
            }}
          >
            Clear All
          </button>

          <div className={scss.filter}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={category === cat.id ? scss.active : ""}
                onClick={() => setCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <p>Price up to:</p>

          <button onClick={() => setPrice(10000)}>10 000 som</button>
          <button onClick={() => setPrice(30000)}>30 000 som</button>
          <button onClick={() => setPrice(50000)}>50 000 som</button>
          <button onClick={() => setPrice(100000)}>100 000 som</button>
          <button onClick={() => setPrice(200000)}>200 000 som</button>
        </div>

        {/* CONTENT */}
        <div className={scss.content}>
          <div className={scss.search}>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className={scss.top}>
            <span>Items: {filtered?.length || 0}</span>
          </div>

          <div className={scss.grid}>
            {filtered?.map((item) => (
              <div key={item._id} className={scss.card}>
                <span className={scss.stock}>In Stock</span>

                <img src={item.image} alt={item.title} />

                <h4>{item.title}</h4>

                <p>{item.category}</p>

                <p className={scss.description}>{item.description}</p>

                <div className={scss.price}>
                  <span>{item.price} som</span>
                </div>

                <button
                  className={scss.cartBtn}
                  onClick={() => handleAddToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Catalog;
