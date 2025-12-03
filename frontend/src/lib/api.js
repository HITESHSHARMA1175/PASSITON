import axios from "axios";

const API = import.meta.env.VITE_API_URL + "/get-products";

export const fetchProducts = async () => {
  const res = await axios.get(API);
  return res.data.products;
};
