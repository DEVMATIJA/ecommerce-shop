import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api
      .get("/orders")
      .then((response) => {
        setOrders(Array.isArray(response.data) ? response.data : []);
      })
      .catch((error) => {
        console.error("Orders error:", error);
        setOrders([]);
      });
  }, []);

  return (
    <section className="min-h-screen px-8 pt-32">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-4 text-4xl font-bold">My Orders</h1>

        <p className="mb-10 text-gray-400">
          Track your purchases and order history.
        </p>

        {orders.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/10 p-10 text-center backdrop-blur-xl">
            <h2 className="text-2xl font-bold">No orders yet</h2>
            <p className="mt-2 text-gray-400">
              Start shopping and your orders will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl"
              >
                <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <h2 className="text-2xl font-bold">
                      Order #{order.id}
                    </h2>

                    <p className="mt-1 text-sm text-gray-400">
                      {new Date(order.orderDate).toLocaleString()}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-gray-400">Total</p>
                    <p className="text-2xl font-bold text-blue-400">
                      ${order.totalPrice?.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {order.items?.map((item, index) => (
                    <div
                      key={item.id || index}
                      className="flex items-center justify-between rounded-2xl bg-black/40 p-4"
                    >
                      <div>
                        <p className="font-semibold">
                          Item #{index + 1}
                        </p>

                        <p className="text-sm text-gray-400">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="font-bold text-white">
                        ${item.price?.toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Orders;