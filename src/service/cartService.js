import axios from "axios";

const API_URL = "http://localhost:8081/api/cart";

const getAuthConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const addToCart = async (foodId) => {
  return await axios.post(API_URL, { foodId }, getAuthConfig());
};

export const getCart = async () => {
  return await axios.get(API_URL, getAuthConfig());
};

export const removeFromCart = async (foodId) => {
  return await axios.post(`${API_URL}/remove`, { foodId }, getAuthConfig());
};

export const clearCart = async () => {
  return await axios.delete(API_URL, getAuthConfig());
};
