import React, { useEffect, useState } from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export function Stars({ value = 0 }) {
  return (
    <span
      className="inline-flex gap-0.5 text-yellow-400"
      aria-label={`${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((n) => {
        if (value >= n - 0.25) return <FaStar key={n} />;
        if (value >= n - 0.75) return <FaStarHalfAlt key={n} />;
        return <FaRegStar key={n} />;
      })}
    </span>
  );
}


const getPhotoUrl = (seed, size) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/${size}/${size}`;

function ProductReviews({ reviews = [], image }) {
  const [popup, setPopup] = useState(null); // { src, review }


  useEffect(() => {
    if (!popup) return;

    const handleKey = (e) => {
      if (e.key === "Escape") setPopup(null);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [popup]);

  return (
    <div className="border-t border-gray-200 pt-4">
      <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
        Customer Reviews ({reviews.length})
      </h2>

      {reviews.length === 0 ? (
        <p className="text-sm text-gray-500">No reviews yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {reviews.map((item, index) => {
            // Is review ki saari images
            const photos = [
              ...(image ? [{ small: image, large: image }] : []),
              ...[1, 2, 3].map((n) => {
                const seed = `${item.reviewerName}-${index}-${n}`;
                return {
                  small: getPhotoUrl(seed, 200),
                  large: getPhotoUrl(seed, 800),
                };
              }),
            ];

            return (
              <li
                key={`${item.reviewerEmail}-${index}`}
                className="border border-gray-200 rounded-lg p-3 sm:p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-gray-900">
                    {item.reviewerName}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(item.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <div className="text-sm mt-1">
                  <Stars value={item.rating} />
                </div>

                <p className="text-sm text-gray-700 mt-1">{item.comment}</p>

                <div className="flex flex-wrap gap-2 mt-2">
                  {photos.map((photo, i) => (
                    <button
                      key={photo.small}
                      type="button"
                      onClick={() =>
                        setPopup({ src: photo.large, review: item })
                      }
                      className="cursor-pointer rounded-lg overflow-hidden border border-gray-200 hover:opacity-80 transition"
                    >
                      <img
                        src={photo.small}
                        alt={`Sample review photo ${i + 1}`}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      )}

     
      {popup && (
        <div
          onClick={() => setPopup(null)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-xl p-3"
          >
            <button
              type="button"
              onClick={() => setPopup(null)}
              aria-label="Close"
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white shadow-md text-lg font-bold cursor-pointer hover:bg-gray-100"
            >
              ✕
            </button>
            <img
              src={popup.src}
              alt="Selected review photo"
              className="max-h-[65vh] max-w-[85vw] sm:max-w-lg mx-auto object-contain rounded-lg"
            />

            
            <div className="mt-3 max-w-[85vw] sm:max-w-lg">
              <p className="text-sm font-semibold text-gray-900">
                {popup.review.reviewerName}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <Stars value={popup.review.rating} />
                <span className="text-sm font-bold text-gray-900">
                  {popup.review.rating} / 5
                </span>
              </div>
              <p className="text-sm text-gray-700 mt-1 break-words">
                {popup.review.comment}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductReviews;