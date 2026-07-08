import axios from "axios";

const API_URL = "http://localhost:8081/api/foods";

/**
 * Get all food items
 */
export const fetchFoodList = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching food list:", error);
    throw error;
  }
};

/**
 * Get a single food item by ID
 */
export const getFoodById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching food with ID ${id}:`, error);
    throw error;
  }
};
