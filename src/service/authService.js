import axios from "axios";

const API_URL = "http://localhost:8081/api";

export const registerUser = async (data) => {
  return await axios.post(`${API_URL}/register`, data);
};

export const loginUser = async (data) => {
  return await axios.post(`${API_URL}/auth/login`, data);
};
