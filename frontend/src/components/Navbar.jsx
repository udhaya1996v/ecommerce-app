import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 px-6 py-4 text-white">
      <Link to="/" className="text-2xl font-extrabold tracking-wider">
        E-Commerce Web Application🛒
      </Link>

      <div className="flex flex-wrap items-center gap-5">
        <Link to="/" className="hover:text-amber-400">
          Home
        </Link>

      <Link
  to="/"
  state={{ resetProducts: true }}
  className="hover:text-amber-400"
>
  Products
</Link>

        <Link to="/cart" className="hover:text-amber-400">
          Cart
        </Link>

        {currentUser && currentUser.role !== "admin" && (
          <Link to="/orders" className="hover:text-amber-400">
            My Orders
          </Link>
        )}

        {currentUser?.role === "admin" && (
          <Link to="/admin/orders" className="hover:text-amber-400">
            Admin Orders
          </Link>
        )}

        {currentUser ? (
          <>
            <span className="font-semibold text-amber-400">
              Welcome, {currentUser.name}
            </span>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-amber-500 px-4 py-2 font-semibold hover:bg-amber-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-amber-400">
              Login
            </Link>

            <Link to="/register" className="hover:text-amber-400">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
