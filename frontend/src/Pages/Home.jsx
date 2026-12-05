import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../api";

function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const productImages = import.meta.glob("../assets/**/*", {
    eager: true,
    import: "default",
    query: "?url",
  });

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };

    fetchProducts();
  }, []);
  useEffect(() => {
    setSelectedCategory("All");
    setSearch("");

    if (location.state?.resetProducts) {
      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [location.key]);

  // Filter products by name
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });
  const categories = [...new Set(products.map((product) => product.category))];

  return (
    <>
      {/* GREEN SUCCESS TOAST */}
      {successMessage && (
        <div className="fixed left-1/2 top-6 z-50 flex -translate-x-1/2 items-center gap-4 rounded-xl border border-green-200 bg-white px-7 py-5 shadow-2xl">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-xl font-bold text-green-600">
            ✓
          </div>

          <div>
            <p className="text-lg font-bold text-green-700">Success!</p>
            <p className="mt-1 text-base text-slate-600">{successMessage}</p>
          </div>
        </div>
      )}

      {/* RED ERROR TOAST */}
      {errorMessage && (
        <div className="fixed left-1/2 top-6 z-50 flex -translate-x-1/2 items-center gap-4 rounded-xl border border-red-200 bg-white px-7 py-5 shadow-2xl">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-xl font-bold text-red-600">
            !
          </div>

          <div>
            <p className="text-lg font-bold text-red-700">Error!</p>
            <p className="mt-1 text-base text-slate-600">{errorMessage}</p>
          </div>
        </div>
      )}
      <div className="min-h-screen bg-white">
        {/* HERO SECTION */}
        <section className="flex min-h-[400px] items-center justify-center bg-gradient-to-r from-slate-900 to-slate-700 px-6 py-16 text-center">
          <div className="max-w-2xl">
            <p className="mb-4 font-semibold uppercase tracking-[4px] text-amber-400">
              Welcome to E-Commerce Web Application
            </p>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white md:text-6xl">
              Discover Products You'll Love
            </h1>

            <p className="mb-8 text-lg text-slate-300">
              Find your favourites, explore new arrivals, and enjoy shopping
              with E-Commerce Web Application
            </p>

            <button
              onClick={() =>
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="rounded-lg bg-amber-500 px-8 py-3 font-bold text-white hover:bg-amber-600"
            >
              Shop Now
            </button>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="px-8 py-16">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-slate-900">
            Shop by Category
          </h2>

          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  document.getElementById("products")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:border-amber-400"
              >
                <p className="mb-3 text-5xl">
                  {category === "Electronics"
                    ? "📱"
                    : category === "Fashion"
                      ? "👗"
                      : category === "Home & Living"
                        ? "🏠"
                        : "⌚"}
                </p>
                <h3 className="text-xl font-bold text-slate-900">{category}</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Explore collection
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="bg-slate-50 px-8 py-16">
          <div className="mx-auto max-w-7xl">
            {/* SEARCH */}
            <div className="mb-10">
              <div className="mb-6">
                <p className="font-semibold uppercase tracking-widest text-amber-600">
                  Our collection
                </p>

                <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
                  Discover Products
                </h2>
              </div>

              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full max-w-xl rounded-lg border border-slate-300 bg-white px-4 py-3 text-gray-800 outline-none focus:border-amber-500"
              />
            </div>

            <div className="mb-6 flex justify-end">
              <span className="text-sm text-slate-500">
                {filteredProducts.length} Products
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <div
                  key={product._id}
                  className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-40 sm:h-48 lg:h-56 items-center justify-center overflow-hidden bg-white p-3">
                    {product.image ? (
                      <img
                        src={
                          productImages[
                            `../assets/${product.image.split("assets/").pop()}`
                          ]
                        }
                        alt={product.name}
                        className="h-full w-full object-contain transition duration-300 hover:scale-105"
                      />
                    ) : (
                      <span className="text-6xl">🛍️</span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-sm font-semibold text-amber-600">
                      {product.category}
                    </p>

                    <h3 className="mt-2 min-h-[56px] text-xl font-bold text-slate-900 line-clamp-2">
                      {product.name}
                    </h3>
                   <p className="mt-2 min-h-[80px] text-sm leading-5 text-slate-500">
                      {product.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-5">
                      <span className="text-xl font-extrabold text-slate-900">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>

                      <span className="text-xs text-slate-500">
                        Stock: {product.stock}
                      </span>
                    </div>

                    <button
                      onClick={async () => {
                        try {
                          await API.post("/cart/add", {
                            productId: product._id,
                            quantity: 1,
                          });

                          setSuccessMessage(
                            "Product added to cart successfully!",
                          );

                          setTimeout(() => {
                            setSuccessMessage("");
                          }, 2000);
                        } catch (error) {
                          setErrorMessage(
                            error.response?.data?.message ||
                              "Please login to add products.",
                          );

                          setTimeout(() => {
                            setErrorMessage("");
                          }, 2000);
                        }
                      }}
                      className="mt-5 w-full rounded-lg bg-slate-900 py-3 font-semibold text-white transition hover:bg-amber-500"
                    >
                      Add to Cart
                    </button>
                    <button
                      disabled={product.stock < 1}
                      onClick={() => {
                        if (!currentUser) {
                          navigate("/login", {
                            state: {
                              from: "/checkout",
                              checkoutState: {
                                buyNowProduct: product,
                                quantity: 1,
                              },
                            },
                          });
                          return;
                        }

                        navigate("/checkout", {
                          state: {
                            buyNowProduct: product,
                            quantity: 1,
                          },
                        });
                      }}
                      className="mt-3 w-full rounded-lg bg-amber-500 py-3 font-semibold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-slate-400"
                    >
                      {product.stock < 1 ? "Out of Stock" : "Buy Now"}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <p className="mt-10 text-center text-lg text-slate-500">
                No products found.
              </p>
            )}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-slate-900 px-8 py-8 text-center text-slate-300">
          <h2 className="mb-2 text-xl font-bold text-white">
            E-Commerce Web Application 🛒
          </h2>
          <p>SHOP SMART. LIVE BETTER.</p>
          <p className="mt-3 text-sm">
            © 2026 E-Commerce Web Application. All rights reserved.
          </p>
        </footer>
      </div>
    </>
  );
}

export default Home;
