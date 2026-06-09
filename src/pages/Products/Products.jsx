import scss from "./Products.module.scss";
import { useProduct } from "../../context/MainContext";
import { useState, useEffect } from "react";

const NewProduct = () => {
  const { addProduct, data, deleteProduct, readProduct } = useProduct();

  const [category, setCategory] = useState("all");

  const [form, setForm] = useState({
    title: "",
    price: "",
    image: "",
    category: "",
    description: "",
  });

  useEffect(() => {
    readProduct();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    // if (
    //   !form.title.trim() ||
    //   !form.price ||
    //   !form.category ||
    //   !form.description.trim()
    // ) {
    //   alert("CREATE PRODUCT!!!!");
    //   return;
    // }

    addProduct(form);

    setForm({
      title: "",
      price: "",
      image: "",
      category: "",
      description: "",
    });
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  const filteredProducts =
    category === "all"
      ? data
      : data?.filter((item) => item.category === category);

  return (
    <div className={scss.formWrapper}>
      {/* FORM */}
      <form onSubmit={handleSubmit} className={scss.form}>
        <h2>Create New Product</h2>

        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Product Title"
        />

        <input
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          type="number"
        />

        <input
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="Image URL"
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Product Description"
        />

        <select name="category" value={form.category} onChange={handleChange}>
          <option value="">Category</option>
          <option value="laptops">Laptops</option>
          <option value="processors">Processors</option>
          <option value="monitors">Monitors</option>
          <option value="keyboards">Keyboards</option>
          <option value="mice">Mice</option>
        </select>

        <button type="submit">Create</button>
      </form>

      {/* FILTER */}
      <div className={scss.filter}>
        {["all", "laptops", "processors", "monitors", "keyboards", "mice"].map(
          (cat) => (
            <button
              key={cat}
              className={category === cat ? scss.active : ""}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ),
        )}
      </div>

      {/* PRODUCTS */}
      <div className={scss.products}>
        {filteredProducts?.length === 0 ? (
          <h1>No Products...</h1>
        ) : (
          filteredProducts?.map((item) => (
            <div key={item._id} className={scss.blog}>
              <h1>{item.title}</h1>
              <h2>{item.price} som</h2>
              <p>{item.category}</p>
              <p>{item.description}</p>

              {item.image && <img src={item.image} alt={item.title} />}

              <button onClick={() => deleteProduct(item._id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NewProduct;
