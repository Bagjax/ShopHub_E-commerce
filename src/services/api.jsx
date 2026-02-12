import axios from "axios";
import { Currency } from "lucide-react";

const BASE_URL = "https://fakestoreapi.com";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getAllProducts = async () => {
  try {
    const response = await api.get("/products");
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const GetProductsById = async (id) => {
  try {
    const response = await api.get("/products/${id}");
    return response.data;
  } catch (error) {
    console.error("Error fetching product ${id}:", error);
    throw error;
  }
};

export const GetProductsByCategory = async (category) => {
  try {
    const response = await api.get("/products/category/$(category)");
    return response.data;
  } catch (error) {
    console.error("Error fetching product ${category}:", error);
    throw error;
  }
};

export const GetAllCategories = async (categories) => {
  try {
    const response = await api.get("/products/categories");
    return response.data;
  } catch (error) {
    console.error("Error fetching product categories:", error);
    throw error;
  }
};

export const formatPrice = (priceUSD) => {
  const priceIDR = priceUSD * 15000;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(priceIDR);
};

export default api;
