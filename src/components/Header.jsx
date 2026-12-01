import React, { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay, FiChevronDown } from "react-icons/fi";

const categories = [
  "Women",
  "Men",
  "Kids & Toys",
  "Beauty",
  "Shoes",
  "Home",
  "Jewelry",
 
];

function Header() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const totalSlides = 4;

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    }, 6500);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div className="w-full">
      
   
     

      
      <section className="w-full bg-white pb-6">
        <div className="relative w-full min-h-[450px] sm:min-h-[500px] md:min-h-[550px] bg-[#212121] text-white overflow-hidden flex items-center justify-center">
          
          
          {activeSlide === 0 && (
            <>
              <div
                className="absolute inset-0 opacity-50 pointer-events-none"
                style={{
                  backgroundImage: `
                    linear-gradient(115deg, #0d0d0d 25%, transparent 25%),
                    linear-gradient(245deg, #3a3a3a 25%, transparent 25%),
                    linear-gradient(295deg, #171717 25%, transparent 25%),
                    linear-gradient(65deg, #454545 25%, #222222 25%)
                  `,
                  backgroundSize: '180px 280px',
                }}
              />

            
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                <div className="w-full h-16 md:h-24 bg-gradient-to-b from-[#2b2b2b] via-[#121212] to-[#080808] shadow-2xl border-y border-white/10" />
                <div className="absolute -translate-x-20 md:-translate-x-32 -translate-y-8 md:-translate-y-12 w-36 h-24 md:w-56 md:h-36 bg-gradient-to-tr from-[#0a0a0a] via-[#262626] to-[#111111] rounded-tl-[70px] rounded-br-[70px] -rotate-12 shadow-2xl border border-white/10 opacity-90" />
                <div className="absolute translate-x-20 md:translate-x-32 -translate-y-8 md:-translate-y-12 w-36 h-24 md:w-56 md:h-36 bg-gradient-to-tl from-[#0a0a0a] via-[#262626] to-[#111111] rounded-tr-[70px] rounded-bl-[70px] rotate-12 shadow-2xl border border-white/10 opacity-90" />
                <div className="absolute -translate-x-16 md:-translate-x-28 translate-y-24 md:translate-y-36 w-14 md:w-20 h-44 md:h-64 bg-gradient-to-r from-[#0e0e0e] via-[#242424] to-[#0a0a0a] rotate-[28deg] shadow-2xl opacity-90" />
                <div className="absolute translate-x-16 md:translate-x-28 translate-y-24 md:translate-y-36 w-14 md:w-20 h-44 md:h-64 bg-gradient-to-l from-[#0e0e0e] via-[#242424] to-[#0a0a0a] -rotate-[28deg] shadow-2xl opacity-90" />
              </div>

              
              <img
                src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=350&q=80"
                alt="Heels"
                style={{ '--rot': '12deg', animationDelay: '0s' }}
                className={`hidden md:block absolute top-0 left-[12%] w-40 lg:w-52 object-cover rounded-b-xl shadow-2xl opacity-90 pointer-events-none animate-float-slow ${isPaused ? 'animate-paused' : ''}`}
              />
              <img
                src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&q=80"
                alt="Sweater"
                style={{ '--rot': '-12deg', animationDelay: '1.1s' }}
                className={`hidden sm:block absolute bottom-6 -left-10 lg:left-0 w-44 md:w-56 lg:w-64 object-cover rounded-r-2xl shadow-2xl opacity-90 pointer-events-none animate-float-slow ${isPaused ? 'animate-paused' : ''}`}
              />
              <img
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=300&q=80"
                alt="Perfume"
                style={{ '--rot': '-12deg', animationDelay: '2.2s' }}
                className={`hidden lg:block absolute -bottom-4 left-[20%] w-36 xl:w-44 object-cover rounded-t-xl shadow-2xl opacity-95 pointer-events-none animate-float-slow ${isPaused ? 'animate-paused' : ''}`}
              />
              <img
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=400&q=80"
                alt="Handbag"
                style={{ '--rot': '-6deg', animationDelay: '0.7s' }}
                className={`hidden sm:block absolute -top-4 right-[8%] lg:right-[14%] w-44 md:w-56 lg:w-64 object-cover rounded-b-2xl shadow-2xl opacity-95 pointer-events-none animate-float-slow ${isPaused ? 'animate-paused' : ''}`}
              />
              <img
                src="https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=400&q=80"
                alt="Blender"
                style={{ '--rot': '-12deg', animationDelay: '1.8s' }}
                className={`hidden md:block absolute -bottom-6 right-0 lg:right-[3%] w-44 lg:w-56 object-cover rounded-tl-2xl shadow-2xl opacity-95 pointer-events-none animate-float-slow ${isPaused ? 'animate-paused' : ''}`}
              />

              
              <div className="relative z-20 text-center px-6 max-w-2xl mx-auto flex flex-col items-center">
                <p className="font-serif text-xl sm:text-2xl md:text-[26px] tracking-tight mb-2 drop-shadow">
                 Dev Diwali
                  <span className="text-[#E01A2B] text-xs md:text-sm align-top ml-0.5 inline-block">
                    ★
                  </span>
                </p>

                <h1 className="text-4xl sm:text-5xl md:text-[62px] font-bold leading-[1.08] tracking-tight mb-4 drop-shadow-md">
                  Our <span className="text-[#F5D076]">best</span> deals <br />
                  of the year <br />
                  are here
                </h1>

                <p className="text-sm sm:text-base md:text-lg font-medium text-gray-100 mb-6 drop-shadow">
                  Shop them now before they&apos;re gone
                </p>

                <button className="bg-white text-black font-semibold text-xs sm:text-sm px-7 py-2.5 rounded-[4px] shadow-md hover:bg-gray-200 active:scale-95 transition cursor-pointer">
                  Shop now
                </button>
              </div>
            </>
          )}

          
          {activeSlide === 1 && (
            <>
              <div
                className={`absolute inset-0 bg-cover bg-center animate-subtle-drift ${isPaused ? 'animate-paused' : ''}`}
                style={{
                  backgroundImage:
                    'url(https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=1600&q=80)',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent pointer-events-none" />

              <div className="relative z-20 w-full max-w-[1360px] mx-auto px-12 sm:px-16 md:px-20 flex items-center">
                <div className="max-w-xl text-white">
                  <h2 className="text-3xl sm:text-4xl md:text-[46px] font-medium leading-[1.15] tracking-tight mb-4">
                    <span className="block">Puffers, parkas &amp; more</span>
                    <span className="block">for all to beat the cold</span>
                    <span className="block">up to 70% OFF</span>
                  </h2>

                  <p className="text-xs sm:text-sm md:text-base font-normal opacity-95 mb-6">
                    30-70% off women&apos;s, men&apos;s &amp; kids&apos; styles.
                  </p>

                  <button className="inline-flex items-center justify-between gap-4 bg-white text-black font-medium text-xs sm:text-sm px-5 py-2.5 min-w-[165px] rounded-[4px] shadow hover:bg-gray-100 active:scale-95 transition cursor-pointer">
                    <span>Shop by category</span>
                    <FiChevronDown className="text-base" />
                  </button>
                </div>
              </div>
            </>
          )}

          
          {activeSlide === 2 && (
            <div className="relative w-full h-full min-h-[450px] sm:min-h-[500px] md:min-h-[550px] bg-[#461124] flex items-center">
              <div
                className={`absolute inset-0 bg-cover bg-center opacity-25 animate-subtle-drift ${isPaused ? 'animate-paused' : ''}`}
                style={{
                  backgroundImage:
                    'url(https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1400&q=80)',
                }}
              />

              <div className="relative z-20 w-full max-w-[1360px] mx-auto px-12 sm:px-14 md:px-16 py-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 text-white">
                
                <div className="lg:col-span-4 bg-white text-black rounded-[4px] p-4 shadow-2xl max-w-[340px] w-full mx-auto">
                  <div className="inline-block bg-[#F7DF9C] text-[#111] text-[10px] font-extrabold tracking-wider px-2.5 py-1 rounded-[2px] mb-3">
                    TODAY ONLY
                  </div>
                  <div className="h-44 sm:h-48 w-full flex items-center justify-center overflow-hidden mb-3">
                    <img
                      src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80"
                      alt="Rabanne sprays"
                      style={{ '--rot': '0deg' }}
                      className={`h-full w-full object-contain animate-float-slow ${isPaused ? 'animate-paused' : ''}`}
                    />
                  </div>
                  <p className="text-sm sm:text-base font-medium leading-snug text-gray-900">
                    50% OFF Rabanne women’s &amp; men’s sprays
                  </p>
                </div>

            
                <div className="lg:col-span-4 text-center flex flex-col items-center justify-center px-2">
                  <div className="text-6xl sm:text-7xl font-black tracking-tighter text-white/30 leading-none -mb-3 select-none">
                    100
                  </div>
                  <h2 className="font-serif text-4xl sm:text-5xl md:text-[52px] font-bold tracking-wide leading-none drop-shadow">
                    PARADE
                  </h2>
                  <div className="text-xs sm:text-sm font-semibold tracking-[0.28em] text-[#F5D076] mt-1 mb-4">
                    OF &nbsp; DEALS
                  </div>

                  <p className="text-xs sm:text-sm text-gray-100 max-w-xs leading-relaxed mb-5">
                    Shop can&apos;t-miss daily deals at our lowest prices of the holiday season, through 11/26.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button className="bg-white text-black font-semibold text-xs px-5 py-2.5 rounded-[4px] shadow hover:bg-gray-200 transition cursor-pointer">
                      Shop now
                    </button>
                    <button className="bg-white text-black font-semibold text-xs px-5 py-2.5 rounded-[4px] shadow hover:bg-gray-200 transition cursor-pointer">
                      See upcoming deals
                    </button>
                  </div>
                </div>

                
                <div className="lg:col-span-4 bg-white text-black rounded-[4px] p-4 shadow-2xl max-w-[340px] w-full mx-auto">
                  <div className="inline-block bg-[#F7DF9C] text-[#111] text-[10px] font-extrabold tracking-wider px-2.5 py-1 rounded-[2px] mb-3">
                    TODAY ONLY
                  </div>
                  <div className="h-44 sm:h-48 w-full flex items-center justify-center overflow-hidden mb-3">
                    <img
                      src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
                      alt="Michael Kors bag"
                      style={{ '--rot': '0deg', animationDelay: '1.2s' }}
                      className={`h-full w-full object-contain animate-float-slow ${isPaused ? 'animate-paused' : ''}`}
                    />
                  </div>
                  <p className="text-sm sm:text-base font-medium leading-snug text-gray-900">
                    $150 Michael Kors Nolita large hobo bag
                  </p>
                  <p className="text-[11px] text-gray-600 mt-1">
                    Reg. $399.50. Online only.
                  </p>
                </div>
              </div>

              <span className="hidden sm:block absolute bottom-2 right-4 z-20 text-[11px] text-white/80">
                Season is 11/1-12/24.
              </span>
            </div>
          )}

          
          {activeSlide === 3 && (
            <>
              <div
                className={`absolute inset-0 bg-cover bg-center animate-subtle-drift ${isPaused ? 'animate-paused' : ''}`}
                style={{
                  backgroundImage:
                    'url(https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1600&q=80)',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent pointer-events-none" />

              <div className="relative z-20 w-full max-w-[1360px] mx-auto px-12 sm:px-16 md:px-20 flex items-center">
                <div className="max-w-xl text-[#141414]">
                  <h2 className="text-3xl sm:text-4xl md:text-[46px] font-medium leading-[1.15] tracking-tight mb-4">
                    <span className="block">Deck the halls: holiday</span>
                    <span className="block">decorating begins now</span>
                    <span className="block">with up to 70% OFF</span>
                  </h2>

                  <p className="text-xs sm:text-sm md:text-base font-normal opacity-95 mb-6">
                    25-70% off select styles
                  </p>

                  <button className="bg-white text-black font-medium text-xs sm:text-sm px-6 py-2.5 rounded-[4px] shadow hover:bg-gray-100 active:scale-95 transition cursor-pointer">
                    Shop now
                  </button>
                </div>
              </div>
            </>
          )}

          
          <button
            onClick={handlePrev}
            aria-label="Previous Slide"
            className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:bg-gray-100 transition cursor-pointer"
          >
            <FiChevronLeft className="text-xl" />
          </button>

          {/* Right Carousel Arrow */}
          <button
            onClick={handleNext}
            aria-label="Next Slide"
            className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:bg-gray-100 transition cursor-pointer"
          >
            <FiChevronRight className="text-xl" />
          </button>

          
          <button
            onClick={() => setIsPaused(!isPaused)}
            aria-label={isPaused ? "Play Slideshow" : "Pause Slideshow"}
            className="absolute bottom-3 left-3 md:left-5 z-30 w-7 h-7 rounded-full bg-white text-black flex items-center justify-center shadow hover:bg-gray-200 transition cursor-pointer"
          >
            {isPaused ? <FiPlay className="text-xs ml-0.5" /> : <FiPause className="text-xs" />}
          </button>
        </div>

    
        <div className="flex items-center justify-center space-x-3 mt-3">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="text-black hover:opacity-70 text-xs cursor-pointer"
            aria-label="Toggle Playback"
          >
            {isPaused ? <FiPlay /> : <FiPause />}
          </button>

          <div className="flex items-center space-x-2">
            {[...Array(totalSlides)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`w-2 h-2 rounded-full transition ${
                  activeSlide === idx ? "bg-black scale-110" : "bg-black/40 hover:bg-black/70"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
 <section className="relative w-full bg-[#242424] text-white overflow-hidden py-8 md:py-10 px-4 border-b border-white/15">
        <div
          className="absolute inset-0 opacity-45 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(115deg, #111111 25%, transparent 25%),
              linear-gradient(245deg, #3d3d3d 25%, transparent 25%),
              linear-gradient(295deg, #1a1a1a 25%, transparent 25%),
              linear-gradient(65deg, #4a4a4a 25%, #262626 25%)
            `,
            backgroundSize: '140px 220px',
          }}
        />

        <div className="relative z-10 max-w-[1380px] mx-auto flex flex-col items-center">
          {/* Headline Row */}
          <div className="flex flex-col lg:flex-row items-center justify-center text-center lg:text-left gap-3 lg:gap-8 mb-7 md:mb-8">
            <h2 className="relative font-serif text-4xl sm:text-5xl md:text-[54px] font-normal tracking-tight leading-none">
              Dev Diwali
              <span className="text-[#E01A2B] text-xl md:text-2xl align-top ml-0.5 inline-block -mt-1">
                ★
              </span>
            </h2>

            <p className="text-3xl sm:text-4xl md:text-[46px] font-semibold tracking-tight leading-none">
              Up to 70% OFF
            </p>

            <div className="text-xs sm:text-sm font-medium leading-snug text-gray-100 lg:max-w-[130px]">
              <p>25-70% off</p>
              <p>select styles.</p>
              <p>Ends 11/28.</p>
            </div>
          </div>

          
          <div className="w-full flex flex-wrap justify-center gap-2.5 md:gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                className="bg-white text-black font-semibold text-xs sm:text-[13px] px-4 py-2.5 min-w-[105px] sm:min-w-[122px] rounded-[4px] shadow-sm hover:bg-gray-200 active:scale-95 transition text-center cursor-pointer"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Header;