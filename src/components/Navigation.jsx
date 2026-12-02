import React, { useEffect, useRef, useState } from "react";
import { CgProfile } from "react-icons/cg";
import { CiHeart, CiSearch } from "react-icons/ci";
import { useCart } from "../context/CartContext";
import {Link} from "react-router-dom"
import {
  FaShoppingCart,
  FaMicrophone,
  FaCamera,
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaMapMarkerAlt,
  FaShoppingBag,
} from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { HiSparkles } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

import paper from "../assets/wraping.avif";
import plate from "../assets/plate.avif";
import pen from "../assets/pen.avif";
import Bowl from "../assets/Bowl.avif";
import cup from "../assets/cup.avif";
import mug from "../assets/mug.avif";

import SearchDropdown from "./SearchDropdown";
import CategoryDropdown from "./CategoryDropdown";

const ProductList = [
  { id: "local-1", img: paper, title: "Wrapping Paper", price: "Rs 67", category: "Wraping Paper" },
  { id: "local-2", img: cup, title: "Cup", price: "Rs 57", category: "Gift" },
  { id: "local-3", img: Bowl, title: "White Bowl", price: "Rs 70", category: "Clearence" },
  { id: "local-4", img: pen, title: "120ml Bubble Pen", price: "Rs 78", category: "Gift" },
  { id: "local-5", img: plate, title: "White Plate", price: "Rs 78", category: "Diwali Decoration" },
  { id: "local-6", img: mug, title: "White Mug", price: "Rs 98", category: "Camping" },
];

const slides = [
  { text: "Earn Rs 70 in rewards and get Upto 30% off*", code: "REWARD70" },
  { text: "20% off + sitewide on select purchases", code: "MAXUS07" },
  { text: "Shop All Dev Diwali Deals", code: "DIWALI20" },
];

const searchSlide = ["cup", "mug", "plate", "Shirt"];

const points = [
  "Diwali Decoration",
  "Squichy",
  "Clearence",
  "Gift",
  "Wraping Paper",
  "Camping",
  "Shirt",
];

function Navigation() {
    const { cartCount } = useCart();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  // dropdownMode: null | "category" | "search"
  const [dropdownMode, setDropdownMode] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currSearch, setCurrSearch] = useState(0);
  const [pincode, setPincode] = useState("122001");
  const [editingPincode, setEditingPincode] = useState(false);

  const [apiProducts, setApiProducts] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const searchInputRef = useRef(null);
  const searchSectionRef = useRef(null);
  const headerRef = useRef(null);
  const navigate = useNavigate();

  const isSearchActive =
    dropdownMode === "search" && search.trim().length > 0;

  const handleOpenSearchDropdown = () => {
    searchInputRef.current?.focus();
    if (search.trim()) {
      setDropdownMode("search");
    }
  };

  const handleToggleCategoryDropdown = () => {
    setDropdownMode((prev) => (prev === "category" ? null : "category"));
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setDropdownMode(null);
        setEditingPincode(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const intervalCurr = setInterval(() => {
      setCurrSearch((prev) => (prev + 1) % searchSlide.length);
    }, 1500);
    return () => clearInterval(intervalCurr);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) {
          throw new Error("Product does not load");
        }
        const data = await res.json();
        const formatted = data.map((item) => ({
          id: item.id,
          isApi: true,
          img: item.image,
          title: item.title,
          price: `₹${item.price}`,
          category: item.category,
        }));
        setApiProducts(formatted);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleCategoryToggle = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const allProducts = [...ProductList, ...apiProducts];

  
  const similarProducts = (() => {
    const query = debouncedSearch.trim().toLowerCase();
    if (!query) return [];

    const exactMatches = allProducts.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.category?.toLowerCase().includes(query)
    );

    if (exactMatches.length > 0) {
      const matchedCategories = new Set(
        exactMatches.map((m) => m.category?.toLowerCase()).filter(Boolean)
      );
      const related = allProducts.filter(
        (item) =>
          !exactMatches.some((e) => e.id === item.id) &&
          matchedCategories.has(item.category?.toLowerCase())
      );
      return [...exactMatches, ...related];
    }

    return [];
  })();

  
  const categoryFilteredProducts = allProducts.filter((item) => {
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.some(
        (cat) =>
          item.category?.toLowerCase().includes(cat.toLowerCase()) ||
          item.title.toLowerCase().includes(cat.toLowerCase())
      );

    return matchesCategory;
  });

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <>
      <div className="bg-[#14284B] text-white text-xs sm:text-sm py-2">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous offer"
            className="text-white/70 hover:text-white transition cursor-pointer p-0.5"
          >
            <FaChevronLeft className="text-xs" />
          </button>

          <div className="flex items-center gap-2 text-center truncate">
            <span className="tracking-wide truncate">
              {slides[currentSlide].text}
            </span>
            <span className="hidden sm:inline-flex items-center bg-orange-500/20 border border-orange-400/50 text-orange-300 text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0">
              Use code: {slides[currentSlide].code}
            </span>
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next offer"
            className="text-white/70 hover:text-white transition cursor-pointer p-0.5"
          >
            <FaChevronRight className="text-xs" />
          </button>
        </div>
      </div>

      <header
        ref={headerRef}
        className="sticky top-0 z-50 w-full bg-white text-[#14284B] border-b border-gray-200 shadow-xs"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3">
          <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-3 md:gap-5">
            <div className="flex items-center gap-3 lg:gap-5 shrink-0">
              <div
                onClick={() => navigate("/")}
                className="flex items-center gap-2 cursor-pointer select-none group"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#14284B] to-orange-600 flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
                  <FaShoppingBag className="text-sm sm:text-base" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                  Demo<span className="text-orange-600">Shop</span>
                </h2>
              </div>

              <div className="hidden lg:flex items-center">
                {editingPincode ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setEditingPincode(false);
                    }}
                    className="flex items-center gap-1 bg-slate-100 border border-orange-400 rounded-full px-2.5 py-1"
                  >
                    <FaMapMarkerAlt className="text-orange-600 text-xs" />
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) =>
                        setPincode(e.target.value.replace(/\D/g, ""))
                      }
                      autoFocus
                      className="w-16 text-xs font-semibold bg-transparent outline-none text-[#14284B]"
                    />
                    <button
                      type="submit"
                      className="text-[11px] font-bold text-orange-600 hover:underline cursor-pointer"
                    >
                      Save
                    </button>
                  </form>
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditingPincode(true)}
                    className="flex items-center gap-1.5 text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer border border-transparent hover:border-slate-200"
                  >
                    <FaMapMarkerAlt className="text-orange-600 text-sm shrink-0" />
                    <div className="leading-tight">
                      <span className="block text-[10px] text-slate-500">
                        Deliver to
                      </span>
                      <span className="text-xs font-bold text-[#14284B]">
                        {pincode || "122001"}
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>

            <div
              ref={searchSectionRef}
              className="relative z-50 order-3 md:order-2 w-full md:flex-1 flex justify-center"
            >
              <div className="flex items-center bg-white border border-slate-300 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-400/40 rounded-full pl-3.5 sm:pl-4 pr-1.5 py-1.5 w-full max-w-xl lg:max-w-2xl transition-all shadow-xs">
                <CiSearch className="text-slate-500 text-xl sm:text-2xl mr-2 shrink-0" />

                <input
                  ref={searchInputRef}
                  type="text"
                  value={search}
                  placeholder={`Search "${searchSlide[currSearch]}"...`}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSearch(val);
                    if (val.trim()) {
                      setDropdownMode("search");
                    } else if (dropdownMode === "search") {
                      setDropdownMode(null);
                    }
                  }}
                  className="w-full bg-transparent outline-none text-sm sm:text-base text-[#14284B] placeholder:text-slate-400"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setDebouncedSearch("");
                      if (dropdownMode === "search") {
                        setDropdownMode(null);
                      }
                      searchInputRef.current?.focus();
                    }}
                    className="text-xs font-medium text-slate-500 hover:text-[#14284B] px-2 cursor-pointer"
                  >
                    Clear
                  </button>
                )}

                <div className="flex items-center gap-1 sm:gap-1.5 border-l border-slate-300 pl-2 ml-1 shrink-0">
                  <button
                    type="button"
                    title="Voice Search"
                    className="p-1.5 text-slate-500 hover:text-orange-600 hover:bg-orange-50 rounded-full transition cursor-pointer"
                  >
                    <FaMicrophone className="text-xs sm:text-sm" />
                  </button>
                  <button
                    type="button"
                    title="Visual Search"
                    className="p-1.5 text-slate-500 hover:text-orange-600 hover:bg-orange-50 rounded-full transition cursor-pointer"
                  >
                    <FaCamera className="text-xs sm:text-sm" />
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenSearchDropdown}
                    className="bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1.5 rounded-full transition cursor-pointer shadow-2xs"
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>

            <ul className="order-2 md:order-3 shrink-0 flex items-center gap-1.5 sm:gap-2.5 text-[#14284B]">
              <li>
                <button
                  type="button"
                  title="Profile"
                  className="p-2 rounded-full hover:bg-slate-100 transition cursor-pointer flex items-center gap-1.5"
                >
                  <CgProfile className="text-xl sm:text-2xl" />
                  <span className="hidden xl:inline text-xs font-semibold">
                    Account
                  </span>
                </button>
              </li>

              <li>
                <button
                  type="button"
                  title="Wishlist"
                  className="relative p-2 rounded-full hover:bg-slate-100 transition cursor-pointer"
                >
                  <CiHeart className="text-2xl sm:text-[26px]" />
                  <span className="absolute top-0.5 right-0.5 bg-orange-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-2xs">
                    2
                  </span>
                </button>
              </li>

              <li>
                <button
                  type="button"
                  title="Cart"
                  className="relative p-2 rounded-full hover:bg-slate-100 transition cursor-pointer"
                >

                    <Link to="/cart" aria-label="Open cart" className="relative cursor-pointer">
  
  <FaShoppingCart className="text-lg sm:text-xl" />
