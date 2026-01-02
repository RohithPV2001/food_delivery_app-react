import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { orderAPI } from "../api/api";

function Cart() {
    const { cart, clearCart } = useContext(CartContext);
    const navigate = useNavigate();

    return (
        <div style={{ padding: "20px" }}>
            <h1>Your Cart</h1>

            {cart.length === 0 && <p>No items in cart</p>}

            {cart.map(item => (
                <div
                    key={item.id}
                    style={{ borderBottom: "1px solid #ddd", padding: "10px" }}
                >
                    <h3>{item.itemName}</h3>
                    <p>₹{item.price}</p>
                    <p>Qty: {item.quantity}</p>
                    <p>Total: ₹{item.price * item.quantity}</p>
                </div>
            ))}

            {cart.length > 0 && (
                <button
                    onClick={async () => {

                        const orderPayload = {
                            userId: 1, 
                            foodItems: cart.map(item => ({
                                id: item.id,
                                itemName: item.itemName,
                                itemDescription: item.itemDescription,
                                price: item.price,
                                restuarantId: item.restuarantId,
                                quantity: item.quantity,
                                veg: item.veg
                            })),
                            restuarant: cart[0]?.restuarant
                        };

                        try {
                            await orderAPI.post("/order/saveOrder", orderPayload);
                            clearCart();
                            toast.success("Order placed successfully!");
                            navigate("/home");
                        } catch (err) {
                            console.error("Order API Error:", err);
                            toast.error("Order failed!");
                        }
                    }}
                >
                    Place Order
                </button>

            )}
        </div>
    );
}

export default Cart;
