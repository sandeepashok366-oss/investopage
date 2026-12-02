import React, { useEffect, useState } from "react";
import { FaStar, FaRegStar, FaCloudUploadAlt } from "react-icons/fa";
import { CiStar } from "react-icons/ci";
import { RxCrossCircled } from "react-icons/rx";

const MAX_PHOTOS = 4;

const getSavedReviews = (storageKey) => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) return saved;
    // Purana single review bhi list me aa jaye
    if (saved?.rating) return [{ ...saved, id: "old" }];
    return [];
  } catch {
    return [];
  }
};

// localStorage me jagah kam hoti hai, isliye photo ko chhota karte hain
const compressImage = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      const scale = Math.min(1, 800 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);

      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.7));
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Image load error"));
    };

    img.src = url;
  });

function Rating({ productKey, compact = false }) {
  const storageKey = `review-${productKey}`;

  const [reviews, setReviews] = useState(() => getSavedReviews(storageKey));
  const [star, setStar] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [photos, setPhotos] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [popupImage, setPopupImage] = useState(null); // { src, rating, text }

  // Escape key se popup band
  useEffect(() => {
    if (!popupImage) return;

    const handleKey = (e) => {
      if (e.key === "Escape") setPopupImage(null);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [popupImage]);

  const saveReviews = (list) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(list));
      setReviews(list);
      setError("");
      return true;
    } catch (err) {
      console.error("Review save error:", err);
      setError("Save nahi hua. Storage full hai, kuchh purane review delete karein.");
      return false;
    }
  };

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files).slice(0, MAX_PHOTOS - photos.length);
    e.target.value = ""; // same file dobara select ho sake

    if (files.length === 0) return;

    try {
      setUploading(true);
      setError("");
      const images = await Promise.all(files.map(compressImage));
      setPhotos((prev) => [...prev, ...images].slice(0, MAX_PHOTOS));
    } catch {
      setError("Ye image upload nahi ho payi. JPG ya PNG try karein.");
    } finally {
      setUploading(false);
    }
  };

  const handleStarClick = (value) => {
    if (!compact) {
      setStar(value);
      return;
    }

    // Chhote card me ek hi quick rating update hoti hai
    const quick = { id: "quick", rating: value, text: "", photos: [], date: Date.now() };
    saveReviews([quick, ...reviews.filter((r) => r.id !== "quick")]);
  };

  const handleSubmit = () => {
    if (star === 0 || uploading) return;

    const newReview = {
      id: Date.now(),
      rating: star,
      text: text.trim(),
      photos,
      date: Date.now(),
    };

    if (saveReviews([newReview, ...reviews])) {
      setText("");
      setPhotos([]);
      setStar(0);
      setHover(0);
    }
  };

  const handleDelete = (reviewId) => {
    saveReviews(reviews.filter((r) => r.id !== reviewId));
  };

  const average = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  const activeStar = hover || (compact ? Math.round(average) : star);

  const stars = (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          type="button"
          aria-label={`Rate ${value} stars`}
          onClick={() => handleStarClick(value)}
          onMouseEnter={() => setHover(value)}
          onMouseLeave={() => setHover(0)}
          className={`cursor-pointer hover:scale-110 transition-transform ${
            compact ? "text-base" : "text-2xl"
          }`}
        >
          {value <= activeStar ? (
            <FaStar className="text-yellow-400" />
          ) : (
            <CiStar className="text-gray-400" />
          )}
        </button>
      ))}
    </div>
  );

  if (compact) {
    return (
      // Star click par card ka navigate na chale
      <div
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        className="mt-1"
      >
        {stars}
        <p className="text-[11px] text-gray-500">
          {reviews.length
            ? `Your rating: ${average.toFixed(1)}/5`
            : "Rate this product"}
        </p>
      </div>
    );
  }

  return (
    <div className="border-t border-gray-200 pt-4 flex flex-col gap-3">
      <h2 className="text-base sm:text-lg font-bold text-gray-900">
        Rate this product
      </h2>

      {stars}

      <input
        type="text"
        placeholder="Write your feedback (optional)..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-black"
      />

      {/* Photo upload */}
      <label className="w-full sm:w-fit flex items-center justify-center gap-2 px-4 py-2.5 border border-dashed border-gray-400 rounded-lg text-sm cursor-pointer hover:bg-gray-50">
        <FaCloudUploadAlt className="text-xl" />
        {uploading ? "Uploading..." : `Add photos (${photos.length}/${MAX_PHOTOS})`}
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFiles}
          disabled={uploading || photos.length >= MAX_PHOTOS}
          className="hidden"
        />
      </label>

      {/* Preview */}
      {photos.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {photos.map((src, i) => (
            <div key={i} className="relative">
              <img
                src={src}
                alt={`Preview ${i + 1}`}
                className="w-20 h-20 object-cover rounded-lg border border-gray-200"
              />
              <button
                type="button"
                aria-label={`Remove photo ${i + 1}`}
                onClick={() => setPhotos(photos.filter((_, index) => index !== i))}
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-black text-white text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="button"
        onClick={handleSubmit}
        disabled={star === 0 || uploading}
        className="w-full sm:w-fit px-6 py-2.5 bg-black text-white rounded-lg text-sm font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Submit
      </button>

      {/* User ke saare reviews */}
      {reviews.length > 0 && (
        <div className="border-t border-gray-200 pt-4 mt-2">
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
            Your Reviews ({reviews.length})
          </h2>

          <ul className="flex flex-col gap-3">
            {reviews.map((item) => (
              <li
                key={item.id}
                className="border border-gray-200 rounded-lg p-3 sm:p-4"
              >
                {/* Naam, date aur delete */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-gray-900">
                    You
                  </span>

                  <div className="flex items-center gap-3">
                    {item.date && (
                      <span className="text-xs text-gray-400">
                        {new Date(item.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label="Delete review"
                      className="text-lg text-red-600 cursor-pointer hover:scale-110 transition-transform"
                    >
                      <RxCrossCircled />
                    </button>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 text-sm text-yellow-400 mt-1">
                  {[1, 2, 3, 4, 5].map((value) =>
                    value <= item.rating ? (
                      <FaStar key={value} />
                    ) : (
                      <FaRegStar key={value} />
                    ),
                  )}
                </div>

                {/* Comment */}
                {item.text && (
                  <p className="text-sm text-gray-700 mt-1 break-words">
                    {item.text}
                  </p>
                )}

                {/* Photos */}
                {item.photos?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {item.photos.map((src, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() =>
                          setPopupImage({
                            src,
                            rating: item.rating,
                            text: item.text,
                          })
                        }
                        className="cursor-pointer rounded-lg overflow-hidden border border-gray-200 hover:opacity-80 transition"
                      >
                        <img
                          src={src}
                          alt={`Review photo ${i + 1}`}
                          className="w-16 h-16 sm:w-20 sm:h-20 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Popup */}
      {popupImage && (
        <div
          onClick={() => setPopupImage(null)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-xl p-3"
          >
            <button
              type="button"
              onClick={() => setPopupImage(null)}
              aria-label="Close"
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white shadow-md text-lg font-bold cursor-pointer"
            >
              ✕
            </button>
            <img
              src={popupImage.src}
              alt="Selected review photo"
              className="max-h-[65vh] max-w-[85vw] sm:max-w-lg mx-auto object-contain rounded-lg"
            />


            
            <div className="mt-3 max-w-[85vw] sm:max-w-lg">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5 text-lg">
                  {[1, 2, 3, 4, 5].map((value) =>
                    value <= popupImage.rating ? (
                      <FaStar key={value} className="text-yellow-400" />
                    ) : (
                      <CiStar key={value} className="text-gray-400" />
                    ),
                  )}
                </div>
                <span className="text-sm font-bold text-gray-900">
                  {popupImage.rating} / 5
                </span>
              </div>
              <p className="text-sm text-gray-700 mt-1 break-words">
                {popupImage.text || "No comment"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Rating;