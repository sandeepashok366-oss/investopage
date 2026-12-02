import React from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "../components/Navigation";
import { useCart } from "../context/CartContext";

function Cart() {
  const navigate = useNavigate();
  const { cart, changeQuantity, removeFromCart, cartCount } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="w-full min-h-screen bg-[#f6f7ee] text-black">
      <Navigation />

      <main className="max-w-3xl mx-auto px-3 sm:px-6 py-6 sm:py-10">
        <h1 className="text-xl sm:text-2xl font-bold mb-4">
          My Cart ({cartCount})
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
            <p className="text-gray-600 mb-4">Your cart is empty.</p>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-6 py-2.5 bg-black text-white rounded-lg text-sm font-semibold cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="flex flex-col gap-3">
              {cart.map((item) => (
                <li
                  key={item.cartId}
                  className="flex gap-3 sm:gap-4 bg-white border border-gray-200 rounded-xl p-3 sm:p-4"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 object-contain bg-[#f6f7ee] rounded-lg p-2"
                  />

                  <div className="flex-1 min-w-0">
                    <h2 className="text-sm sm:text-base font-semibold line-clamp-2">
                      {item.title}
                    </h2>
                    <p className="text-sm font-bold text-green-700 mt-1">
                      ₹{item.price}
                    </p>

                    <div className="flex items-center justify-between gap-2 mt-2">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => changeQuantity(item.cartId, -1)}
                          disabled={item.quantity === 1}
                          className="w-8 h-8 border border-gray-300 rounded-md cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          −
                        </button>
                        <span className="text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => changeQuantity(item.cartId, 1)}
                          className="w-8 h-8 border border-gray-300 rounded-md cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartId)}
                        className="text-sm text-red-600 cursor-pointer hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between">
              <span className="font-semibold">Total</span>
              <span className="text-lg font-bold text-green-700">
                ₹{total.toFixed(2)}
              </span>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Cart;