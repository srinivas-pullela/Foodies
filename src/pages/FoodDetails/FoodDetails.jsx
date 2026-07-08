import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { getFoodById } from "../../service/foodService";
import { addToCart } from "../../service/cartService";
import { toast } from "react-toastify";

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { increaseQty } = useContext(StoreContext);

  const [data, setData] = useState({});

  useEffect(() => {
    const fetchFoodDetails = async () => {
      try {
        const food = await getFoodById(id);
        setData(food);
      } catch (error) {
        console.error("Error loading food details:", error);
      }
    };

    fetchFoodDetails();
  }, [id]);

  const addToCart = () => {
    increaseQty(data.id);
    navigate("/cart");
  };

  const handleAddToCart = async () => {
    try {
      await addToCart(data.id);

      increaseQty(data.id);

      toast.success("Added to cart");

      navigate("/cart");
    } catch (error) {
      console.error(error);
      toast.error("Unable to add item");
    }
  };

  return (
    <section className="py-5">
      <div className="container px-4 px-lg-5 my-5">
        <div className="row gx-4 gx-lg-5 align-items-center">
          <div className="col-md-6">
            <img
              className="card-img-top mb-5 mb-md-0"
              src={`http://localhost:8081/uploads/${data.imageUrl}`}
              alt={data.name}
            />
          </div>

          <div className="col-md-6">
            <div className="small mb-2">
              Category :
              <span className="badge text-bg-warning ms-2">
                {data.category}
              </span>
            </div>

            <h1 className="display-5 fw-bolder">{data.name}</h1>

            <div className="fs-4 mb-3">₹{data.price}</div>

            <p className="lead">{data.description}</p>

            <button className="btn btn-outline-dark" onClick={handleAddToCart}>
              <i className="bi bi-cart-fill me-2"></i>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FoodDetails;
