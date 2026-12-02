import React from 'react';

const giftCards = [
  {
    id: 'price',
    title: 'Best price guarantee',
    description: "If you purchase an item & the price drops at Macy's, ask & we'll adjust it. Ends 12/24.",
    linkText: 'Details',
    href: '#best-price',
    visualType: 'tag',
  },
  {
    id: 'returns',
    title: 'Easy extended returns',
    description: 'Make returns for free anytime up until 1/31.',
    linkText: 'Details',
    href: '#extended-returns',
    visualType: 'box',
  },
  {
    id: 'shipping',
    title: 'Get free shipping',
    description: 'With any $25 purchase or no minimum for Gold/Platinum members with your Macy’s Card. Ends 12/21.',
    linkText: 'Details',
    href: '#free-shipping',
    visualType: 'truck',
  },
  {
    id: 'pickup',
    title: 'Buy online, pick up in store today',
    description: 'Order by 4PM local time.',
    linkText: 'Shop now',
    href: '#pickup',
    visualType: 'phone',
  },
  {
    id: 'delivery',
    title: 'Same-day delivery',
    description: 'With $25+ purchase. Powered by Doordash.',
    linkText: 'Details',
    href: '#same-day-delivery',
    visualType: 'doordash',
  },
];

function CardVisual({ type }) {
  switch (type) {
    case 'tag':
      return (
        <div className="relative flex items-center justify-center h-28 select-none animate-float-slow group-hover:scale-105 transition-transform duration-500">
          <div className="relative w-20 h-24 bg-[#f3f4f6] rounded-xl shadow-[0_14px_24px_rgba(0,0,0,0.14)] border border-white flex items-center justify-center -rotate-6 group-hover:rotate-0 transition-transform duration-500">
            <span className="w-3 h-3 rounded-full bg-gray-300 top-2.5 absolute" />
            <span className="text-[#e31837] text-3xl leading-none mt-2">★</span>
            <span className="absolute -left-3 top-4 w-10 h-10 rounded-full bg-[#b91c1c] text-white text-[10px] font-bold leading-tight flex flex-col items-center justify-center shadow-md -rotate-12 group-hover:scale-110 transition-transform duration-300">
              <span>Best</span>
              <span>Price</span>
            </span>
          </div>
        </div>
      );

    case 'box':
      return (
        <div className="relative flex flex-col items-center justify-end h-28 select-none group-hover:scale-105 transition-transform duration-500">
          <span className="mb-1.5 px-2.5 py-1 rounded-md bg-[#fde68a] text-[#78350f] text-[10px] font-bold tracking-tight shadow-xs animate-bounce-subtle">
            Extended Returns
          </span>
          <div className="relative w-24 h-14 bg-[#c89b6e] rounded-xs shadow-[0_12px_20px_rgba(0,0,0,0.16)] flex items-center justify-center border-t-4 border-[#d9b084]">
            <span className="w-full h-[2px] bg-[#9c7248]/60 absolute top-1/2 -translate-y-1/2" />
            <span className="relative z-10 text-[#e31837] text-xl leading-none">★</span>
          </div>
        </div>
      );

    case 'truck':
      return (
        <div className="relative flex items-end justify-center h-28 select-none group-hover:translate-x-1.5 transition-transform duration-500">
          {/* Gift on truck */}
          <div className="relative z-10 -mr-2 mb-3 w-11 h-11 rounded-md bg-[#991b1b] border border-[#fca5a5]/40 shadow-md flex items-center justify-center animate-float-slow">
            <span className="text-[#fca5a5] text-lg font-bold">+</span>
          </div>
          {/* Red Truck */}
          <div className="relative flex items-end">
            <div className="w-11 h-9 bg-[#c41e24] rounded-tl-md flex items-center justify-center shadow-md">
              <span className="text-white text-[9px]">★</span>
            </div>
            <div className="w-7 h-7 bg-[#d9262c] rounded-tr-md shadow-md flex items-center justify-end pr-1">
              <span className="w-2 h-2.5 bg-[#fca5a5]/80 rounded-[1px]" />
            </div>
            <span className="w-3.5 h-3.5 rounded-full bg-gray-900 border-2 border-gray-300 -ml-14 -mb-1.5" />
            <span className="w-3.5 h-3.5 rounded-full bg-gray-900 border-2 border-gray-300 ml-6 -mb-1.5" />
          </div>
        </div>
      );

    case 'phone':
      return (
        <div className="relative flex items-center justify-center h-28 select-none animate-float-slow group-hover:scale-105 transition-transform duration-500">
          <div className="w-16 h-24 rounded-2xl bg-[#1f2937] p-1.5 shadow-[0_14px_22px_rgba(0,0,0,0.18)] rotate-12 group-hover:rotate-6 transition-transform duration-500">
            <div className="w-full h-full rounded-xl bg-white flex items-center justify-center">
              <span className="text-[#e31837] text-2xl leading-none">★</span>
            </div>
          </div>
        </div>
      );

    case 'doordash':
    default:
      return (
        <div className="flex items-center justify-center h-28 select-none group-hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-1.5 text-[#ff3008] font-black tracking-tighter text-lg sm:text-xl uppercase">
            <svg
              viewBox="0 0 24 14"
              fill="currentColor"
              className="w-6 h-4 shrink-0 animate-pulse"
              aria-hidden="true"
            >
              <path d="M21.8 2.1C20.9.8 19.3 0 17.5 0H1L3.3 4.2h13.5c.8 0 1.4.6 1.4 1.3 0 .7-.6 1.3-1.4 1.3H8.5l2.2 4.2h6.8c3.6 0 6.5-2.6 6.5-5.8 0-1.2-.8-2.4-2.2-3.1Z" />
            </svg>
            <span>DOORDASH</span>
          </div>
        </div>
      );
  }
}

function GiftAnime() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6">
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes bounceSubtle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        .animate-float-slow {
          animation: floatSlow 3.2s ease-in-out infinite;
        }
        .animate-bounce-subtle {
          animation: bounceSubtle 2.4s ease-in-out infinite;
        }
      `}</style>

      {/* Top Banner */}
      <div className="w-full bg-[#f4f4f4] px-5 sm:px-8 py-4 sm:py-5 mb-4">
        <h2 className="text-xl sm:text-[26px] font-semibold tracking-tight text-[#1a1a1a]">
          Find it. Get it.{' '}
          <span className="text-[#d6112d] font-bold inline-block hover:scale-105 transition-transform duration-200">
            Gift it.
          </span>
        </h2>
      </div>

      {/* 5 Cards Row / Horizontal Scroll on Small Screens */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
        
        {giftCards.map((card) => (
          <div
            key={card.id}
            className="group relative bg-[#f6f6f6] hover:bg-[#f0f0f0] transition-colors duration-300 p-5 flex flex-col justify-between min-h-[295px] overflow-hidden"
          >
            <div>
              <h3 className="text-lg sm:text-[21px] font-semibold leading-[1.18] tracking-tight text-[#1a1a1a] mb-2.5">
                {card.title}
              </h3>

              <p className="text-[11px] sm:text-xs leading-[1.45] text-[#262626]">
                {card.description}{' '}
                <a
                  href={card.href}
                  className="underline underline-offset-2 text-[#1a1a1a] hover:text-[#d6112d] transition-colors"
                >
                  {card.linkText}
                </a>
              </p>
            </div>

            <div className="mt-4">
              <CardVisual type={card.visualType} />
            </div>

            {/* Bottom-right Play / Next Button */}
            <button
              type="button"
              aria-label={`More about ${card.title}`}
              className="absolute bottom-3 right-3 w-5 h-5 rounded-full bg-black/80 hover:bg-black text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 cursor-pointer"
            >
              <span className="text-[8px] translate-x-[0.5px]">▶</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default GiftAnime;