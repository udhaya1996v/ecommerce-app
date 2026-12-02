import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../api";

function Checkout() 
{
  const navigate = useNavigate();
  const location = useLocation();
  const buyNowProduct = location.state?.buyNowProduct;
  const [buyNowQuantity, setBuyNowQuantity] = useState(location.state?.quantity || 1,);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [error, setError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const fields = [
    { name: "fullName", label: "Full Name" },
    { name: "phone", label: "Phone Number" },
    { name: "address", label: "Address" },
    { name: "city", label: "City" },
    { name: "state", label: "State" },
    { name: "pincode", label: "Pincode" },
  ];

  // Phone validation
  const validatePhone = (phone) => {
    if (!phone) return "";

    if (phone.length !== 10) {
      return "Phone number must contain exactly 10 digits";
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      return "Enter a valid Indian mobile number";
    }

    if (
      /^(\d)\1{9}$/.test(phone) ||
      phone === "1234567890" ||
      phone === "9876543210"
    ) {
      return "Enter a genuine mobile number";
    }

    return "";
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    let newValue = value;

    if (["phone", "pincode"].includes(name)) {
      newValue = value.replace(/\D/g, "");

      const maxLength = name === "phone" ? 10 : 6;
      newValue = newValue.slice(0, maxLength);
    }

    if (["fullName", "city", "state"].includes(name)) {
      newValue = value.replace(/[^a-zA-Z\s]/g, "");
    }

    setForm((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    if (name === "phone") {
      setPhoneError(validatePhone(newValue));
    }

    setError("");
  };

  // Validate all fields
  const validateForm = () => {
    const name = form.fullName.trim();
    const phone = form.phone.trim();
    const address = form.address.trim();
    const city = form.city.trim();
    const state = form.state.trim();
    const pincode = form.pincode.trim();

    if (
      !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(name) ||
      name.replace(/\s/g, "").length < 3
    ) {
      return "Enter a valid full name";
    }

    const phoneValidation = validatePhone(phone);

    if (phoneValidation) {
      setPhoneError(phoneValidation);
      return phoneValidation;
    }

    if (address.length < 5 || !/[a-zA-Z]/.test(address)) {
      return "Enter a valid address";
    }

    if (!/^[a-zA-Z\s]{2,}$/.test(city)) {
      return "Enter a valid city name";
    }

    if (!/^[a-zA-Z\s]{2,}$/.test(state)) {
      return "Enter a valid state name";
    }

    if (!/^[1-9]\d{5}$/.test(pincode)) {
      return "Enter a valid 6-digit Indian pincode";
    }

    return "";
  };

  // Place order
  const placeOrder = async (e) => {
    e.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setLoading(true);

    try {
      const orderData = {
        shippingAddress: {
          ...form,
          fullName: form.fullName.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          state: form.state.trim(),
        },
      };

      if (buyNowProduct) {
        orderData.productId = buyNowProduct._id;
        orderData.quantity = buyNowQuantity;
      }

      const response = await API.post("/orders", orderData);

      setSuccessMessage(response.data.message);

      setTimeout(() => {
        navigate("/orders");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-3xl font-bold text-slate-900">Checkout</h1>

        <p className="mb-8 text-slate-500">
          Enter your shipping details to place your order.
        </p>
        {buyNowProduct && (
          <div className="mb-6 rounded-xl border border-slate-200 p-4">
            <h2 className="mb-3 text-lg font-bold">Buy Now – Order Summary</h2>

            <h3 className="font-semibold">{buyNowProduct.name}</h3>

            <p className="mt-2 text-slate-600">
              Price: ₹{buyNowProduct.price.toLocaleString("en-IN")}
            </p>

            <div className="mt-4 flex items-center gap-4">
              <span className="font-semibold">Quantity:</span>

              <button
                type="button"
                disabled={buyNowQuantity <= 1}
                onClick={() =>
                  setBuyNowQuantity((prev) => Math.max(1, prev - 1))
                }
                className="rounded bg-slate-200 px-3 py-1"
              >
                −
              </button>

              <span className="font-bold">{buyNowQuantity}</span>

              <button
                type="button"
                disabled={buyNowQuantity >= buyNowProduct.stock}
                onClick={() =>
                  setBuyNowQuantity((prev) =>
                    Math.min(buyNowProduct.stock, prev + 1),
                  )
                }
                className="rounded bg-slate-200 px-3 py-1"
              >
                +
              </button>
            </div>

            <p className="mt-4 font-bold">
              Subtotal: ₹
              {(buyNowProduct.price * buyNowQuantity).toLocaleString("en-IN")}
            </p>
          </div>
        )}

        {successMessage && (
          <div className="fixed left-1/2 top-6 z-50 flex -translate-x-1/2 items-center gap-4 rounded-xl border border-green-200 bg-white px-7 py-5 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-xl font-bold text-green-600">
              ✓
            </div>

            <div>
              <p className="font-bold text-green-700">Success!</p>
              <p className="text-sm text-slate-600">{successMessage}</p>
            </div>
          </div>
        )}
        <form onSubmit={placeOrder}>
          {fields.map((field) => (
            <div key={field.name} className="mb-5">
              <label className="mb-2 block font-semibold text-slate-700">
                {field.label}
              </label>

              <input
                type="text"
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                required
                maxLength={
                  field.name === "phone"
                    ? 10
                    : field.name === "pincode"
                      ? 6
                      : undefined
                }
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500"
                placeholder={`Enter ${field.label.toLowerCase()}`}
              />

              {field.name === "phone" && phoneError && (
                <p className="mt-1 text-sm text-red-600">{phoneError}</p>
              )}
            </div>
          ))}

          {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={
              loading ||
              !!successMessage ||
              (buyNowProduct && buyNowProduct.stock < 1)
            }
            className="w-full rounded-lg bg-amber-500 py-3 font-bold text-white hover:bg-amber-600 disabled:opacity-60"
          >
            {loading
              ? "Placing Order..."
              : buyNowProduct && buyNowProduct.stock < 1
                ? "Out of Stock"
                : "Place Order"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
