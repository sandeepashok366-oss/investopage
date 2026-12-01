import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CLOTHING_ENDPOINTS = [
  "https://dummyjson.com/products/category/mens-shirts?limit=10",
  "https://dummyjson.com/products/category/womens-dresses?limit=10",
  "https://dummyjson.com/products/category/tops?limit=10",
];

const COLOR_SWATCHES = [
  "#1e293b",
  "#0f172a",
  "#475569",
  "#94a3b8",
  "#7c2d12",
];

function ProductCard({ product }) {
    const navigate = useNavigate();
  const images =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [product.thumbnail];

  const [imgIndex, setImgIndex] = useState(0);
  const [selectedSwatch, setSelectedSwatch] = useState(0);

  const discountPct = Math.round(product.discountPercentage || 0);
  const originalPrice =
    discountPct > 0
      ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
      : null;

  const filledStars = Math.round(product.rating || 0);
  const reviewCount = Array.isArray(product.reviews)
    ? product.reviews.length * 147 + (product.id * 19)
    : 120;

  const handlePrev = (e) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="group flex flex-col bg-[#ffffff] border border-[#e6e6dc] p-3 transition-transform duration-200 hover:-translate-y-1">
    
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f5f4ea] mb-3">
        <img
          src={images[imgIndex]}
          alt={product.title}
          onClick={()=>navigate(`/product/${product.id}`)}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 text-[#111827] shadow flex items-center justify-center hover:bg-white cursor-pointer"
            >
              &lt;
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 text-[#111827] shadow flex items-center justify-center hover:bg-white cursor-pointer"
            >
              &gt;
            </button>
          </>
        )}
      </div>

      
      <p className="text-xs font-bold uppercase tracking-wider text-[#111827]">
        {product.brand || "DEMO BRAND"}
      </p>

    
      <h3 className="text-sm text-[#374151] line-clamp-2 min-h-[2.5rem] mt-0.5">
        {product.title}
      </h3>

      
      {discountPct >= 10 && (
        <span className="mt-2 text-[11px] font-bold uppercase tracking-wide text-[#dc2626]">
          Dev Diwali DEAL
        </span>
      )}

      
      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-base font-bold text-[#dc2626]">
          ${Number(product.price).toFixed(2)}
        </span>
        {discountPct > 0 && (
          <span className="text-xs font-medium text-[#4b5563]">
            ({discountPct}% off)
          </span>
        )}
      </div>

      
      {originalPrice && (
        <span className="text-xs text-[#6b7280] line-through">
          ${originalPrice}
        </span>
      )}

      
      <div className="mt-2 flex items-center gap-1.5 text-xs">
        <span className="text-[#111827] tracking-tighter">
          {"★".repeat(filledStars)}
          <span className="text-[#d1d5db]">{"★".repeat(5 - filledStars)}</span>
        </span>
        <span className="text-[#4b5563]">({reviewCount.toLocaleString()})</span>
      </div>

      
      <div className="mt-2.5 flex items-center gap-1.5">
        {COLOR_SWATCHES.slice(0, 4).map((hex, i) => (
          <button
            key={hex}
            type="button"
            onClick={() => setSelectedSwatch(i)}
            aria-label={`Select color ${hex}`}
            style={{ backgroundColor: hex }}
            className={`h-4 w-4 rounded-full cursor-pointer transition ${
              selectedSwatch === i
                ? "ring-2 ring-offset-1 ring-[#111827]"
                : "border border-gray-300"
            }`}
          />
        ))}
        <span className="text-xs text-[#4b5563] ml-0.5">+1</span>
      </div>
    </div>
  );
}

function BrandsCloth() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const handleProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const responses = await Promise.all(
          CLOTHING_ENDPOINTS.map((url) => fetch(url))
        );

        for (const res of responses) {
          if (!res.ok) {
            throw new Error("Products could not be loaded");
          }
        }

        const datasets = await Promise.all(responses.map((res) => res.json()));
        const combinedProducts = datasets.flatMap((d) => d.products || []);

        if (isMounted) {
          setProducts(combinedProducts);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Something went wrong");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    handleProduct();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fffff9] flex items-center justify-center p-6">
        <p className="text-sm font-medium text-[#374151]">
          Loading clothing products...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#fffff9] flex items-center justify-center p-6">
        <p className="text-sm font-medium text-[#dc2626]">{error}</p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#fffff9] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandsCloth;