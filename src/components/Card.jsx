import React, { useState, useEffect, useRef } from 'react';
import {
  FaCaretLeft,
  FaCaretRight,
  FaChevronLeft,
  FaChevronRight,
  FaPause,
  FaPlay,
} from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi2';
import GiftAnime from './GiftAnime';
import { useNavigate } from 'react-router-dom';


const DUMMY_API = 'https://dummyjson.com/products/category/';
const JEWELRY_API = 'https://fakestoreapi.com/products/category/jewelery';

const CARD_CATEGORIES = [
  'womens-dresses',
  'beauty',
  'fragrances',
  'womens-shoes',
  'womens-bags',
  'kitchen-accessories',
  'mens-shirts',
  'tops',
  'sports-accessories',
];
const DEAL_CATEGORIES = ['womens-watches', 'mens-watches', 'sunglasses'];
const HER_CATEGORIES = ['womens-dresses', 'tops'];
const GIFT_CATEGORIES = ['home-decoration', 'skin-care', 'womens-jewellery'];
const FEATURED = [
  { slug: 'fragrances', title: 'Fragrance' },
  { slug: 'beauty', title: 'Beauty' },
  { slug: 'womens-jewellery', title: 'Jewelry & Watches' },
  { slug: 'womens-bags', title: 'HandBags & Accessories' },
  { slug: 'womens-shoes', title: 'Boots & Shoes' },
  { slug: 'home-decoration', title: 'Home Decor' },
];
const MOVE_CATEGORIES = [
  'womens-dresses',
  'womens-bags',
  'fragrances',
  'womens-shoes',
  'womens-watches',
  'sunglasses',
  'beauty',
  'mens-shirts',
];

const ALL_CATEGORIES = [
  ...new Set([
    ...CARD_CATEGORIES,
    ...DEAL_CATEGORIES,
    ...HER_CATEGORIES,
    ...GIFT_CATEGORIES,
    ...FEATURED.map((f) => f.slug),
    ...MOVE_CATEGORIES,
  ]),
];

const VISIBLE_COUNT = 4;

const fetchJson = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Product load error');
  return res.json();
};

/* Mouse ke hisaab se card ko 3D tilt karta hai (touch par band) */
const handleTilt = (e) => {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const { left, top, width, height } = el.getBoundingClientRect();
  const x = (e.clientX - left) / width;
  const y = (e.clientY - top) / height;
  el.style.setProperty('--rx', `${(0.5 - y) * 16}deg`);
  el.style.setProperty('--ry', `${(x - 0.5) * 16}deg`);
  el.style.setProperty('--mx', `${x * 100}%`);
  el.style.setProperty('--my', `${y * 100}%`);
};

const resetTilt = (e) => {
  ['--rx', '--ry', '--mx', '--my'].forEach((v) =>
    e.currentTarget.style.removeProperty(v)
  );
};

