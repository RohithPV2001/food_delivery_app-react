import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { itemsAPI } from "../api/api";
import { CartContext } from "../context/CartContext";

function Menu() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [items, setItems] = useState([]);
    const [restaurant, setRestaurant] = useState(null);
    const [quantities, setQuantities] = useState({});
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        itemsAPI.get(`/foodItem/fetchWithRestuarantId/${id}`)
            .then(res => {
                setItems(res.data.foodItemList);
                setRestaurant(res.data.restuarant);
            })
            .catch(err => console.error(err));
    }, [id]);

    return (
        <div style={{ padding: "20px" }}>

            <button
                onClick={() => {
                    items.forEach(item => {
                const qty = quantities[item.id] || 0;
                        if (qty > 0) addToCart(item, qty);
                    });
                    navigate("/cart");
                }}
                style={{
                    marginBottom: "15px",
                    padding: "10px 16px",
                    background: "green",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer"
                }}
            >
                Checkout
            </button>

            <h1>Menu</h1>

            {restaurant && (
                <div style={{ marginBottom: "20px" }}>
                    <h2>{restaurant.name}</h2>
                    <p>{restaurant.address}</p>
                </div>
            )}

            {items.map(item => {
                const qty = quantities[item.id] || 0;

                return (
                    <div
                        key={item.id}
                        style={{ borderBottom: "1px solid #ddd", padding: "10px" }}
                    >
                        <h3>{item.itemName}</h3>
                        <p>{item.itemDescription}</p>
                        <p>₹{item.price}</p>

                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <button
                                onClick={() =>
                                    setQuantities(q => ({
                                        ...q,
                                        [item.id]: Math.max(0, (q[item.id] || 0) - 1)
                                    }))
                                }
                            >
                                -
                            </button>

                            <strong>{qty}</strong>

                            <button
                                onClick={() =>
                                    setQuantities(q => ({
                                        ...q,
                                        [item.id]: (q[item.id] || 0) + 1
                                    }))
                                }
                            >
                                +
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default Menu;
