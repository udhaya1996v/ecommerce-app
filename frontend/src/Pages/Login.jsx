import { useState } from "react";
import { useNavigate, useLocation,Link } from "react-router-dom";
import API from "../api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const cleanEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail))
       {
      setError("Please enter a valid email address");
      return;
    }

    if (password.length < 8) 
      {
      setError("Password must contain at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/auth/login", {
        email: cleanEmail,
        password,
      });

      // Save login information through AuthContext
      login(response.data.user, response.data.token);

      setEmail("");
      setPassword("");

      // Redirect based on account role
     
if (response.data.user.role === "admin") {
  navigate("/admin/orders");
} else {
  navigate(location.state?.from || "/", {
    state: location.state?.checkoutState,
  });
}
    } 
    catch (error) 
    {
      setError(
        error.response?.data?.message || "Login failed. Please try again.",
      );
    } 
    finally
     {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg"
      >
        <h1 className="mb-2 text-center text-3xl font-bold text-slate-900">
          Welcome Back
        </h1>

        <p className="mb-8 text-center text-slate-500">
          Login to your E-Commerce Web Application account
        </p>

        <label className="mb-2 block font-semibold text-slate-700">Email</label>

        <input
          type="email"
          name="login-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="off"
          placeholder="Enter your email"
          required
          className="mb-5 w-full rounded-lg border border-slate-300 px-4 py-3"
        />

        <label className="mb-2 block font-semibold text-slate-700">
          Password
        </label>

        <input
          type="password"
          name="login-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          placeholder="Enter your password"
          required
          className="mb-4 w-full rounded-lg border border-slate-300 px-4 py-3"
        />

        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-amber-500 py-3 font-bold text-white hover:bg-amber-600 disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="mt-6 text-center text-slate-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-amber-600 hover:underline"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
