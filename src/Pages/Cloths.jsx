import React, { useEffect, useRef, useState } from "react";
import { TfiLayoutGrid2Alt } from "react-icons/tfi";
import { RiLayout6Fill } from "react-icons/ri";
import { IoFilter } from "react-icons/io5";
import {
  FaChevronRight,
  FaChevronLeft,
  FaClock,
  FaTag,
  FaChevronDown,
  FaTimes,
  FaPlus,
  FaSearch,
} from "react-icons/fa";
import Navigation from "../components/Navigation";
import BrandsCloth from "./BrandsCloth";
import { useNavigate } from "react-router-dom";
import TiltCard from "../components/TiltCard";

const MensClothing = [
  "Shirt & Tops ",
  "Sweaters",
  "Suits",
  "Pants",
  "Jeans & Denims",
  "Coats & Jackets",
  "Blazer & SportCoat",
  "Hoodies & SweatShirt",
  "Shorts",
  "Activewear & workout",
  "Swimwear",
  "Big & Tall",
  "UnderWear & Shocks",
  "Pajams & Robes",
];

const itemList = [
  "Accesseriess",
  "BackPack",
  "Bags",
  "Belt",
  "Blanket & Throws",
  "Blazer & Sport Coat",
  "Boat Shoes",
  "Boots",
  "Clogs",
  "Dress Shirts",
  "Dress Shoes",
  "Drinkware",
  "Games & puzzels",
  "Gloves",
  "Handbags",
  "Hats",
  "Hoodies & sweetShirt",
  "jackets",
  "jeans",
  "Loafers",
];

const filterItems = [
  "Get it today",
  "Item Type",
  "Brand",
  "Color",
  "Size",
  "Sleeve Length",
  "Ocassion",
];

const Brands = [
    "Polo Ralph Lauren",
    "Hugo Boss",
    "Calvin Klein",
    "A|X Armani Exchange",
    "Lacoste",
    "Tommy Hilfiger",
    "Nike",
    "GUESS",
    "adidas",
    "Alfani",
    "Levi's",
    "Nautica",
    "MICHAEL KORS",
    "Kenneth Cole",
    "Club Room",
    "Champion",
    "Lucky Brand",
    "G-Star Raw",
    "Under Armour"
]

