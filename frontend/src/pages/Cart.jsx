import { useCart } from "../context/CartContext";
import { useState } from "react";

const Cart = () => {
  const { cartItems, removeFromCart, checkout } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

 const handleCheckout = async () => {
   try {
     await checkout();

     setMessage("Order created successfully!");

     setTimeout(() => {
       setMessage("");
     }, 2500);

   } catch (error) {
     console.error(error);

     setMessage("Checkout failed!");

     setTimeout(() => {
       setMessage("");
     }, 2500);
   }
 };

const [message, setMessage] = useState("");

  return (
    <section className="min-h-screen px-8 pt-32">
        {message && (
          <div
            className={`fixed right-6 top-24 z-50 rounded-xl px-6 py-3 font-semibold text-white shadow-lg ${
              message.includes("failed")
                ? "bg-red-500"
                : "bg-green-500"
            }`}
          >
            {message}
          </div>
        )}
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-4xl font-bold">Your Cart</h1>

        {cartItems.length === 0 ? (
          <p className="text-gray-400">Your cart is empty.</p>
        ) : (
          <div className="space-y-5">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/10 p-6"
              >
                <div>
                  <h2 className="text-xl font-bold">{item.name}</h2>
                  <p className="text-gray-400">
                    ${item.price} x {item.quantity}
                  </p>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="rounded-xl border border-red-500 px-5 py-2 text-red-400 hover:bg-red-500 hover:text-white"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
              <p className="text-2xl font-bold">Total: ${total.toFixed(2)}</p>

              <button
                onClick={handleCheckout}
                className="rounded-xl bg-white px-8 py-3 font-semibold text-black hover:bg-blue-500 hover:text-white"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Cart;