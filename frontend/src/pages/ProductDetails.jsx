import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axiosConfig";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get("/products")
      .then((response) => {
        const foundProduct = response.data.find(
          (item) => item.id === Number(id)
        );
        setProduct(foundProduct);
      })
      .catch((error) => console.error(error));
  }, [id]);

  if (!product) {
    return (
      <section className="flex min-h-screen items-center justify-center text-white">
        Product not found.
      </section>
    );
  }

  return (
    <>
      {message && (
        <div className="fixed right-6 top-24 z-50 rounded-xl bg-green-500 px-6 py-3 font-semibold text-white shadow-lg">
          {message}
        </div>
      )}

      <section className="min-h-screen px-8 pt-32">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div className="flex min-h-[500px] items-center justify-center rounded-[3rem] border border-white/10 bg-white/10">
            <span className="text-9xl">📱</span>
          </div>

          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm uppercase tracking-[0.4em] text-blue-400">
              Premium Device
            </p>

            <h1 className="mb-6 text-5xl font-bold">{product.name}</h1>

            <p className="mb-8 text-lg text-gray-400">
              {product.description}
            </p>

            <div className="mb-8 flex gap-8">
              <div>
                <p className="text-sm text-gray-400">Price</p>
                <p className="text-3xl font-bold text-white">
                  ${product.price}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-400">Stock</p>
                <p className="text-3xl font-bold text-blue-400">
                  {product.stock}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                addToCart(product);
                setMessage(`${product.name} added to cart`);

                setTimeout(() => {
                  setMessage("");
                }, 2000);
              }}
              className="w-full rounded-xl bg-white py-4 font-semibold text-black hover:bg-blue-500 hover:text-white"
            >
              Add To Cart
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetails;