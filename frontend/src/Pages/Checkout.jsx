import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Checkout() {
  const navigate = useNavigate();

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
      const response = await API.post("/orders", {
        shippingAddress: {
          ...form,
          fullName: form.fullName.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          state: form.state.trim(),
        },
      });

      alert(response.data.message);
      navigate("/orders");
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
            disabled={loading}
            className="w-full rounded-lg bg-amber-500 py-3 font-bold text-white hover:bg-amber-600 disabled:opacity-60"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
