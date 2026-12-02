import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import API from "../api";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      const response = await API.get("/orders/my-orders");
      console.log("MY ORDERS RESPONSE:", response.data);
      setOrders(response.data.orders || []);
    } 
    catch (error)
     {
      setError(error.response?.data?.message || "Failed to load orders");
    }
     finally 
     {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const cancelOrder = async (orderId) => {
    try {
      await API.put(`/orders/cancel/${orderId}`);
      await fetchOrders();
      alert("Order cancelled successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Unable to cancel order");
    }
  };

  if (loading)
     {
    return <p className="p-10 text-center">Loading orders...</p>;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={() => navigate("/")}
          className="mb-5 rounded-lg bg-amber-500 px-5 py-2 font-semibold text-white hover:bg-amber-600"
        >
          ← Back to Home
        </button>

        <h1 className="mb-8 text-3xl font-bold text-slate-900">My Orders</h1>

        {error && <p className="mb-4 text-red-600">{error}</p>}

        {orders.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow">
            <p className="mb-5 text-lg text-slate-600">
              You haven't placed any orders yet.
            </p>
            <Link
              to="/"
              className="rounded-lg bg-amber-500 px-6 py-3 font-semibold text-white"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order._id} className="rounded-xl bg-white p-6 shadow">
                <div className="mb-4 flex flex-wrap justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-900">
                      Order ID: {order._id}
                    </p>
                    <p className="text-sm text-slate-500">
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>

                  <span className="h-fit rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800">
                    {order.status}
                  </span>
                </div>

                <div className="space-y-3">
                  {order.items.map((item, index) => (
                    <div
                      key={item._id || index}
                      className="flex justify-between gap-4 border-b border-slate-100 pb-3"
                    >
                      <div>
                        <p className="font-semibold text-slate-800">
                          {item.name}
                        </p>
                        <p className="text-sm text-slate-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="font-semibold text-slate-900">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xl font-bold text-slate-900">
                    Total: ₹{order.totalAmount.toLocaleString("en-IN")}
                  </p>

                  {order.status === "Pending" && (
                    <button
                      onClick={() => cancelOrder(order._id)}
                      className="rounded-lg bg-red-100 px-5 py-2 font-semibold text-red-700 hover:bg-red-200"
                    >
                      Cancel Order
                    </button>
                  )}
                </div>

                <div className="mt-5 rounded-lg bg-slate-50 p-4">
                  <h3 className="mb-2 font-bold text-slate-800">
                    Shipping Address
                  </h3>
                  {order.shippingAddress ? (
                    <>
                      {order.shippingAddress.fullName}
                      <br />
                      {order.shippingAddress.address}
                      <br />
                      {order.shippingAddress.city},{" "}
                      {order.shippingAddress.state} -{" "}
                      {order.shippingAddress.pincode}
                      <br />
                      Phone: {order.shippingAddress.phone}
                    </>
                  ) : (
                    <p>Shipping address not available</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;
