import React from "react";
import { useNavigate } from "react-router-dom";

function CategoryDropdown({
  points,
  selectedCategories,
  onCategoryToggle,
  onClearCategories,
  products,
  loading,
  error,
  onClose,
}) {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-[1440px] mx-auto bg-white shadow-2xl border-b border-slate-200 p-4 sm:p-6 grid grid-cols-1 md:grid-cols-4 gap-6 z-50 max-h-[80vh] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="md:border-r border-slate-200 md:pr-4">
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-bold text-sm sm:text-base text-[#14284B]">
            Categories
          </h4>
          {selectedCategories.length > 0 && (
            <button
              type="button"
              onClick={onClearCategories}
              className="text-xs text-orange-600 hover:underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-2 text-xs sm:text-sm text-slate-600">
          {points.map((categoryName, idx) => (
            <li key={idx}>
              <label className="flex items-center gap-2 hover:text-orange-600 hover:font-medium cursor-pointer transition">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(categoryName)}
                  onChange={() => onCategoryToggle(categoryName)}
                  className="accent-orange-600 cursor-pointer"
                />
                <span>{categoryName}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className="md:col-span-3">
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-bold text-sm sm:text-base text-[#14284B]">
            {selectedCategories.length > 0
              ? `Results (${products.length})`
              : "Featured Products"}
          </h4>
          <button
            type="button"
            onClick={onClose}
            className="text-xs sm:text-sm text-slate-500 hover:text-[#14284B] cursor-pointer"
          >
            ✕ Close
          </button>
        </div>

        {loading && products.length === 0 && (
          <p className="text-xs text-slate-500 mb-2">Loading catalog...</p>
        )}
        {error && <p className="text-xs text-red-600 mb-2">{error}</p>}

        {products.length > 0 ? (
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {products.map((item) => (
              <li
                key={item.id}
                onClick={() => {
                  onClose();
                  if (item.isApi) {
                    navigate(`/product/${item.id}`);
                  }
                }}
                className="bg-slate-50/70 hover:bg-white border border-slate-200/80 rounded-xl p-3 hover:shadow-md transition cursor-pointer flex flex-col items-center text-center"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain mb-2 rounded-lg"
                />
                <h3 className="text-xs sm:text-sm font-medium text-[#14284B] line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-green-700 mt-1">
                  {item.price}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-500">No products found.</p>
        )}
      </div>
    </div>
  );
}

export default CategoryDropdown;