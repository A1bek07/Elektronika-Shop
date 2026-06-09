import { createContext, useContext, useState } from "react";
import axios from "axios";

const productContext = createContext();
export const useProduct = () => useContext(productContext);

const MainContext = ({ children }) => {
  const API = "https://api-crud.elcho.dev/api/v1/05141-0ef1d-96b46/laptops";

  const API_Order = "https://api-crud.elcho.dev/api/v1/e1d36-6b634-1da0b/cart";

  const API_Chekout =
    "https://api-crud.elcho.dev/api/v1/a653a-c34ea-c1509/check";

  const [data, setData] = useState([]);
  const [order, setOrder] = useState([]);
  const [chek, setChek] = useState([]);

  async function addProduct(newProduct) {
    await axios.post(API, newProduct);
    readProduct();
  }

  async function readProduct() {
    let res = await axios.get(`${API}?per_page=100`);
    setData(res.data.data);
  }

  async function deleteProduct(id) {
    await axios.delete(`${API}/${id}`);
    readProduct();
  }

  async function addOrder(product) {
    try {
      const newOrder = {
        title: product.title,
        price: product.price,
        image: product.image,
        count: 1,
      };

      await axios.post(API_Order, newOrder);
      readOrder();
    } catch (error) {
      console.log("Order error:", error.response?.data || error.message);
    }
  }

  async function readOrder() {
    let res = await axios.get(API_Order);
    setOrder(res.data.data);
  }

  async function deleteOrder(id) {
    await axios.delete(`${API_Order}/${id}`);
    readOrder();
  }

  //! Checkout
  async function addChek(newCheck) {
    await axios.post(API_Chekout, newCheck);
    readChek();
  }

  // async function readChek() {
  //   let res = await axios.get(API_Chekout);
  //   setChek(res.data.data);
  // }
  async function readChek() {
    try {
      let res = await axios.get(API_Chekout);
      const rawData = res.data.data;

      // API'ден келген татаал структураны таза массивге айлантабыз
      const cleanedData = rawData.flatMap((item) => {
        // Объекттин ичиндеги сандык ачкычтарды ("0", "1" ж.б.) гана бөлүп алабыз
        return Object.keys(item)
          .filter((key) => !isNaN(key))
          .map((key) => ({
            ...item[key],
            parentId: item._id, // Керек болсо негизги IDни сактап койсо болот
          }));
      });

      setChek(cleanedData);
    } catch (error) {
      console.error("Read Check Error:", error);
    }
  }

  async function deleteChek(id) {
    await axios.delete(`${API_Chekout}/${id}`);
    readChek();
  }

  const values = {
    data,
    order,
    chek,

    addProduct,
    readProduct,
    deleteProduct,

    addOrder,
    readOrder,
    deleteOrder,

    addChek,
    readChek,
    deleteChek,
  };

  return (
    <productContext.Provider value={values}>{children}</productContext.Provider>
  );
};

export default MainContext;
