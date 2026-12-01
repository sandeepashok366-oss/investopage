import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Navigation from "../components/Navigation";
import Rating from "./Rating";
import ProductReviews, { Stars } from "../components/ProductReviews";

import {useCart} from "../context/CartContext";
const CLOTHING_ENDPOINTS = [
  "https://dummyjson.com/products/category/mens-shirts?limit=10",
  "https://dummyjson.com/products/category/womens-dresses?limit=10",
  "https://dummyjson.com/products/category/tops?limit=10",
];

const formatDummyProduct = (data) => ({
  id: data.id,
  reviewKey: `dummy-${data.id}`,
  title: data.title,
  price: data.price,
  description: data.description,
  category: data.category,
  image: data.images?.[0] || data.thumbnail,
  rating: data.rating || 0,
  ratingCount: data.reviews?.length || 0,
  reviews: data.reviews || [],
});

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();
  const source = location.state?.source;
  


  




  
  useEffect(() => {
    if (!id) return;

    const fetchDummy = async () => {
      const res = await fetch(`https://dummyjson.com/products/${id}`);
      if (!res.ok) throw new Error("Unable to load product");
      return res.json();
    };

    const handleProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        if (source === "beauty" || source === "dummy") {
          setProduct(formatDummyProduct(await fetchDummy()));
          return;
        }

        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (res.ok) {
          const text = await res.text();
          if (text) {
            const data = JSON.parse(text);

            
            const dummy = await fetchDummy().catch(() => null);

            setProduct({
              id: data.id,
              reviewKey: `fakestore-${data.id}`,
              title: data.title,
              price: data.price,
              description: data.description,
              category: data.category,
              image: data.image,
              rating: data.rating?.rate || 0,
              ratingCount: data.rating?.count || 0,
              reviews: dummy?.reviews || [],
            });
            return;
          }
        }

        setProduct(formatDummyProduct(await fetchDummy()));
      } catch (err) {
        setError(err.message || "Product load error");
      } finally {
        setLoading(false);
      }
    };

    handleProduct();
  }, [id, source]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  
  useEffect(() => {
    const fetchSimilarProducts = async () => {
      try {
        const responses = await Promise.all(
          CLOTHING_ENDPOINTS.map((url) => fetch(url).then((res) => res.json())),
        );

        const dummyClothing = responses.flatMap((data) =>
          (data.products || []).map((item) => ({
            id: item.id,
            title: item.title,
            price: item.price,
            category: item.category,
            image: item.images?.[0] || item.thumbnail,
            rating: item.rating || 0,
            ratingCount: item.reviews?.length || 0,
          })),
        );

        const filtered = dummyClothing
          .filter((item) => String(item.id) !== String(id))
          .slice(0, 8);

        setSimilarProducts(filtered);
      } catch (err) {
        console.error("Similar products load error:", err);
      }
    };

    fetchSimilarProducts();
  }, [id]);

  const {addToCart} = useCart();


  if (loading) {
    return (
      <div className="min-h-screen bg-[#f6f7ee]">
        <Navigation />
        <p className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 text-sm sm:text-base">
          Product is loading...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f6f7ee]">
        <Navigation />
        <p className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 text-sm sm:text-base text-red-600">
          {error}
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f6f7ee]">
        <Navigation />
        <p className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 text-sm sm:text-base text-red-600">
          Product not found
        </p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#f6f7ee] text-black">
      <Navigation />

      <main className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-5 sm:py-8 lg:py-10">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-4 sm:mb-6 px-3.5 py-2 rounded-md border border-gray-400 bg-white text-xs sm:text-sm font-medium cursor-pointer hover:bg-gray-100 transition"
        >
          ← Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-5 sm:gap-6">
          <section className="flex flex-col gap-5 sm:gap-7 min-w-0 border border-gray-200 rounded-xl p-4 sm:p-6 lg:p-8 bg-white shadow-2xs">
            <div className="flex items-center justify-center h-56 sm:h-72 md:h-80 lg:h-96 bg-[#f6f7ee] rounded-lg p-4 sm:p-6 border border-gray-200/80">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>

            <div className="flex flex-col gap-2.5 sm:gap-3.5">
              <span className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-gray-500">
                {product.category}
              </span>

              <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold leading-snug text-gray-900">
                {product.title}
              </h1>

              {/* Average rating */}
              <div className="flex items-center gap-2 text-sm">
                <Stars value={product.rating} />
                <span className="font-semibold">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-gray-500">
                  ({product.ratingCount} ratings)
                </span>
              </div>

              <p className="text-base sm:text-xl font-bold text-green-700">
                ₹{product.price}
              </p>

              <p className="text-xs sm:text-sm lg:text-base text-gray-700 leading-relaxed">
                {product.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-3 sm:mt-5">
                <button
                  type="button"
                  onClick={()=>addToCart(product)}
                  className="w-full sm:w-auto px-6 py-2.5 sm:py-3 border border-gray-800 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer hover:bg-gray-100 transition"
              
              >
                  Add to Cart
                </button>
                <button
                  type="button"
                  className="w-full sm:w-auto px-6 py-2.5 sm:py-3 bg-black text-white rounded-lg text-xs sm:text-sm font-semibold cursor-pointer hover:bg-gray-800 transition"
                >
                  Buy Now
                </button>
              </div>

              
              <Rating key={product.reviewKey} productKey={product.reviewKey} />

             
              
              <ProductReviews reviews={product.reviews} image={product.image} />
            </div>
          </section>

          {similarProducts.length > 0 && (
            <aside className="relative min-w-0">
              <div className="flex flex-col max-h-[520px] lg:max-h-none lg:absolute lg:inset-0 border border-gray-200 rounded-xl bg-white">
                <h2 className="text-base sm:text-xl font-bold p-3 sm:p-4 border-b border-gray-200 text-gray-900">
                  Similar Products
                </h2>

                <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-4 flex flex-col gap-3">
                  {similarProducts.map((item) => (
                    <article
                      key={`${item.category}-${item.id}`}
                      onClick={() => {
                        navigate(`/product/${item.id}`, {
                          state: { source: "dummy" },
                        });
                      }}
                      className="shrink-0 flex items-center gap-3 border border-gray-200 rounded-xl p-3 bg-white hover:shadow-md transition cursor-pointer"
                    >
                      <div className="w-24 h-24 shrink-0 flex items-center justify-center overflow-hidden bg-[#f6f7ee]/60 rounded-lg p-2">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>

                      <div className="min-w-0">
                        <span className="text-[10px] sm:text-[11px] uppercase tracking-wide text-gray-400">
                          {item.category}
                        </span>
                        <h3 className="text-xs sm:text-sm font-semibold line-clamp-2 mt-0.5 text-gray-900">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-bold text-green-700 mt-1">
                          ₹{item.price}
                        </p>

                        <div className="flex items-center gap-1 text-xs mt-1">
                          <Stars value={item.rating} />
                          <span className="text-gray-500">
                            {item.rating.toFixed(1)} ({item.ratingCount})
                          </span>
                        </div>

                        <Rating productKey={`dummy-${item.id}`} compact />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </aside>
          )}
        </div>
      </main>
    </div>
  );
}

export default ProductDetails;