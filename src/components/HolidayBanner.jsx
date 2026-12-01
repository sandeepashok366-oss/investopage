import React, { useState, useEffect, useRef } from 'react';
import { FaChevronLeft, FaChevronRight, FaPause, FaPlay } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi2';
import moveA from "../assets/move1.png";
import moveB from "../assets/move2.png";
import moveC from "../assets/move3.png";
import moveD from "../assets/move4.png";
import moveE from "../assets/move5.png";
import moveF from "../assets/move6.png";
import moveG from "../assets/move7.png";
import moveH from "../assets/child1.jpg"


const moved={
    moveA,
    moveB,
    moveC,
    moveD,
    moveE,
    moveF,
    moveG,
    moveH
}

function HolidayBanner() {
  const [isPlaying, setIsPlaying] = useState(true);
  const trackRef = useRef(null);
  const posRef = useRef(0);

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
      posRef.current = posRef.current - step < 0 ? halfWidth - step : posRef.current - step;
    } else {
      posRef.current = (posRef.current + step) % halfWidth;
    }
    trackRef.current.style.transform = `translate3d(-${posRef.current}px, 0, 0)`;
  };

  const renderGridBlocks = (keyPrefix) => (
    <div
      key={keyPrefix}
      className="grid grid-rows-2 grid-flow-col auto-cols-[200px] sm:auto-cols-[235px] md:auto-cols-[260px] gap-3 sm:gap-4 h-full shrink-0 pr-3 sm:pr-4"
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
        <img src={moved.moveA} className='object-cover'  />
      </div>

      <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden bg-[#e5e7eb] relative">
       <img src={moved.moveB}/>
      </div>

      <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden bg-[#14472c] relative">
        <img src={moved.moveC}/>
      </div>

      <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden bg-[#14472c] relative">
    <img src={moved.moveD}/>
      </div>

      <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden bg-[#450a0a] relative">
         <img src={moved.moveE}/>
      </div>

      <div className="col-span-2 row-span-1 rounded-2xl overflow-hidden bg-[#1c1917] relative">
       <img src={moved.moveF}/>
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
        <img src={moved.moveG}/>
      </div>

      <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden bg-[#14472c] relative">
        <img src={moved.moveH}/>
      </div>
    </div>
  );

  return (
    <section className="w-full max-w-[1440px] mx-auto mb-6 px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
      <div className="relative flex flex-col lg:flex-row gap-4 sm:gap-5 items-stretch">
        <div
          className="relative z-20 w-full lg:w-[32%] xl:w-[30%] shrink-0 min-h-[460px] sm:min-h-[520px] rounded-xl overflow-hidden flex flex-col justify-end p-6 sm:p-8 text-white select-none shadow-lg"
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
          <div className="relative z-10 mb-8 sm:mb-10">
            <div className="flex items-center gap-1 text-[#e61938] mb-3">
              <HiSparkles className="text-2xl sm:text-3xl" />
            </div>

            <h2 className="font-serif text-3xl sm:text-[38px] leading-[1.12] font-normal tracking-tight text-white mb-4">
              Ask Macy&apos;s what to wrap this holiday season
            </h2>

            <p className="text-xs sm:text-sm text-gray-100 leading-relaxed mb-6 max-w-[300px]">
              Ask Macy&apos;s is our AI-powered assistant—tell us about who
              you&apos;re shopping for &amp; we&apos;ll help you narrow down gift
              ideas.
            </p>

            <button
              type="button"
              className="p-[2px] rounded-full bg-gradient-to-r from-[#e60023] via-[#9333ea] to-[#6366f1] shadow-md active:scale-95 transition cursor-pointer"
            >
              <span className="block bg-white text-gray-900 text-xs sm:text-sm font-semibold px-6 py-2 rounded-full hover:bg-gray-50 transition">
                Try it now
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
            className="absolute bottom-4 left-4 z-10 w-8 h-8 rounded-full bg-white text-gray-900 flex items-center justify-center shadow hover:bg-gray-100 transition cursor-pointer active:scale-95"
          >
            {isPlaying ? (
              <FaPause className="text-[10px]" />
            ) : (
              <FaPlay className="text-[10px] ml-0.5" />
            )}
          </button>
        </div>

        <div className="relative flex-1 min-w-0 min-h-[460px] sm:min-h-[520px] overflow-hidden rounded-xl">
          <button
            type="button"
            onClick={() => handleManualStep('left')}
            aria-label="Previous"
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-gray-900 shadow-md border border-gray-200 transition cursor-pointer absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 active:scale-95"
          >
            <FaChevronLeft className="text-xs sm:text-sm" />
          </button>

          <div
            ref={trackRef}
            className="flex h-full w-max will-change-transform"
          >
            {renderGridBlocks('set-1')}
            {renderGridBlocks('set-2')}
          </div>

          <button
            type="button"
            onClick={() => handleManualStep('right')}
            aria-label="Next"
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-gray-900 shadow-md border border-gray-200 transition cursor-pointer absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 active:scale-95"
          >
            <FaChevronRight className="text-xs sm:text-sm" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default HolidayBanner;