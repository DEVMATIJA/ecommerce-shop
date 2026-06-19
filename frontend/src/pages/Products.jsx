import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { useCart } from "../context/CartContext";
import { useSearchParams } from "react-router-dom";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const { addToCart } = useCart();

  const [searchParams] = useSearchParams();

  const searchTerm =
    searchParams.get("search")?.toLowerCase() || "";

  useEffect(() => {
    api
      .get("/products")
      .then((response) => setProducts(response.data))
      .catch((error) => console.error(error));
  }, []);

  const filteredProducts = products.filter(
    (product) =>
      product.name?.toLowerCase().includes(searchTerm) ||
      product.description?.toLowerCase().includes(searchTerm)
  );

  return (
    <>
      {message && (
        <div className="fixed right-6 top-24 z-50 rounded-xl bg-green-500 px-6 py-3 font-semibold text-white shadow-lg">
          {message}
        </div>
      )}

      <section className="min-h-screen px-8 pt-32">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-4 text-4xl font-bold">Premium Products</h1>
          <p className="mb-10 text-gray-400">
            Products are loaded directly from Spring Boot backend.
          </p>

          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/10 p-10 text-center">
              <h2 className="text-2xl font-bold">No products found</h2>
              <p className="mt-2 text-gray-400">Try another search term.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl"
                >
                  <div className="mb-6 flex h-48 items-center justify-center rounded-2xl bg-black">
                    <span className="text-5xl">📱</span>
                  </div>

                  <Link to={`/products/${product.id}`}>
                    <h2 className="text-2xl font-bold hover:text-blue-400">
                      {product.name}
                    </h2>
                  </Link>
                  <p className="mt-2 text-gray-400">{product.description}</p>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xl font-bold">${product.price}</span>
                    <span className="text-sm text-gray-400">
                      Stock: {product.stock}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(product);
                      setMessage(`${product.name} added to cart`);

                      setTimeout(() => {
                        setMessage("");
                      }, 2000);
                    }}
                    className="mt-6 w-full rounded-xl bg-white py-3 font-semibold text-black hover:bg-blue-500 hover:text-white"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Products;