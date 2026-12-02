import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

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
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_var(--mx,50%)_var(--my,50%),rgba(255,255,255,0.22),transparent_55%)]" />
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

/* ===== SECTION ===== */
export default function DealsForHer({
  herShop = [],
  openProduct,
  handleHerDealsScroll,
  herDealScrollRef,
}) {
  const [first, ...rest] = herShop;
  const arrowClass =
    'flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur-md text-white border border-white/25 shadow-lg transition cursor-pointer absolute top-1/2 -translate-y-1/2 z-30 active:scale-95';

  return (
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
        {first && (
          <GlassCard
            as="div"
            product={first}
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
            className={`${arrowClass} left-1 sm:left-2`}
          >
            <FaChevronLeft className="text-sm sm:text-base" />
          </button>

          {/* upar-neeche padding zaroori hai, warna hover par card/shadow kat jayega */}
          <ul
            ref={herDealScrollRef}
            className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory scroll-px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-3 pt-8 pb-14"
          >
            {rest.map((H, idx) => (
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
            className={`${arrowClass} right-1 sm:right-2`}
          >
            <FaChevronRight className="text-sm sm:text-base" />
          </button>
        </div>
      </div>
    </section>
  );
}