/* ===== EK PRODUCT = EK GLASS CARD ===== */
function GlassCard({ as: Tag = 'li', product: H, index, big = false, onOpen }) {
  const title = H.title || H.name || `Deal for Her ${index + 1}`;
  const price = H.price ? `$${H.price}` : 'Special Deal';
  const old = H.oldPrice || H.mrp;
  const discount =
    H.discount ||
    (old && H.price
      ? `${Math.round(((old - H.price) / old) * 100)}% OFF`
      : 'BEST');
  const rating =
    typeof H.rating === 'number' ? `${H.rating} ★` : H.rating || '4.8 ★';
  const sizes = Array.isArray(H.sizes) ? H.sizes : ['XS', 'S', 'M', 'L'];

  return (
    <Tag
      tabIndex={0}
      onClick={() => onOpen(H)}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(H)}
      onPointerMove={handleTilt}
      onPointerLeave={resetTilt}
      className={`group relative shrink-0 snap-start cursor-pointer select-none outline-none [perspective:900px] ${
        big
          ? 'w-[260px] md:w-[280px] h-[430px] md:h-[460px]'
          : 'w-[190px] sm:w-[210px] lg:w-[230px] h-[350px] sm:h-[380px]'
      }`}
    >
      {/* 3D body */}
      <div className="relative w-full h-full rounded-2xl [transform-style:preserve-3d] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] transition-all duration-200 ease-out group-hover:-translate-y-2 shadow-[0_18px_30px_-12px_rgba(0,0,0,0.55)] group-hover:shadow-[0_28px_40px_-14px_rgba(0,0,0,0.7)] group-focus-visible:ring-2 group-focus-visible:ring-gray-900">
        {/* Transparent black-gray glass layer */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-500/55 via-gray-800/60 to-black/75 backdrop-blur-xl border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1px_0_rgba(0,0,0,0.5)]">
          {/* Upar ki glass reflection */}
          <div className="absolute -top-1/4 -left-1/4 w-[150%] h-1/2 -rotate-12 bg-gradient-to-b from-white/20 to-transparent" />
          {/* Mouse ke saath chalne wali chamak */}
          
        </div>

        {/* Content */}
        <div className="relative flex flex-col h-full p-3 [transform-style:preserve-3d]">
          {/* Discount + Rating */}
          <div className="flex items-center justify-between gap-2 [transform:translateZ(30px)]">
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-rose-500 text-white shadow">
              {discount}
            </span>
            <span className="px-2 py-0.5 text-[11px] font-bold rounded-md bg-white/90 text-gray-900 shadow">
              {rating}
            </span>
          </div>

          {/* Image - card se bahar ubhri hui */}
          <div className="flex-1 min-h-0 my-2 [transform:translateZ(45px)]">
            <img
              src={H.img}
              alt={title}
              className="w-full h-full object-contain drop-shadow-[0_14px_14px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-out group-hover:scale-110"
            />
          </div>

          {/* Product details */}
          <div className="rounded-xl bg-black/35 border border-white/15 p-2.5 flex flex-col gap-1.5 [transform:translateZ(25px)]">
            <h3
              className={`font-semibold text-white leading-snug line-clamp-2 ${
                big ? 'text-base' : 'text-sm'
              }`}
              title={title}
            >
              {title}
            </h3>

            <div className="flex items-baseline gap-1.5">
              <span
                className={`font-bold text-white ${
                  big ? 'text-lg' : 'text-base'
                }`}
              >
                {price}
              </span>
              {old && (
                <span className="text-[11px] text-gray-300 line-through">
                  ${old}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1">
              <span className="text-[9px] uppercase tracking-wider text-gray-300 font-semibold mr-0.5">
                Sizes
              </span>
              {sizes.slice(0, 4).map((sz) => (
                <span
                  key={sz}
                  className="px-1.5 py-0.5 text-[10px] font-semibold rounded bg-white/10 text-white border border-white/20"
                >
                  {sz}
                </span>
              ))}
            </div>

            <span className="mt-0.5 w-full text-center py-1.5 text-[11px] font-bold rounded-full bg-white/90 text-black group-hover:bg-white transition">
              View →
            </span>
          </div>
        </div>
      </div>
    </Tag>
  );
}

function Card() {
  const [startIndex, setStartIndex] = useState(0);
  const dealsScrollRef = useRef(null);
  const herDealScrollRef = useRef(null);
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(true);
  const trackRef = useRef(null);
  const posRef = useRef(0);
  const [beautyZoom, setBeautyZoom] = useState(1);

  useEffect(() => {
    let animationId;
    const speed = 0.6;

    const animate = () => {
      if (isPlaying && trackRef.current) {
        const halfWidth = trackRef.current.scrollWidth / 2;
        posRef.current += speed;
        if (posRef.current >= halfWidth) {
          posRef.current = 0;
        }
        trackRef.current.style.transform = `translate3d(-${posRef.current}px, 0, 0)`;
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [isPlaying]);

  const handleManualStep = (direction) => {
    if (!trackRef.current) return;
    const halfWidth = trackRef.current.scrollWidth / 2;
    const step = 300;
    if (direction === 'left') {
      posRef.current =
        posRef.current - step < 0 ? halfWidth - step : posRef.current - step;
    } else {
      posRef.current = (posRef.current + step) % halfWidth;
    }
    trackRef.current.style.transform = `translate3d(-${posRef.current}px, 0, 0)`;
  };

  useEffect(() => {
    const loadProducts = async () => {
      const dummyRequests = ALL_CATEGORIES.map(async (slug) => {
        const json = await fetchJson(`${DUMMY_API}${slug}`);
        const products = json.products.map((item) => ({
          ...item,
          image: item.images?.[0] || item.thumbnail,
          source: 'dummy',
        }));
        return [slug, products];
      });

      const jewelryRequest = fetchJson(JEWELRY_API).then((json) => [
        'jewelry',
        json.map((item) => ({ ...item, source: 'fakestore' })),
      ]);

      const results = await Promise.allSettled([
        ...dummyRequests,
        jewelryRequest,
      ]);
      const success = results
        .filter((r) => r.status === 'fulfilled')
        .map((r) => r.value);

      if (success.length === 0) {
        setError('Product load error');
      } else {
        setData(Object.fromEntries(success));
      }
      setLoading(false);
    };

    loadProducts();
  }, []);

  const getProducts = (slug) => data[slug] || [];
  const getMany = (slugs) => slugs.flatMap(getProducts);

  const Cards = CARD_CATEGORIES.map((slug) => getProducts(slug)[0])
    .filter(Boolean)
    .map((item, idx) => {
      const discount = item.discountPercentage || 0;
      const card = {
        id: item.id,
        source: item.source,
        name: 'TRENDING',
        dress: item.title,
        img: item.image,
      };

      if (idx === 1 || idx === 3) {
        return {
          ...card,
          name: idx === 3 ? '' : card.name,
          subtitle: 'Starting at',
          price: `$${item.price}`,
          oldPrice: `$${(item.price / (1 - discount / 100)).toFixed(2)}`,
        };
      }
      return { ...card, off: `${Math.round(discount)}% OFF` };
    });

  const beautyProduct = [
    ...getProducts('beauty'),
    ...getProducts('jewelry'),
  ].map((item) => ({
    id: item.id,
    source: item.source,
    img: item.image,
    title: item.title,
  }));

  const assetDP = getMany(DEAL_CATEGORIES)
    .slice(0, 9)
    .map((item) => ({
      id: item.id,
      source: item.source,
      img: item.image,
      title: item.title,
    }));

  const herShop = getMany(HER_CATEGORIES)
    .slice(0, 10)
    .map((item) => {
      const off = item.discountPercentage || 0;
      const hasOff = Math.round(off) > 0;
      return {
        id: item.id,
        source: item.source,
        img: item.image,
        title: item.title,
        price: item.price,
        oldPrice: hasOff ? (item.price / (1 - off / 100)).toFixed(2) : null,
        discount: hasOff ? `${Math.round(off)}% OFF` : null,
        rating: item.rating,
      };
    });

  const FeatureArr = FEATURED.map(({ slug, title }) => {
    const item = getProducts(slug)[0];
    return {
      id: item?.id,
      source: item?.source,
      title,
      img: item?.image,
    };
  }).filter((f) => f.img);

  const GiftS = getMany(GIFT_CATEGORIES)
    .slice(0, 11)
    .map((item) => ({
      id: item.id,
      source: item.source,
      img: item.image,
      title: item.title,
      price: `$${item.price}`,
    }));

  const moveProducts = MOVE_CATEGORIES.map((slug) => getProducts(slug)[1]);

  const openProduct = ({ id, source }) => {
    navigate(`/product/${id}`, { state: { source } });
  };

  const handlePrev = () => {
    setStartIndex((prev) =>
      prev === 0 ? Math.max(0, Cards.length - VISIBLE_COUNT) : prev - 1
    );
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + VISIBLE_COUNT >= Cards.length ? 0 : prev + 1
    );
  };

  const handleDealsScroll = (direction) => {
    if (!dealsScrollRef.current) return;
    const container = dealsScrollRef.current;
    const scrollAmount = container.clientWidth * 0.75;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const handleHerDealsScroll = (direction) => {
    if (!herDealScrollRef.current) return;
    const container = herDealScrollRef.current;
    const scrollAmount = container.clientWidth * 0.75;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  // ✅ NEW: Mouse-follow spotlight handler (beauty cards ke liye)
  const handleBeautyMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const renderMoveImage = (index) => {
    const item = moveProducts[index];
    if (!item) return null;
    return (
      <img
        src={item.image}
        alt={item.title}
        onClick={() => openProduct(item)}
        className="w-full h-full object-contain p-2 cursor-pointer"
      />
    );
  };

  const renderGridBlocks = (keyPrefix) => (
    <div
      key={keyPrefix}
      className="grid grid-rows-2 grid-flow-col auto-cols-[155px] sm:auto-cols-[180px] md:auto-cols-[200px] gap-2.5 sm:gap-3 h-full shrink-0 pr-2.5 sm:pr-3"
    >
      <div className="col-span-2 row-span-1 rounded-2xl overflow-hidden bg-[#14472c] relative flex flex-col items-center justify-center text-center p-6">
        <HiSparkles className="text-white text-xl sm:text-2xl mb-2" />
        <p className="font-serif text-white text-xl sm:text-2xl leading-snug">
          Find brands,
          <br />
          trends and the perfect
          <br />
          gift—instantly
        </p>
      </div>

      <div className="col-span-2 row-span-1 rounded-2xl overflow-hidden bg-[#0f172a] relative">
        {renderMoveImage(0)}
      </div>

      <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden bg-[#e5e7eb] relative">
        {renderMoveImage(1)}
      </div>

      <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden bg-[#14472c] relative">
        {renderMoveImage(2)}
      </div>

      <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden bg-[#14472c] relative">
        {renderMoveImage(3)}
      </div>

      <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden bg-[#450a0a] relative">
        {renderMoveImage(4)}
      </div>

      <div className="col-span-2 row-span-1 rounded-2xl overflow-hidden bg-[#1c1917] relative">
        {renderMoveImage(5)}
      </div>

      <div className="col-span-2 row-span-1 rounded-2xl overflow-hidden bg-[#14472c] relative flex flex-col items-center justify-center text-center p-6">
        <HiSparkles className="text-white text-xl sm:text-2xl mb-2" />
        <p className="font-serif text-white text-2xl sm:text-3xl leading-tight">
          Describe it.
          <br />
          We&apos;ll find it.
        </p>
      </div>

      <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden bg-[#14472c] relative">
        {renderMoveImage(6)}
      </div>

      <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden bg-[#14472c] relative">
        {renderMoveImage(7)}
      </div>
    </div>
  );

  const visibleCards = Cards.slice(startIndex, startIndex + VISIBLE_COUNT);

  if (loading) {
    return <p className="py-20 text-center text-gray-600">Loading...</p>;
  }

  if (error) {
    return <p className="py-20 text-center text-red-600">{error}</p>;
  }

  return (
    <div>
      {/* ===== Glassmorphism 3D CSS (ek hi jagah, yahi rahega) ===== */}
      <style>{`
        .beauty-spotlight-card {
          position: relative;
          isolation: isolate;
          background:
            linear-gradient(
              145deg,
              rgba(255, 255, 255, 0.55) 0%,
              rgba(255, 255, 255, 0.15) 40%,
              rgba(255, 255, 255, 0.05) 100%
            ),
            rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(18px) saturate(180%);
          -webkit-backdrop-filter: blur(18px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.45);
          border-radius: 1rem;
          box-shadow:
            0 1px 0 rgba(255, 255, 255, 0.9) inset,
            0 -1px 0 rgba(255, 255, 255, 0.25) inset,
            0 0 0 1px rgba(255, 255, 255, 0.05) inset,
            0 10px 25px -8px rgba(0, 0, 0, 0.35),
            0 4px 10px -4px rgba(0, 0, 0, 0.25),
            0 20px 45px -20px rgba(120, 90, 200, 0.25);
          transform: perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0);
          transition:
            transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.4s ease;
          will-change: transform, box-shadow;
        }

        /* ✅ Mouse-follow spotlight shine (ab cursor ke sath ghumega) */
        .beauty-spotlight-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: radial-gradient(
            220px circle at var(--mx, 50%) var(--my, 0%),
            rgba(255, 255, 255, 0.75) 0%,
            rgba(255, 255, 255, 0) 55%
          );
          pointer-events: none;
          z-index: 2;
          opacity: 0.7;
          transition: opacity 0.4s ease;
        }

        /* Bottom inner glow */
        .beauty-spotlight-card::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: radial-gradient(
            100% 60% at 50% 110%,
            rgba(160, 130, 255, 0.25) 0%,
            transparent 60%
          );
          pointer-events: none;
          z-index: 1;
        }

        .beauty-spotlight-card img {
          position: relative;
          z-index: 3;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          filter: drop-shadow(0 8px 10px rgba(0, 0, 0, 0.35));
        }

        .group:hover .beauty-spotlight-card {
          transform:
            perspective(900px)
            rotateX(8deg)
            rotateY(-8deg)
            translateY(-6px)
            translateZ(20px);
          border-color: rgba(255, 255, 255, 0.7);
          box-shadow:
            0 1px 0 rgba(255, 255, 255, 1) inset,
            0 -1px 0 rgba(255, 255, 255, 0.4) inset,
            0 25px 50px -12px rgba(0, 0, 0, 0.4),
            0 10px 20px -8px rgba(0, 0, 0, 0.3),
            0 30px 60px -25px rgba(140, 100, 255, 0.45);
        }

        .group:hover .beauty-spotlight-card::before { opacity: 1; }

        .group:hover .beauty-spotlight-card img {
          transform: scale(1.06) translateZ(15px);
        }

        .group:active .beauty-spotlight-card {
          transform:
            perspective(900px)
            rotateX(3deg)
            rotateY(-3deg)
            translateY(-2px)
            translateZ(8px)
            scale(0.985);
        }

        @media (prefers-color-scheme: dark) {
          .beauty-spotlight-card {
            background:
              linear-gradient(
                145deg,
                rgba(255, 255, 255, 0.12) 0%,
                rgba(255, 255, 255, 0.04) 50%,
                rgba(255, 255, 255, 0.02) 100%
              ),
              rgba(20, 20, 30, 0.35);
            border-color: rgba(255, 255, 255, 0.18);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .beauty-spotlight-card,
          .beauty-spotlight-card img { transition: none; }
          .group:hover .beauty-spotlight-card { transform: none; }
        }
      `}</style>

      {/* ========== TRENDING CARDS ========== */}
      <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 overflow-x-hidden">
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Cards"
            className="hidden sm:flex absolute -left-3 lg:-left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 text-gray-900 border border-gray-200 items-center justify-center shadow-md hover:bg-white hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <FaCaretLeft className="text-lg" />
          </button>

          <ul className="min-w-0 flex-1 flex lg:grid lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto lg:overflow-x-visible snap-x snap-mandatory scroll-smooth pb-2 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {visibleCards.map((item) => (
              <li
                key={`${item.source}-${item.id}`}
                onClick={() => openProduct(item)}
                className="group relative shrink-0 w-[78%] sm:w-[46%] lg:w-auto snap-start h-[440px] rounded-2xl overflow-hidden bg-[radial-gradient(circle_at_50%_46%,_#525252_0%,_#1c1c1e_55%,_#0a0a0a_100%)] text-white flex flex-col justify-between items-center text-center px-6 pb-7 pt-11 cursor-pointer shadow-lg select-none"
              >
                {item.name && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#e11d1d] text-white text-[11px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-b-md shadow-sm z-10">
                    {item.name}
                  </span>
                )}

                <h3 className="text-xl sm:text-[22px] font-semibold leading-tight tracking-tight z-10 min-h-[54px] flex items-center justify-center max-w-[230px]">
                  {item.dress}
                </h3>

                <div className="w-full h-56 flex items-center justify-center my-1 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.dress}
                    className="max-h-full max-w-[88%] object-contain scale-105 group-hover:scale-95 drop-shadow-[0_22px_20px_rgba(0,0,0,0.85)] transition-transform duration-500 ease-out"
                  />
                </div>

                <div className="z-10 flex flex-col items-center justify-end min-h-[64px]">
                  {item.off ? (
                    <p className="text-2xl sm:text-[25px] font-bold tracking-wide uppercase">
                      {item.off}
                    </p>
                  ) : (
                    <>
                      {item.subtitle && (
                        <span className="text-xs sm:text-sm font-medium text-gray-200 mb-1">
                          {item.subtitle}
                        </span>
                      )}
                      {item.price && (
                        <span className="text-2xl sm:text-[26px] font-bold leading-none">
                          {item.price}
                        </span>
                      )}
                      {item.oldPrice && (
                        <span className="text-sm sm:text-base font-semibold text-gray-400 line-through mt-1">
                          {item.oldPrice}
                        </span>
                      )}
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Cards"
            className="flex absolute right-2 sm:-right-3 lg:-right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 text-gray-900 border border-gray-200 items-center justify-center shadow-md hover:bg-white hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <FaCaretRight className="text-lg" />
          </button>
        </div>
      </section>
{/* new code here  */}




<section className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 bg-gradient-to-br from-[#315B78] via-[#19364F] to-[#0B1B2B] overflow-hidden rounded-3xl mb-10">

  {/* ================= BACKGROUND GLASS LIGHTS ================= */}
  <div className="absolute inset-0 pointer-events-none">

    {/* Ice blue light */}
    <div className="absolute top-[-15%] left-[-10%] w-[45%] h-[60%] bg-[#8EC5FC]/20 rounded-full blur-[130px]" />

    {/* Mint light */}
    <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[50%] bg-[#65EAD0]/10 rounded-full blur-[130px]" />

    {/* Bottom blue light */}
    <div className="absolute bottom-[-20%] left-[20%] w-[50%] h-[60%] bg-[#4A8AC7]/20 rounded-full blur-[130px]" />

    {/* Center soft light */}
    <div className="absolute top-[25%] left-[40%] w-[30%] h-[45%] bg-[#DDF4FF]/10 rounded-full blur-[110px]" />

  </div>

  {/* ================= PREMIUM GLASS CSS ================= */}
 
<style>{`

    /* ===== PREMIUM ICY 3D GLASS CARD ===== */
    .beauty-glass-card {
      --beauty-zoom: 1;

      width: calc(9rem * var(--beauty-zoom));
      height: calc(9rem * var(--beauty-zoom));

      position: relative;
      isolation: isolate;
      overflow: hidden;

      border-radius: 28px;

      border: 1px solid rgba(220,245,255,0.48);

      /* ===== ICY BLUE GLASS SURFACE ===== */
      background:
        linear-gradient(
          145deg,
          rgba(225,245,255,0.32) 0%,
          rgba(170,215,250,0.20) 22%,
          rgba(90,145,195,0.14) 50%,
          rgba(200,235,255,0.18) 78%,
          rgba(235,250,255,0.30) 100%
        );

      backdrop-filter: blur(28px) saturate(170%);
      -webkit-backdrop-filter: blur(28px) saturate(170%);

      /* ===== REALISTIC GLASS DEPTH ===== */
      box-shadow:
        inset 1.5px 1.5px 2px rgba(255,255,255,0.75),
        inset -1.5px -1.5px 3px rgba(130,190,235,0.22),
        inset 0 0 25px rgba(210,240,255,0.12),
        0 10px 25px rgba(5,20,40,0.10),
        0 25px 45px rgba(5,20,40,0.16);

      transform:
        perspective(1200px)
        rotateX(0deg)
        rotateY(0deg)
        translateZ(0);

      transition:
        transform 0.55s cubic-bezier(.2,.8,.2,1),
        box-shadow 0.5s ease,
        border-color 0.4s ease,
        background 0.4s ease;

      will-change: transform;
    }


    /* ===== GLASS REFLECTION LAYER ===== */
    .beauty-glass-card::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      z-index: 2;

      background:
        linear-gradient(
          125deg,
          rgba(255,255,255,0.72) 0%,
          rgba(235,250,255,0.32) 10%,
          rgba(210,240,255,0.10) 24%,
          transparent 42%,
          transparent 68%,
          rgba(190,225,255,0.18) 85%,
          rgba(255,255,255,0.30) 100%
        );

      opacity: 0.72;
      transition: opacity 0.45s ease;
    }


    /* ===== SOFT INNER LIGHT ===== */
    .beauty-glass-card::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      z-index: 1;

      background:
        radial-gradient(
          ellipse at 15% 10%,
          rgba(255,255,255,0.32),
          transparent 45%
        ),
        radial-gradient(
          ellipse at 85% 90%,
          rgba(142,197,252,0.20),
          transparent 55%
        );

      opacity: 0.65;
    }


    /* ===== PRODUCT IMAGE ===== */
    .beauty-glass-card img {
      position: relative;
      z-index: 3;

      width: 100%;
      height: 100%;
      object-fit: contain;
      padding: 18px;

      filter:
        drop-shadow(0 8px 12px rgba(10,25,45,0.20));

      transition:
        transform 0.55s cubic-bezier(.2,.8,.2,1),
        filter 0.5s ease;
    }


    /* ===== PREMIUM 3D HOVER ===== */
    .beauty-glass-item:hover .beauty-glass-card {
      transform:
        perspective(1200px)
        rotateX(6deg)
        rotateY(-7deg)
        translateY(-12px)
        translateZ(20px)
        scale(1.045);

      border-color: rgba(235,250,255,0.78);

      background:
        linear-gradient(
          145deg,
          rgba(235,250,255,0.42) 0%,
          rgba(190,225,255,0.25) 25%,
          rgba(120,175,220,0.18) 55%,
          rgba(220,245,255,0.28) 100%
        );

      box-shadow:
        inset 2px 2px 3px rgba(255,255,255,0.88),
        inset -2px -2px 4px rgba(130,190,235,0.24),
        inset 0 0 35px rgba(225,245,255,0.18),
        0 18px 35px rgba(5,20,40,0.16),
        0 40px 65px rgba(5,20,40,0.22);
    }


    /* ===== REFLECTION ENHANCEMENT ===== */
    .beauty-glass-item:hover .beauty-glass-card::before {
      opacity: 1;
    }


    /* ===== IMAGE FLOAT ===== */
    .beauty-glass-item:hover .beauty-glass-card img {
      transform: scale(1.12) translateY(-5px);

      filter:
        drop-shadow(0 14px 16px rgba(10,25,45,0.24));
    }


    /* ===== ZOOM RESPONSIVE SIZE ===== */
    @media (min-width: 640px) {
      .beauty-glass-card {
        width: calc(11rem * var(--beauty-zoom));
        height: calc(11rem * var(--beauty-zoom));
      }
    }

    @media (min-width: 768px) {
      .beauty-glass-card {
        width: calc(12rem * var(--beauty-zoom));
        height: calc(12rem * var(--beauty-zoom));
      }
    }


    /* ===== MOBILE ===== */
    @media (max-width: 640px) {
      .beauty-glass-card {
        border-radius: 22px;
      }

      .beauty-glass-item:hover .beauty-glass-card {
        transform: translateY(-6px) scale(1.02);
      }
    }


    /* ===== ACCESSIBILITY ===== */
    @media (prefers-reduced-motion: reduce) {
      .beauty-glass-card,
      .beauty-glass-card img {
        transition: none;
      }
    }

  `}</style>


  {/* ================= SECTION CONTENT ================= */}
  <div className="relative z-10">

    {/* ===== HEADING & ZOOM CONTROLS ===== */}
    <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">

      <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
        Top Beauty Brands on&apos; Top
      </h2>

      {/* ===== ZOOM CONTROL PANEL ===== */}
      <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/[0.08] backdrop-blur-2xl border border-[#DDF4FF]/20 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.15),0_8px_20px_rgba(0,0,0,0.15)]">

        {/* Zoom Out */}
        <button
          onClick={() =>
            setBeautyZoom(prev =>
              Math.max(0.7, +(prev - 0.1).toFixed(1))
            )
          }
          disabled={beautyZoom <= 0.7}
          className="w-9 h-9 rounded-full bg-[#DDF4FF]/10 hover:bg-[#8EC5FC]/20 text-white text-xl flex items-center justify-center transition disabled:opacity-30"
          aria-label="Zoom out"
        >
          −
        </button>

        {/* Zoom Percentage */}
        <span className="text-xs font-semibold text-[#DDF4FF] min-w-[48px] text-center">
          {Math.round(beautyZoom * 100)}%
        </span>

        {/* Zoom In */}
        <button
          onClick={() =>
            setBeautyZoom(prev =>
              Math.min(1.4, +(prev + 0.1).toFixed(1))
            )
          }
          disabled={beautyZoom >= 1.4}
          className="w-9 h-9 rounded-full bg-[#DDF4FF]/10 hover:bg-[#8EC5FC]/20 text-white text-xl flex items-center justify-center transition disabled:opacity-30"
          aria-label="Zoom in"
        >
          +
        </button>

        {/* Reset */}
        <button
          onClick={() => setBeautyZoom(1)}
          className="px-2 text-xs font-semibold text-[#A9BED6] hover:text-[#65EAD0] transition"
        >
          Reset
        </button>

      </div>

    </div>

    {/* ================= PRODUCT CAROUSEL ================= */}
    <div className="marquee-wrapper relative w-full overflow-hidden py-8 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">

      <ul className="flex overflow-x-auto snap-x snap-mandatory gap-6 sm:gap-8 py-6 px-3 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

        {beautyProduct.map((item, idx) => (

          <li
            key={idx}
            onClick={() => openProduct(item)}
            className="beauty-glass-item group cursor-pointer flex flex-col items-center shrink-0 snap-start"
          >

            {/* ===== GLASS PRODUCT CARD ===== */}
            <div
              className="beauty-glass-card flex items-center justify-center"
              style={{ "--beauty-zoom": beautyZoom }}
            >

              <img
                src={item.img}
                alt={item.title || `Beauty Brand ${idx + 1}`}
              />

            </div>

            {/* ===== PRODUCT TITLE ===== */}
            {item.title && (
              <span
                className="mt-4 text-xs sm:text-sm font-semibold text-[#A9BED6] text-center line-clamp-1 transition-all duration-300 group-hover:text-[#DDF4FF] group-hover:translate-y-1"
                style={{
                  width: `calc(12rem * ${beautyZoom})`,
                  maxWidth: "85vw"
                }}
              >
                {item.title}
              </span>
            )}

          </li>

        ))}

      </ul>

    </div>

  </div>

</section>




      {/* ========== DEALS SECTION ========== */}
      <section className="w-full bg-black py-10 sm:py-14">
        <div className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <button
            type="button"
            onClick={() => handleDealsScroll('left')}
            aria-label="Previous Deals"
            className="flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/80 hover:bg-black text-white border border-white/15 shadow-lg transition cursor-pointer absolute left-6 sm:left-8 lg:left-12 top-1/2 -translate-y-1/2 z-20 active:scale-95"
          >
            <FaChevronLeft className="text-sm sm:text-base" />
          </button>

          <ul
            ref={dealsScrollRef}
            className="flex gap-3 sm:gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {assetDP.map((item, idx) => (
              <li
                key={idx}
                onClick={() => openProduct(item)}
                className="group relative shrink-0 snap-start w-[78%] xs:w-[58%] sm:w-[44%] md:w-[31%] lg:w-[23.5%] aspect-[3/4] rounded-xl overflow-hidden bg-zinc-900 cursor-pointer select-none"
              >
                <img
                  src={item.img}
                  alt={item.title || `Deal ${idx + 1}`}
                  className="w-full h-full object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {item.title && (
                  <div className="absolute inset-x-0 top-0 pt-5 sm:pt-6 px-4 text-center bg-gradient-to-b from-black/60 via-black/20 to-transparent pointer-events-none">
                    <h2 className="text-white text-lg sm:text-xl xl:text-[22px] font-bold tracking-tight drop-shadow">
                      {item.title}
                    </h2>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => handleDealsScroll('right')}
            aria-label="Next Deals"
            className="flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/80 hover:bg-black text-white border border-white/15 shadow-lg transition cursor-pointer absolute right-6 sm:right-8 lg:right-12 top-1/2 -translate-y-1/2 z-20 active:scale-95"
          >
            <FaChevronRight className="text-sm sm:text-base" />
          </button>
        </div>
      </section>

      {/* ========== DEALS FOR HER (3D Glass Cards) ========== */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-gray-100 via-white to-gray-200 w-full max-w-[1440px] mx-auto mb-6 px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
        {/* Peeche ke blur shapes - inse glass effect dikhta hai */}
        <div className="pointer-events-none absolute -z-10 top-10 left-[8%] w-72 h-72 rounded-full bg-gray-900/40 blur-3xl" />
        <div className="pointer-events-none absolute -z-10 bottom-0 left-[45%] w-80 h-80 rounded-full bg-gray-500/45 blur-3xl" />
        <div className="pointer-events-none absolute -z-10 top-16 right-[5%] w-64 h-64 rounded-full bg-gray-800/35 blur-3xl" />

        <h2 className="font-bold text-xl text-gray-900 mb-5 sm:text-2xl">
          Deals for Her
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-5">
          {/* LEFT - badi fixed card */}
          {herShop[0] && (
            <GlassCard
              as="div"
              product={herShop[0]}
              index={0}
              big
              onOpen={openProduct}
            />
          )}

          {/* RIGHT - scrollable cards */}
          <div className="relative w-full md:flex-1 min-w-0">
            <button
              type="button"
              onClick={() => handleHerDealsScroll('left')}
              aria-label="Previous Deals for Her"
              className="flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur-md text-white border border-white/25 shadow-lg transition cursor-pointer absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-30 active:scale-95"
            >
              <FaChevronLeft className="text-sm sm:text-base" />
            </button>

            {/* upar-neeche padding zaroori hai, warna hover par card/shadow kat jayega */}
            <ul
              ref={herDealScrollRef}
              className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory scroll-px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-3 pt-8 pb-14"
            >
              {herShop.slice(1).map((H, idx) => (
                <GlassCard
                  key={H.id ?? idx}
                  product={H}
                  index={idx + 1}
                  onOpen={openProduct}
                />
              ))}
            </ul>

            <button
              type="button"
              onClick={() => handleHerDealsScroll('right')}
              aria-label="Next Deals for Her"
              className="flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur-md text-white border border-white/25 shadow-lg transition cursor-pointer absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-30 active:scale-95"
            >
              <FaChevronRight className="text-sm sm:text-base" />
            </button>
          </div>
        </div>
      </section>

      
      <section className="w-full max-w-[1440px] mx-auto mb-6 px-4 sm:px-6 lg:px-10 py-4">
        <div className="relative flex flex-col lg:flex-row gap-3 items-stretch">
          <div
            className="relative z-20 w-full lg:w-[34%] xl:w-[32%] shrink-0 min-h-[340px] lg:h-[380px] rounded-xl overflow-hidden flex flex-col justify-between p-5 sm:p-6 text-white select-none shadow-lg"
            style={{
              backgroundColor: '#133822',
              backgroundImage: `
                repeating-linear-gradient(
                  90deg,
                  rgba(255, 255, 255, 0.04) 0px,
                  rgba(255, 255, 255, 0.04) 48px,
                  rgba(0, 0, 0, 0.22) 48px,
                  rgba(0, 0, 0, 0.22) 96px
                ),
                repeating-linear-gradient(
                  115deg,
                  rgba(34, 88, 56, 0.45) 0px,
                  rgba(34, 88, 56, 0.45) 90px,
                  rgba(11, 38, 22, 0.55) 90px,
                  rgba(11, 38, 22, 0.55) 180px
                ),
                radial-gradient(#d4af37 2.5px, transparent 3px)
              `,
              backgroundSize: '192px 100%, 360px 100%, 96px 150px',
              backgroundPosition: '0 0, 0 0, 24px 24px',
            }}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-1 text-[#e61938] mb-1.5">
                <HiSparkles className="text-lg sm:text-xl" />
              </div>

              <h2 className="font-serif text-xl sm:text-2xl leading-tight font-normal tracking-tight text-white mb-1.5">
                Ask DemoShop&apos;s what to wrap this holiday season
              </h2>

              <p className="text-xs text-gray-100 leading-snug mb-3 max-w-[280px]">
                Ask DemoShop&apos;s is our AI-powered assistant—tell us about who
                you&apos;re shopping for &amp; we&apos;ll help you narrow down
                gift ideas.
              </p>

              <button
                type="button"
                className="p-[2px] rounded-full bg-gradient-to-r from-[#e60023] via-[#9333ea] to-[#6366f1] shadow active:scale-95 transition cursor-pointer"
              >
                <span className="block bg-white text-gray-900 text-xs font-semibold px-4 py-1.5 rounded-full hover:bg-gray-50 transition">
                  Try it now
                </span>
              </button>
            </div>

            <div className="flex justify-end mt-2">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
                className="w-7 h-7 rounded-full bg-white text-gray-900 flex items-center justify-center shadow hover:bg-gray-100 transition cursor-pointer active:scale-95"
              >
                {isPlaying ? (
                  <FaPause className="text-[10px]" />
                ) : (
                  <FaPlay className="text-[10px] ml-0.5" />
                )}
              </button>
            </div>
          </div>

          <div className="relative flex-1 min-w-0 h-[310px] sm:h-[350px] overflow-hidden rounded-xl">
            <button
              type="button"
              onClick={() => handleManualStep('left')}
              aria-label="Previous"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-white/95 hover:bg-white text-gray-900 shadow-md border border-gray-200 transition cursor-pointer absolute left-2 top-1/2 -translate-y-1/2 z-20 active:scale-95"
            >
              <FaChevronLeft className="text-xs" />
            </button>

            <div ref={trackRef} className="flex h-full w-max will-change-transform">
              {renderGridBlocks('set-1')}
              {renderGridBlocks('set-2')}
            </div>

            <button
              type="button"
              onClick={() => handleManualStep('right')}
              aria-label="Next"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-white/95 hover:bg-white text-gray-900 shadow-md border border-gray-200 transition cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 z-20 active:scale-95"
            >
              <FaChevronRight className="text-xs" />
            </button>
          </div>
        </div>
      </section>

      
      <section className="w-full max-w-[1440px] mx-auto mb-5 px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
        <h2 className="text-xl sm:text-2xl text-gray-900 font-bold mb-5">
          Featured favorites
        </h2>

        <div className="relative flex items-center">
          <button
            type="button"
            onClick={() => handleDealsScroll('left')}
            aria-label="Previous Deals"
            className="flex md:hidden items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/80 hover:bg-black text-white border border-white/15 shadow-lg transition cursor-pointer absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 active:scale-95"
          >
            <FaChevronLeft className="text-sm sm:text-base" />
          </button>

          <ul className="flex overflow-x-auto snap-x snap-mandatory gap-3 sm:gap-4 lg:gap-5 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {FeatureArr.map((F, idx) => (
              <li
                key={idx}
                onClick={() => openProduct(F)}
                className="group cursor-pointer flex flex-col shrink-0 snap-start w-full sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-3rem)/4)] lg:w-[calc((100%-6.25rem)/6)]"
              >
                <div className="w-full aspect-square overflow-hidden rounded-lg bg-gray-100 mb-2.5">
                  <img
                    src={F.img}
                    alt={F.title || `Featured favorite ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xs sm:text-sm font-medium text-gray-800 leading-snug line-clamp-2 group-hover:text-gray-900 group-hover:underline underline-offset-4">
                  {F.title}
                </h3>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => handleDealsScroll('right')}
            aria-label="Next Deals"
            className="flex md:hidden items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/80 hover:bg-black text-white border border-white/15 shadow-lg transition cursor-pointer absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 active:scale-95"
          >
            <FaChevronRight className="text-sm sm:text-base" />
          </button>
        </div>
      </section>

      {/* ========== GIFT INSPIRATION ========== */}
      <section className="w-full max-w-[1440px] mx-auto mb-6 px-4 sm:px-8 py-8 sm:py-10 overflow-x-hidden">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          Gift inspiration
        </h2>

        <div>
          <ul className="flex items-center gap-5 sm:gap-7 font-semibold text-sm sm:text-base overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <li className="pb-2.5 border-b-2 border-black text-black cursor-pointer shrink-0">
              Advent Calendars
            </li>
            <li className="pb-2.5 border-b-2 border-transparent text-gray-700 hover:text-black cursor-pointer shrink-0">
              Top 100 Gifts
            </li>
            <li className="pb-2.5 border-b-2 border-transparent text-gray-700 hover:text-black cursor-pointer shrink-0">
              Fragrance Gifts
            </li>
            <li className="pb-2.5 border-b-2 border-transparent text-gray-700 hover:text-black cursor-pointer shrink-0">
              Sweet Treats
            </li>
            <li className="pb-2.5 border-b-2 border-transparent text-gray-700 hover:text-black cursor-pointer shrink-0">
              For Her
            </li>
            <li className="pb-2.5 border-b-2 border-transparent text-gray-700 hover:text-black cursor-pointer shrink-0">
              For Him
            </li>
          </ul>

          <hr className="border-gray-200 mb-6" />

          <div className="flex flex-col lg:flex-row gap-5 items-stretch">
            <div className="relative w-full lg:w-[270px] shrink-0 h-[340px] sm:h-[370px] overflow-hidden bg-[#0c4a38] text-white">
              {GiftS[0]?.img && (
                <img
                  src={GiftS[0].img}
                  alt={GiftS[0]?.title || 'Gift Inspiration'}
                  onClick={() => openProduct(GiftS[0])}
                  className="w-full h-full object-contain p-6 cursor-pointer"
                />
              )}
              <a
                href="#view-all"
                className="absolute bottom-4 left-4 text-xs sm:text-sm font-medium underline underline-offset-4 text-white hover:text-gray-200"
              >
                View All
              </a>
            </div>

            <ul className="min-w-0 flex-1 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3">
              {GiftS.map((G, idx) => (
                <li
                  key={idx}
                  onClick={() => openProduct(G)}
                  className="shrink-0 w-[62%] sm:w-[235px] snap-start flex flex-col justify-between bg-white cursor-pointer"
                >
                  <div>
                    <div className="relative w-full h-[230px] bg-[#f7f7f7] flex items-center justify-center p-4">
                      <button
                        type="button"
                        aria-label="Save item"
                        onClick={(e) => e.stopPropagation()}
                        className="absolute top-3 right-3 text-gray-700 hover:text-black transition cursor-pointer"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="w-5 h-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                          />
                        </svg>
                      </button>

                      <img
                        src={G.img}
                        alt={G.title || `Gift ${idx + 1}`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    <div className="pt-2.5 text-left">
                      {G.title && (
                        <p className="text-xs sm:text-sm font-medium text-gray-900 line-clamp-1">
                          {G.title}
                        </p>
                      )}

                      <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                        {G.price && (
                          <h3 className="text-xs sm:text-sm font-bold text-gray-900">
                            {G.price}
                          </h3>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <GiftAnime />
    </div>
  );
}

export default Card;