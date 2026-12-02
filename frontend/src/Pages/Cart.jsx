import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function Cart() 
{
  const [cart, setCart] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch cart
  const fetchCart = async () => {
    try
     {
      const response = await API.get("/cart");
      setCart(response.data.items || []);
      setError("");
    } 
    catch (error)
     {
      if (error.response?.status === 404)
         {
        setCart([]);
      } 
      else
         {
        setError(error.response?.data?.message || "Failed to load cart");
      }
    } 
    finally 
    {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Update quantity
  const updateQuantity = async (productId, quantity) => {
    try {
      await API.put("/cart/update", {
        productId,
        quantity,
      });

      await fetchCart();
      setError("");
    } 
    catch (error)
     {
      setError(error.response?.data?.message || "Failed to update quantity");
    }
  };

  // Remove product
  const removeItem = async (productId) => {
    try {
      await API.delete(`/cart/remove/${productId}`);

      await fetchCart();
      setError("");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to remove product");
    }
  };

  // Calculate total
  const total = cart.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0,
  );

  if (loading) 
    {
    return <p className="p-10 text-center">Loading cart...</p>;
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

        <h1 className="mb-8 text-3xl font-bold text-slate-900">
          Shopping Cart
        </h1>

        {error && <p className="mb-4 text-red-600">{error}</p>}

        {cart.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow">
            <p className="mb-5 text-lg text-slate-600">Your cart is empty.</p>

            <Link
              to="/"
              className="rounded-lg bg-amber-500 px-6 py-3 font-semibold text-white"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-6 shadow"
                >
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {item.product?.name || "Product"}
                    </h2>

                    <p className="text-slate-500">
                      ₹{item.product?.price?.toLocaleString("en-IN")}
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.product._id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        className="rounded bg-slate-200 px-3 py-1 disabled:opacity-40"
                      >
                        −
                      </button>

                      <span className="font-semibold">{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.product._id, item.quantity + 1)
                        }
                        className="rounded bg-slate-200 px-3 py-1"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.product?._id)}
                      className="mt-3 text-sm font-semibold text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  <p className="text-lg font-bold text-slate-900">
                    ₹
                    {(
                      (item.product?.price || 0) * item.quantity
                    ).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl bg-white p-6 shadow">
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="mt-6 w-full rounded-lg bg-amber-500 py-3 font-bold text-white hover:bg-amber-600"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