</Link>
                  
                  
                  
                  
                  
                  <span className="absolute top-0.5 right-0.5 bg-orange-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-2xs">
                {cartCount}
                  </span>
                
                
                
                
                
                
                </button>
              </li>
            </ul>
          </div>
        </div>

        <nav className="w-full border-t border-slate-100 bg-white/80">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-2">
            <ul className="flex items-center justify-start sm:justify-center gap-5 sm:gap-7 lg:gap-9 text-xs sm:text-sm font-medium overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <li
                onClick={handleToggleCategoryDropdown}
                className="group relative py-1 flex items-center gap-1.5 cursor-pointer text-[#14284B] hover:text-orange-600 transition shrink-0"
              >
                <GiHamburgerMenu className="text-sm" />
                <span>Category</span>
                <FaChevronDown
                  className={`text-[10px] transition-transform duration-200 ${
                    dropdownMode === "category" ? "rotate-180 text-orange-600" : ""
                  }`}
                />
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-600 transition-all duration-300 group-hover:w-full" />
              </li>

              <li
                onClick={() => navigate("/cloths")}
                className="group relative py-1 flex items-center gap-1 cursor-pointer text-[#14284B] hover:text-orange-600 transition shrink-0"
              >
                <span>Brands</span>
                <FaChevronDown className="text-[10px] transition-transform duration-200 group-hover:rotate-180" />
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-600 transition-all duration-300 group-hover:w-full" />
              </li>

              <li className="group relative py-1 flex items-center gap-1 cursor-pointer text-[#14284B] hover:text-orange-600 transition shrink-0">
                <span>Luxe</span>
                <FaChevronDown className="text-[10px] transition-transform duration-200 group-hover:rotate-180" />
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-600 transition-all duration-300 group-hover:w-full" />
              </li>

              <li className="group relative py-1 cursor-pointer text-[#14284B] hover:text-orange-600 transition shrink-0">
                <span>DemoShop Fashion</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-600 transition-all duration-300 group-hover:w-full" />
              </li>

              <li className="group relative py-1 cursor-pointer text-[#14284B] hover:text-orange-600 transition shrink-0">
                <span onClick={()=>navigate("/beauty")}>Beauty Advice</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-600 transition-all duration-300 group-hover:w-full" />
              </li>

              <li className="shrink-0">
                <span className="inline-flex items-center gap-1.5 bg-orange-50 hover:bg-orange-100 text-orange-600 border border-orange-200/80 px-3 py-1 rounded-full font-semibold cursor-pointer transition">
                  <HiSparkles className="text-sm text-orange-500" />
                  Shop All Dev Diwali
                </span>
              </li>
            </ul>
          </div>
        </nav>

        {isSearchActive && (
          <SearchDropdown
            products={similarProducts}
            debouncedSearch={debouncedSearch}
            loading={loading}
            error={error}
            onClose={() => setDropdownMode(null)}
          />
        )}

        {dropdownMode === "category" && (
          <CategoryDropdown
            points={points}
            selectedCategories={selectedCategories}
            onCategoryToggle={handleCategoryToggle}
            onClearCategories={() => setSelectedCategories([])}
            products={categoryFilteredProducts}
            loading={loading}
            error={error}
            onClose={() => setDropdownMode(null)}
          />
        )}
      </header>
    </>
  );
}

export default Navigation;