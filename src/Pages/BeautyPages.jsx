import React, { useEffect, useState } from "react";
import "./BeautyPages.css";
import Navigation from "../components/Navigation";
import { useNavigate } from "react-router-dom";

const beautyProduct = ["skincare", "lips", "Hair", "Ear", "makeUp", "Fragrence"];


function BeautyPages() {
  const [productB, setProductB] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
const navigate = useNavigate();

  useEffect(() => {
    const handleProductB = async () => {
      try {
        const [beautyRes, jewelryRes] = await Promise.all([
          fetch("https://dummyjson.com/products/category/beauty"),
          fetch("https://fakestoreapi.com/products/category/jewelery"),
        ]);

        if (!beautyRes.ok || !jewelryRes.ok) {
          throw new Error("Product load error");
        }

        const beautyData = await beautyRes.json();
        const jewelryData = await jewelryRes.json();

        // DummyJSON products ko ek common format mein convert karna
        const beautyProducts = beautyData.products.map((item) => ({
          ...item,
          image: item.thumbnail,
          ratingValue:
            typeof item.rating === "object"
              ? item.rating.rate ?? item.rating
              : item.rating,
          source: "beauty",
        }));

        // FakeStore jewellery products ko common format mein convert karna
        const jewelryProducts = jewelryData.map((item) => ({
          ...item,
          thumbnail: item.image,
          ratingValue: item.rating?.rate,
          brand: item.brand || "Jewellery",
          source: "jewelry",
        }));

        // Dono API ke products ko combine karna
        setProductB([...beautyProducts, ...jewelryProducts]);
      } catch (error) {
        setError(error.message || "Product error");
      } finally {
        setLoading(false);
      }
    };

    handleProductB();
  }, []);


  const filteredProducts = productB.filter((item) => {
    if (selectedCategory === "All") return true;

    const text = `${item.title || ""} ${item.description || ""} ${item.category || ""} ${item.brand || ""}`.toLowerCase();

    if (selectedCategory === "Ear") {
      return item.source === "jewelry" || text.includes("earring") || text.includes("ear");
    }

    if (selectedCategory === "skincare") {
      return ["skin", "cream", "moisturizer", "serum", "lotion", "face"]
        .some((word) => text.includes(word));
    }

    if (selectedCategory === "lips") {
      return ["lip", "lipstick", "lip gloss"]
        .some((word) => text.includes(word));
    }

    if (selectedCategory === "Hair") {
      return ["hair", "shampoo", "conditioner"]
        .some((word) => text.includes(word));
    }

    if (selectedCategory === "makeUp") {
      return item.source === "beauty" || ["makeup", "mascara", "eyeshadow", "foundation", "lipstick"]
        .some((word) => text.includes(word));
    }

    if (selectedCategory === "Fragrence") {
      return ["perfume", "fragrance", "scent"]
        .some((word) => text.includes(word));
    }

    return text.includes(selectedCategory.toLowerCase());
  });


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf8f7]">
        <h2 className="text-lg tracking-[0.35em] text-[#2a2424] uppercase">
          Loading...
        </h2>
      </div>
    );
  }


  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-red-500 text-lg">{error}</h2>
      </div>
    );
  }


  return (
    <div className="w-full max-w-[1440px] mx-auto bg-[#faf9f8] min-h-screen pb-14">
      <Navigation />

      {/* Dual banner section */}
      <header className="grid grid-cols-1 lg:grid-cols-2 w-full overflow-hidden shadow-sm">
        {/* Premium banner */}
        <div className="banner-left relative h-[320px] sm:h-[360px] bg-gradient-to-br from-[#fad5de] via-[#f7c5d1] to-[#f4b8c7] flex items-center justify-between px-8 sm:px-14 overflow-hidden group">
          <div className="w-24 h-24 rounded-full bg-white/30 absolute top-8 left-[46%] pointer-events-none float-slow"></div>

          <div className="z-10 flex flex-col items-start">
            <span className="text-[10px] sm:text-xs font-medium tracking-[0.42em] text-[#3a2a2e] uppercase mb-2">
              PACKAGE
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-light tracking-[0.22em] text-[#23191c] uppercase leading-tight mb-7">
              PREMIUM
            </h1>
            <button
              onClick={() => setSelectedCategory("makeUp")}
              className="explore-btn px-7 py-2.5 border border-[#23191c]/70 text-[10px] tracking-[0.3em] uppercase text-[#23191c] hover:bg-[#23191c] hover:text-white transition-all duration-300"
            >
              EXPLORE
            </button>
          </div>


          {/* CSS-made cosmetics illustration */}
          <div className="relative w-[55%] h-full pointer-events-none select-none">
            <div className="cosmetic-brush absolute -top-4 right-4 rotate-[32deg] float-slow">
              <div className="w-7 h-10 bg-gradient-to-t from-[#3b2923] to-[#1a110e] rounded-t-full mx-auto shadow-md"></div>
              <div className="w-4 h-7 bg-gradient-to-r from-[#d4d4d4] via-[#ffffff] to-[#a8a8a8] mx-auto"></div>
              <div className="w-3.5 h-28 bg-gradient-to-r from-[#fff8f8] to-[#ebd9dd] rounded-b-md mx-auto shadow"></div>
            </div>

            <div className="absolute top-[28%] right-[44%] -rotate-[18deg] float-medium">
              <div className="w-4 h-8 bg-[#1e1b1c] mx-auto rounded-t-sm"></div>
              <div className="w-9 h-12 bg-white/90 rounded-sm border border-white shadow-lg flex items-end p-1">
                <div className="w-full h-9 bg-[#f8f6f5] rounded-sm"></div>
              </div>
            </div>

            <div className="absolute top-[18%] right-[28%] -rotate-[12deg] float-delayed">
              <div className="w-4 h-8 bg-[#1e1b1c] mx-auto rounded-t-sm"></div>
              <div className="w-9 h-12 bg-white/80 rounded-sm border border-white/90 shadow-lg flex items-end p-1">
                <div className="w-full h-9 bg-gradient-to-b from-[#f3a6b8] to-[#e57c96] rounded-sm"></div>
              </div>
            </div>

            <div className="absolute top-[48%] right-[12%] w-20 h-20 rounded-full bg-white/90 shadow-xl border-4 border-[#f2e8eb] flex items-center justify-center float-slow">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#ebe5e7] via-white to-[#f7f4f5] shadow-inner"></div>
            </div>

            <div className="absolute bottom-7 right-[48%] -rotate-[24deg] float-medium">
              <div className="w-4 h-6 bg-gradient-to-tr from-[#d9534f] to-[#ff7b72] rounded-t-full mx-auto"></div>
              <div className="w-5 h-5 bg-gradient-to-r from-[#d4af37] via-[#f7e2a8] to-[#b58e46] mx-auto"></div>
              <div className="w-5 h-12 bg-[#1c191a] rounded-b-sm shadow-md"></div>
            </div>

            <div className="absolute bottom-5 right-[29%] w-16 h-16 rounded-full bg-white/85 shadow-lg p-1.5 grid grid-cols-4 gap-0.5 overflow-hidden float-delayed">
              {[...Array(16)].map((_, idx) => (
                <span
                  key={idx}
                  className={`rounded-full ${idx % 2 === 0 ? "bg-[#c68358]" : "bg-[#e3ad84]"}`}
                ></span>
              ))}
            </div>

            <div className="absolute -bottom-5 right-[8%] w-20 h-20 rounded-full bg-[#1b1819] p-2 shadow-xl">
              <div className="w-full h-full rounded-full bg-[#f5ecea] border border-neutral-300"></div>
            </div>
          </div>
        </div>


        {/* New brand banner */}
        <div className="banner-right relative h-[320px] sm:h-[360px] bg-gradient-to-br from-[#ede6e3] via-[#e7dfdc] to-[#dfd5d1] flex items-center justify-between px-8 sm:px-14 overflow-hidden group">
          <div className="z-10 flex flex-col items-start">
            <span className="text-[10px] sm:text-xs font-medium tracking-[0.42em] text-[#3a3331] uppercase mb-2">
              NEW BRAND            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-light tracking-[0.25em] text-[#1f1b1a] uppercase leading-tight mb-7">
              TOUCH
            </h2>
            <button
              onClick={() => setSelectedCategory("skincare")}
              className="explore-btn px-7 py-2.5 border border-[#1f1b1a]/70 text-[10px] tracking-[0.3em] uppercase text-[#1f1b1a] hover:bg-[#1f1b1a] hover:text-white transition-all duration-300"
            >
              EXPLORE
            </button>
          </div>


          {/* SVG splash and dropper bottle */}
          <div className="relative w-[56%] h-full flex items-center justify-center pointer-events-none select-none">
            <svg
              viewBox="0 0 360 340"
              className="splash-swirl absolute w-[320px] sm:w-[370px] h-auto"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="creamSplash" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f6e3d4" />
                  <stop offset="35%" stopColor="#d9b296" />
                  <stop offset="70%" stopColor="#b8896a" />
                  <stop offset="100%" stopColor="#edd3c0" />
                </linearGradient>
                <linearGradient id="creamHighlight" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#c49779" />
                  <stop offset="50%" stopColor="#faeade" />
                  <stop offset="100%" stopColor="#cfa487" />
                </linearGradient>
              </defs>
              <path
                d="M275 18 C320 68, 335 150, 290 215 C245 280, 120 270, 92 210 C68 158, 122 108, 185 112 C135 122, 98 162, 118 202 C142 246, 232 248, 268 192 C302 138, 294 68, 275 18 Z"
                fill="url(#creamSplash)"
              />
              <path
                d="M95 198 C65 245, 118 315, 225 312 C308 310, 355 242, 336 140 C324 78, 296 36, 278 12 C294 55, 308 112, 296 168 C280 242, 205 278, 142 256 C102 242, 88 218, 95 198 Z"
                fill="url(#creamHighlight)"
              />
              <circle cx="88" cy="296" r="3.5" fill="#c99c7e" />
              <circle cx="76" cy="308" r="2.2" fill="#d9b296" />
              <circle cx="146" cy="212" r="4" fill="#edd2be" />
            </svg>


            <div className="serum-bottle relative z-10 flex flex-col items-center">
              <div className="w-5 h-11 bg-gradient-to-r from-[#eceae8] via-white to-[#d6d2cf] rounded-t-full shadow-sm"></div>
              <div className="w-9 h-7 bg-gradient-to-r from-[#b59786] via-[#e6cfc1] to-[#9e7f6e] rounded-sm shadow"></div>
              <div className="w-20 h-28 bg-gradient-to-r from-[#d2b199] via-[#e7cbb6] to-[#c49f85] rounded-md shadow-2xl border border-white/40 flex flex-col items-center justify-between pt-6 pb-1.5 relative overflow-hidden">
                <span className="text-[9px] tracking-[0.28em] text-[#3c2d25] font-medium uppercase">TOUCH</span>
                <div className="w-full h-3 bg-white/35 backdrop-blur-sm border-t border-white/40"></div>
              </div>
            </div>
          </div>
        </div>
      </header>


      {/* Category filter tabs */}
      <div className="px-4 sm:px-8 mt-10 mb-8 flex flex-wrap items-center justify-center gap-3">
        {["All", ...beautyProduct].map((item) => (
          <button
            key={item}
            onClick={() => setSelectedCategory(item)}
            className={`px-5 py-2 text-xs tracking-[0.2em] uppercase border transition-all duration-300 ${
              selectedCategory === item
                ? "bg-[#23191c] text-white border-[#23191c]"
                : "bg-white text-[#3a2a2e] border-[#e2d8d5] hover:border-[#23191c]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>


      {/* Product grid */}
      <ul className="px-4 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((B) => (
          <li
            key={`${B.source}-${B.id}`}
            onClick={() => navigate(`/product/${B.id}`, { state: { source: B.source } })}
            className="bg-white border border-[#eee7e4] rounded-xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
          
          >
            <div>
              <div className="bg-[#faf6f5] rounded-lg p-4 mb-4 overflow-hidden">
                <img
                  src={B.thumbnail || B.image}
                  alt={B.title}

                  className="w-full h-48 object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9b8589] mb-1">
                Brand: {B.brand || "Beauty"}
              </p>
              <h2 className="text-lg font-medium text-[#23191c] mb-2">
                {B.title}
              </h2>
              <p className="text-sm text-neutral-500 line-clamp-2 mb-4">
                {B.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#f1ebe9] text-sm">
              <p className="font-semibold text-[#23191c]">Price: ${B.price}</p>
              <p className="text-[#8a6d62]">Rating: ⭐ {B.ratingValue ?? "N/A"}</p>
            </div>
          </li>
        ))}
      </ul>


      {filteredProducts.length === 0 && (
        <p className="text-center text-neutral-500 py-12">No products found in this category.</p>
      )}
    </div>
  );
}


export default BeautyPages;
