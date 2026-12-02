import React from "react";
import "./BeautySpotlightCard.css";

export default function BeautySpotlightMarquee({
  beautyProduct = [],
  openProduct = () => {},
}) {
  return (
    <div className="marquee-wrapper relative w-full overflow-hidden py-8 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
      <ul className="flex overflow-x-auto snap-x snap-mandatory gap-6 sm:gap-8 py-4 px-2 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {beautyProduct.map((item, idx) => (
          <li
            key={item.id ?? idx}
            onClick={() => openProduct(item)}
            className="group cursor-pointer flex flex-col items-center shrink-0 snap-start"
          >
            <div className="beauty-spotlight-card relative flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-2xl p-5">
              <img
                src={item.img}
                alt={item.title || `Beauty Brand ${idx + 1}`}
                className="w-full h-full object-contain drop-shadow-[0_10px_12px_rgba(0,0,0,0.55)]"
              />
            </div>

            {item.title && (
              <span className="mt-2.5 w-36 sm:w-44 md:w-48 text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 text-center line-clamp-1 group-hover:text-black dark:group-hover:text-white transition-colors">
                {item.title}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}