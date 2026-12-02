import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { useAuth } from "../context/AuthContext";

function AdminOrders() 
{
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { logout } = useAuth();
  const handleLogout = () => {
  logout();
  navigate("/", { replace: true });
};

//fetch orders
  const fetchOrders = async () =>
     {
    try 
    {
      const response = await API.get("/orders");
      setOrders(response.data.orders || []);
    }
     catch (error) 
     {
      setError(
        error.response?.data?.message || "Unable to fetch orders"
      );
    } 
    finally 
    {
      setLoading(false);
    }
  };


  //update status

  const updateStatus = async (orderId, status) => {
  try {
    const response = await API.put(`/orders/${orderId}/status`, {
      status,
    });

    alert(response.data.message || "Order status updated!");
    fetchOrders();
  } 
  catch (error) 
  {
    alert(error.response?.data?.message || "Failed to update order status");
  }
};

  useEffect(() => {
    fetchOrders();
  }, []);
  // Dashboard statistics
const totalOrders = orders.length;

const pendingOrders = orders.filter(
  (order) => order.status === "Pending"
).length;

const deliveredOrders = orders.filter(
  (order) => order.status === "Delivered"
).length;

const totalSales = orders
  .filter((order) => order.status !== "Cancelled")
  .reduce(
    (total, order) => total + (Number(order.totalAmount) || 0),
    0
  );

  if (loading)
     {
    return <p className="p-8 text-center">Loading orders...</p>;
    }

  if (error) 
    {
    return <p className="p-8 text-center text-red-600">{error}</p>;
    }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
        
 <div className="mb-6 flex items-center justify-between gap-4">
  <div>
    <button
      onClick={() => navigate("/")}
      className="mb-4 rounded-lg bg-amber-500 px-5 py-2 font-semibold text-white hover:bg-amber-600"
    >
      ← Back to Home
    </button>

    <h1 className="text-3xl font-bold text-slate-900">
      Admin Orders
    </h1>
  </div>
</div>
     
<div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

  <div className="rounded-xl bg-white p-6 shadow">
    <p className="text-sm font-semibold text-slate-500">
      Total Orders
    </p>
    <h2 className="mt-2 text-3xl font-bold text-slate-900">
      {totalOrders}
    </h2>
  </div>

  <div className="rounded-xl bg-white p-6 shadow">
    <p className="text-sm font-semibold text-slate-500">
      Pending Orders
    </p>
    <h2 className="mt-2 text-3xl font-bold text-amber-500">
      {pendingOrders}
    </h2>
  </div>

  <div className="rounded-xl bg-white p-6 shadow">
    <p className="text-sm font-semibold text-slate-500">
      Delivered Orders
    </p>
    <h2 className="mt-2 text-3xl font-bold text-green-600">
      {deliveredOrders}
    </h2>
  </div>

  <div className="rounded-xl bg-white p-6 shadow">
    <p className="text-sm font-semibold text-slate-500">
      Total Sales
    </p>
    <h2 className="mt-2 text-3xl font-bold text-blue-600">
      ₹{totalSales.toLocaleString("en-IN")}
    </h2>
  </div>

</div>

      {orders.length === 0 ? (
        <p className="text-slate-600">No orders found.</p>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order._id}
              className="rounded-xl bg-white p-5 shadow"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
  <h2 className="break-all font-bold text-slate-900">
    Order ID: {order._id}
  </h2>

  <p className="text-sm text-slate-500">
    {new Date(order.createdAt).toLocaleString("en-IN")}
  </p>
</div>

<div className="mt-4 rounded-lg bg-slate-50 p-4">
  <h3 className="mb-2 font-bold text-slate-800">
    Customer & Shipping Details
  </h3>

  {order.shippingAddress ? (
    <>
      <p>Name: {order.shippingAddress.fullName}</p>
      <p>Phone: {order.shippingAddress.phone}</p>
      <p>Address: {order.shippingAddress.address}</p>
      <p>
        City: {order.shippingAddress.city},{" "}
        {order.shippingAddress.state}
      </p>
      <p>Pincode: {order.shippingAddress.pincode}</p>
    </>
  ) : (
    <p>Shipping details not available</p>
  )}
</div>
            <div className="mt-4">
  <label className="mb-2 block font-semibold">
    Order Status
  </label>

  <select
    value={order.status}
    onChange={(e) =>
      updateStatus(order._id, e.target.value)
    }
   className={`rounded-lg border p-2 font-semibold ${
  order.status === "Pending"
    ? "border-amber-300 bg-amber-50 text-amber-700"
    : order.status === "Processing"
    ? "border-blue-300 bg-blue-50 text-blue-700"
    : order.status === "Shipped"
    ? "border-purple-300 bg-purple-50 text-purple-700"
    : order.status === "Delivered"
    ? "border-green-300 bg-green-50 text-green-700"
    : "border-red-300 bg-red-50 text-red-700"
}`}
  >
    <option value="Pending">Pending</option>
    <option value="Processing">Processing</option>
    <option value="Shipped">Shipped</option>
    <option value="Delivered">Delivered</option>
    <option value="Cancelled">Cancelled</option>
  </select>
</div>

              <p>
                Total: ₹{order.totalAmount}
              </p>

              <p className="mt-2 font-semibold">Products:</p>

              {order.items?.map((item, index) => (
                <p key={item._id || index} className="text-slate-600">
                  {item.product?.name || "Product"} × {item.quantity}
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminOrders;