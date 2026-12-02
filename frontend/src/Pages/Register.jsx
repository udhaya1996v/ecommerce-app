import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();

    if (!/^[a-zA-Z\s]{3,}$/.test(name)) {
      setError("Username must contain at least 3 letters");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError("Enter a valid email address");
      return;
    }

    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(
        form.password,
      )
    ) {
      setError(
        "Password needs 8 characters, uppercase, lowercase, number and special character",
      );
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/auth/register", {
        name,
        email,
        password: form.password,
      });

      alert(response.data.message || "Registration successful!");

      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      navigate("/login");
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <form
        onSubmit={handleRegister}
        autoComplete="off"
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg"
      >
        <h1 className="mb-2 text-center text-3xl font-bold text-slate-900">
          Create Account
        </h1>

        <p className="mb-8 text-center text-slate-500">
          Join E-Commerce Web Application today
        </p>

        {[
          { name: "name", label: "Username", type: "text" },
          { name: "email", label: "Email", type: "email" },
          { name: "password", label: "Password", type: "password" },
          {
            name: "confirmPassword",
            label: "Confirm Password",
            type: "password",
          },
        ].map((field) => (
          <div key={field.name} className="mb-5">
            <label className="mb-2 block font-semibold text-slate-700">
              {field.label}
            </label>

            <input
              type={field.type}
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
              autoComplete={
                field.name === "password" || field.name === "confirmPassword"
                  ? "new-password"
                  : "off"
              }
              required
              minLength={
                field.name === "password" || field.name === "confirmPassword"
                  ? 8
                  : undefined
              }
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500"
              placeholder={`Enter ${field.label.toLowerCase()}`}
            />
          </div>
        ))}

        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-amber-500 py-3 font-bold text-white hover:bg-amber-600 disabled:opacity-60"
        >
          {loading ? "Creating Account..." : "Register"}
        </button>

        <p className="mt-6 text-center text-slate-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-amber-600 hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
