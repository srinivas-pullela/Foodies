import { createContext, useEffect, useState } from "react";
import { fetchFoodList } from "../service/foodService";
import axios from "axios";

export const StoreContext = createContext(null);

export const StoreContextProvider = (props) => {
  const [foodList, setFoodList] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const increaseQty = async (foodId) => {
    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [foodId]: (prevQuantities[foodId] || 0) + 1,
    }));

    console.log("Token =", token);
    console.log("Local Token =", localStorage.getItem("token"));

    await axios.post(
      `http://localhost:8081/api/cart`,
      { foodId },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  };

  const loadCartData = async (token) => {
    try {
      console.log("Loading cart with token:", token);

      const response = await axios.get("http://localhost:8081/api/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Cart API Response:", response.data);

      setQuantities(response.data.items || {});
    } catch (error) {
      console.log("Cart API Error:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    if (token) {
      console.log("Token changed:", token);
      loadCartData(token);
    }
    console.log("Current quantities:", quantities);
  }, [token]);

  const decreaseQty = (foodId) => {
    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [foodId]: Math.max(0, (prevQuantities[foodId] || 0) - 1),
    }));

    axios.post(
      `http://localhost:8081/api/cart/remove`,
      { foodId },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  };

  const removeFromCart = (foodId) => {
    setQuantities((prevQuantities) => {
      const updatedQuantities = { ...prevQuantities };
      delete updatedQuantities[foodId];
      return updatedQuantities;
    });
  };

  const contextValue = {
    foodList,
    increaseQty,
    decreaseQty,
    removeFromCart,
    quantities,
    token,
    setToken,
    setQuantities,
  };

  useEffect(() => {
    async function loadData() {
      const data = await fetchFoodList();
      setFoodList(data);

      const savedToken = localStorage.getItem("token");
      if (savedToken) {
        setToken(savedToken);
      }
    }

    loadData();
  }, []);

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};
