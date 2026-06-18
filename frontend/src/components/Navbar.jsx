import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const { cartItems } = useCart();

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setMenuOpen(false);
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/products?search=${search}`);
      setSearch("");
      setMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" className="text-xl font-bold tracking-wide">
          DevPieces
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-white md:hidden"
        >
          ☰
        </button>

        <div className="hidden items-center gap-6 text-sm text-gray-300 md:flex">
          <Link to="/" className="hover:text-white">Home</Link>
          <Link to="/products" className="hover:text-white">Products</Link>

          <Link to="/cart" className="relative hover:text-white">
            Cart
            {totalItems > 0 && (
              <span className="absolute -right-5 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>

          <Link to="/orders" className="hover:text-white">Orders</Link>

          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-44 rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none placeholder:text-gray-400"
            />
          </form>

          {!isLoggedIn ? (
            <>
              <Link to="/login" className="hover:text-white">Login</Link>
              <Link to="/register" className="hover:text-white">Register</Link>
            </>
          ) : (
            <button onClick={handleLogout} className="hover:text-white">
              Logout
            </button>
          )}
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-black px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5 text-gray-300">
            <Link onClick={() => setMenuOpen(false)} to="/">Home</Link>
            <Link onClick={() => setMenuOpen(false)} to="/products">Products</Link>
            <Link onClick={() => setMenuOpen(false)} to="/cart">
              Cart {totalItems > 0 && `(${totalItems})`}
            </Link>
            <Link onClick={() => setMenuOpen(false)} to="/orders">Orders</Link>

            <form onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-gray-400"
              />
            </form>

            {!isLoggedIn ? (
              <>
                <Link onClick={() => setMenuOpen(false)} to="/login">Login</Link>
                <Link onClick={() => setMenuOpen(false)} to="/register">Register</Link>
              </>
            ) : (
              <button onClick={handleLogout} className="text-left">
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;