function Cloths() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filtar, setFiltar] = useState(false);
  const [gridCols, setGridCols] = useState(4);
  const [itemType, setItemType] = useState(false);
  const productScroll = useRef(null);
  const itemSearchRef = useRef(null);
  const [search, setSerach] = useState("");
  const [selectedItems, setSelectedItems] = useState([]);
  const navigate = useNavigate();
  const handleProductScroll = (direction) => {
    if (!productScroll.current) return;
    const container = productScroll.current;
    const scrollAmount = container.clientWidth * 0.78;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://fakestoreapi.com/products");

        if (!res.ok) {
          throw new Error("product does not load");
        }

        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message || "something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p className="p-6">Loading products...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  const handleFilter = () => {
    setFiltar(true);
  };

  const handleClear = () => {
    setFiltar(false);
  };

  const gridClassMap = {
    2: "grid-cols-1 sm:grid-cols-2",
    4: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
    6: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6",
  };

  const handleItemType = () => {
    setItemType((prev) => !prev);
  };

  const handleSearch = () => {
    itemSearchRef.current?.focus();
  };

  const toggleItemSelection = (item) => {
    setSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleClearItemType = () => {
    setSelectedItems([]);
    setSerach("");
  };

  const filteredItemList = itemList.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full max-w-[1440px] mx-auto bg-[#f6f7ee] min-h-screen text-black">
      <Navigation />

      <main className="px-4 sm:px-6 lg:px-10 py-6">
        <div className="mb-5">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Mens Clothing <span className="font-normal text-gray-600">70+</span>
          </h2>
        </div>

        <div className="relative flex items-center mb-6">
          <button
            type="button"
            onClick={() => handleProductScroll("left")}
            aria-label="Scroll left"
            className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-black text-white shadow-md hover:bg-gray-800 mr-2 shrink-0 cursor-pointer"
          >
            <FaChevronLeft className="text-xs" />
          </button>

          <ul
            ref={productScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-3 sm:gap-4 scroll-smooth py-1 w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {/* cloths brandNmae */}
            {MensClothing.map((M, idx) => (
              <li
                key={idx}
                className="snap-start shrink-0 px-5 py-2.5 rounded-full border border-gray-300 bg-[#F5F2EB] hover:border-black text-xs sm:text-sm font-medium text-gray-900 whitespace-nowrap cursor-pointer transition"
              >
                {M}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => handleProductScroll("right")}
            aria-label="Scroll right"
            className="flex items-center justify-center w-9 h-9 rounded-full bg-black text-white shadow-md hover:bg-gray-800 ml-2 shrink-0 cursor-pointer"
          >
            <FaChevronRight className="text-xs" />
          </button>
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-gray-200">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={handleFilter}
              className="flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 bg-[#f6f7ee] hover:border-black text-xs sm:text-sm font-medium cursor-pointer transition"
            >
              <IoFilter className="text-base" /> Filter
            </button>

            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 bg-[#f6f7ee] hover:border-black text-xs sm:text-sm cursor-pointer transition"
            >
              <FaClock className="text-xs text-gray-600" />
              Get it Today
              <FaChevronDown className="text-xs text-gray-500" />
            </button>

            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 bg-[#f6f7ee] hover:border-black text-xs sm:text-sm cursor-pointer transition"
            >
              <FaTag className="text-xs text-gray-600" />
              Sales & Offer
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={handleItemType}
                className={`flex items-center gap-2 px-4 py-2 rounded-md border bg-[#f6f7ee] text-xs sm:text-sm cursor-pointer transition ${
                  itemType ? "border-black font-medium" : "border-gray-300 hover:border-black"
                }`}
              >
                Items Type
                <FaChevronDown
                  className={`text-xs text-gray-500 transition-transform ${
                    itemType ? "rotate-180" : ""
                  }`}
                />
              </button>

              {itemType && (
                <div className="fixed inset-0 z-40 sm:absolute sm:inset-auto sm:top-full sm:left-0 sm:mt-2 sm:z-50 flex items-center justify-center sm:block bg-black/30 sm:bg-transparent p-4 sm:p-0">
                  <div className="w-full max-w-sm sm:w-80 bg-[#f6f7ee] border border-gray-300 rounded-md shadow-xl p-4">
                    <div className="flex items-center border border-gray-300 rounded-full px-3.5 py-2 bg-[#f6f7ee] mb-3">
                      <button
                        type="button"
                        onClick={handleSearch}
                        aria-label="Search item type"
                        className="text-gray-600 hover:text-black mr-2.5 cursor-pointer flex items-center"
                      >
                        <FaSearch className="text-sm" />
                      </button>
                      <input
                        ref={itemSearchRef}
                        type="text"
                        value={search}
                        placeholder="Search by item type"
                        onChange={(e) => setSerach(e.target.value)}
                        className="w-full bg-transparent outline-none text-xs sm:text-sm text-black placeholder:text-gray-500"
                      />
                    </div>

                    <ul className="max-h-60 overflow-y-auto scroll-smooth divide-y divide-gray-200 pr-1">
                      {filteredItemList.map((I, idx) => (
                        <li key={idx} className="py-2.5">
                          <label className="flex items-center gap-3 text-xs sm:text-sm text-gray-900 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={selectedItems.includes(I)}
                              onChange={() => toggleItemSelection(I)}
                              className="w-4 h-4 rounded border-gray-400 accent-black cursor-pointer"
                            />
                            <span>{I}</span>
                          </label>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 mt-2 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={handleClearItemType}
                        className="w-full py-2.5 px-4 rounded-md border border-gray-400 bg-[#f6f7ee] hover:border-black text-xs sm:text-sm font-semibold text-gray-900 cursor-pointer transition"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button
              type="button"
              onClick={() => setGridCols(4)}
              aria-label="Standard grid"
              className={`p-2 rounded border cursor-pointer transition ${
                gridCols === 4
                  ? "border-black bg-gray-200/70 text-black"
                  : "border-transparent text-gray-400 hover:text-black"
              }`}
            >
              <TfiLayoutGrid2Alt className="text-base" />
            </button>

            <button
              type="button"
              onClick={() => setGridCols(6)}
              aria-label="Compact grid"
              className={`p-2 rounded border cursor-pointer transition ${
                gridCols === 6
                  ? "border-black bg-gray-200/70 text-black"
                  : "border-transparent text-gray-400 hover:text-black"
              }`}
            >
              <RiLayout6Fill className="text-lg" />
            </button>

            <div className="relative flex items-center border border-gray-300 rounded-md px-3 py-2 bg-[#f6f7ee] text-xs sm:text-sm">
              <span className="absolute -top-2.5 left-2.5 bg-[#f6f7ee] px-1 text-[11px] text-gray-500">
                Sort by
              </span>
              <button
                type="button"
                className="flex items-center gap-3 font-medium cursor-pointer"
              >
                featured item
                <FaChevronDown className="text-xs text-gray-500" />
              </button>
            </div>
          </div>
        </div>

        <div
          className={`grid ${
            gridClassMap[gridCols] || gridClassMap[4]
          } gap-4 sm:gap-5 py-6`}
        >
            {/* product */}
        {products.map((item) => (
            
  <TiltCard
    key={item.id}
    onClick={() => navigate(`/product/${item.id}`)}
    className="flex flex-col rounded-xl border border-gray-200 bg-[#f6f7ee] p-5"
  >
    <div className="flex h-64 items-center justify-center [transform-style:preserve-3d]">
      <img
        src={item.image}
        alt={item.title}
        className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:[transform:translateZ(50px)]"
      />
    </div>
    <div className="mt-4 [transform:translateZ(30px)]">
      <h3 className="text-sm font-semibold text-gray-900">{item.title}</h3>
      <p className="mt-2 font-bold text-green-700">₹{item.price}</p>
    </div>
  </TiltCard>
))}
        </div>
      </main>

      {filtar && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
          <div className="w-full max-w-md bg-[#f6f7ee] h-full shadow-2xl flex flex-col justify-between">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
              <h2 className="text-xl font-bold">Filter</h2>
              <button
                type="button"
                onClick={handleClear}
                aria-label="Close"
                className="p-1.5 text-gray-700 hover:text-black cursor-pointer"
              >
                <FaTimes className="text-xl" />
              </button>
            </div>

            <ul className="flex-1 overflow-y-auto divide-y divide-gray-200 px-6">
              {filterItems.map((label, idx) => (
                <li
                  key={idx}
                  className="py-5 flex items-center justify-between text-sm sm:text-base text-gray-900 cursor-pointer hover:bg-black/5 transition"
                >
                  <span>{label}</span>
                  <FaPlus className="text-sm text-gray-700" />
                </li>
              ))}
            </ul>

            <div className="p-5 border-t border-gray-200 bg-[#f6f7ee] grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleClear}
                className="py-3 px-4 rounded-md border border-gray-400 text-sm font-semibold text-gray-900 hover:border-black cursor-pointer transition"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="py-3 px-4 rounded-md bg-black text-[#f6f7ee] text-sm font-semibold hover:bg-gray-800 cursor-pointer transition"
              >
                View
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="bg-[#d5d5cc] flex flex-col gap-3 sm:gap-5 ">
      <h2 className="text-xl sm:text-2xl text-gray-900 font-bold text-center">Are you shopping for a specific brand?</h2>
          
       <div className="relative flex items-center mb-6">
        
          <button
            type="button"
            onClick={() => handleProductScroll("left")}
            aria-label="Scroll left"
            className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-black text-white shadow-md hover:bg-gray-800 mr-2 shrink-0 cursor-pointer"
          >
            <FaChevronLeft className="text-xs" />
          </button>

          <ul
            ref={productScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-3 sm:gap-4 scroll-smooth py-1 w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {Brands.map((B, idx) => (
              <li
                key={idx}
                className="snap-start shrink-0 px-5 py-2.5 rounded-full border border-gray-300 bg-[#F5F2EB] hover:border-black text-xs sm:text-sm font-medium text-gray-900 whitespace-nowrap cursor-pointer transition"
              >
                {B}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => handleProductScroll("right")}
            aria-label="Scroll right"
            className="flex items-center justify-center w-9 h-9 rounded-full bg-black text-white shadow-md hover:bg-gray-800 ml-2 shrink-0 cursor-pointer"
          >
            <FaChevronRight className="text-xs" />
          </button>
        </div>
</div>
<div>
    <BrandsCloth/>
</div>
    </div>
  );
}

export default Cloths;