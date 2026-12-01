import React from "react";
import { useNavigate } from "react-router-dom";

function SearchDropdown({
  products,
  debouncedSearch,
  loading,
  error,
  onClose,
}) {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-[1440px] mx-auto bg-white shadow-2xl border-b border-slate-200 p-4 sm:p-6 z-50 max-h-[80vh] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex justify-between items-center mb-3">
        <h4 className="font-bold text-sm sm:text-base text-[#14284B]">
          {debouncedSearch.trim()
            ? `Similar Products for "${debouncedSearch}" (${products.length})`
            : `Similar Products (${products.length})`}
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
        <p className="text-xs text-slate-500 mb-2">Loading similar products...</p>
      )}
      {error && <p className="text-xs text-red-600 mb-2">{error}</p>}

      {products.length > 0 ? (
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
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
              <span className="text-[10px] uppercase tracking-wide text-orange-600 font-semibold mb-0.5">
                {item.category}
              </span>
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
        !loading && (
          <div className="w-full py-12 flex flex-col items-center justify-center text-center">
            <p className="text-base sm:text-lg font-semibold text-slate-600">
              Not Found
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              No similar products matched "{debouncedSearch}"
            </p>
          </div>
        )
      )}
    </div>
  );
}

export default SearchDropdown;