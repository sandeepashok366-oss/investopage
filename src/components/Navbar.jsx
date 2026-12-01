import React, { useState } from 'react';
import { CiSearch } from "react-icons/ci";
import { IoBagOutline, IoClose } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdOutlinePhoneIphone, MdOutlineLocationOn, MdCardGiftcard, MdHelpOutline } from "react-icons/md";

const topNavLinks = [
  "Categories",
  "Brands",
  "Luxe",
  "DemoShop Fashion",
  "Beauty Advice"
];

const bottomCategories = [
  "Makeup",
  "Skin",
  "Hair",
  "Appliances",
  "Bath & Body",
  "Natural",
  "Mom & Baby",
  "Health & Wellness",
  "Men",
  "Fragrance",
  "Fashion Selects"
];

function Navbar() {
  const [text, setText] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white text-[#222222] font-sans  z-50 shadow-xs">
      
      
      <div
        className="w-full text-[#222222] border-b border-pink-200/60"
        style={{
          background: 'linear-gradient(90deg, #F79AC0 0%, #F9B8C8 35%, #F7C79C 72%, #E88AA8 100%)',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 h-9 flex items-center justify-end text-[11px] sm:text-xs font-medium">
          <div className="flex items-center divide-x divide-black/25 overflow-x-auto no-scrollbar whitespace-nowrap">
            <a href="#get-app" className="flex items-center gap-1.5 pr-3 hover:opacity-75 transition">
              <MdOutlinePhoneIphone className="text-sm shrink-0" />
              <span>Get App</span>
            </a>
            <a href="#stores" className="flex items-center gap-1.5 px-3 hover:opacity-75 transition">
              <MdOutlineLocationOn className="text-sm shrink-0" />
              <span>Store &amp; Events</span>
            </a>
            <a href="#gift-card" className="flex items-center gap-1.5 px-3 hover:opacity-75 transition">
              <MdCardGiftcard className="text-sm shrink-0" />
              <span>Gift Card</span>
            </a>
            <a href="#help" className="flex items-center gap-1.5 pl-3 hover:opacity-75 transition">
              <MdHelpOutline className="text-sm shrink-0" />
              <span>Help</span>
            </a>
          </div>
        </div>
      </div>

    
      <div className="w-full bg-white border-b border-gray-200">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 h-16 md:h-[68px] flex items-center justify-between gap-3 lg:gap-6">
          
          
          <div className="flex items-center gap-3 lg:gap-7 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-2xl p-1 text-[#222222] hover:text-[#E80071] transition"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <IoClose /> : <GiHamburgerMenu />}
            </button>

            <a
              href="/"
              className="text-2xl sm:text-[26px] font-black tracking-tighter text-[#E80071] uppercase shrink-0"
            >
              DEMOSHOP
            </a>

            <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13.5px] font-semibold text-[#1F1F1F] whitespace-nowrap">
              {topNavLinks.map((item, idx) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`relative py-5 hover:text-[#E80071] transition ${
                    idx === 0 ? '' : ''
                  }`}
                >
                  {item}
                 
                </a>
              ))}
            </nav>
          </div>

          
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            
            
            <div className="hidden md:flex items-center bg-[#F4F4F4] border border-gray-200/80 rounded-[4px] px-3 py-2 w-56 lg:w-64 xl:w-72 focus-within:border-[#E80071] focus-within:bg-white transition">
              <CiSearch className="text-xl text-gray-500 mr-2 shrink-0" />
              <input
                type="text"
                placeholder="Search on DemoShop"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="bg-transparent outline-none text-[13px] w-full placeholder-gray-500 text-black"
              />
            </div>

            
            <button className="bg-[#E80071] hover:bg-[#cc0063] active:scale-[0.98] text-white font-semibold text-xs sm:text-[13px] px-3.5 sm:px-4 py-2 rounded-[4px] transition cursor-pointer whitespace-nowrap">
              Sign in
            </button>

    
            <button
              aria-label="Shopping Bag"
              className="relative p-1.5 text-[#222222] hover:text-[#E80071] transition cursor-pointer"
            >
              <IoBagOutline className="text-[22px] sm:text-2xl stroke-[1.75]" />
            </button>
          </div>
        </div>

        
        <div className="md:hidden px-4 pb-3">
          <div className="flex items-center bg-[#F4F4F4] border border-gray-200 rounded-[4px] px-3 py-2 w-full">
            <CiSearch className="text-xl text-gray-500 mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Search on DemoShop"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="bg-transparent outline-none text-xs w-full placeholder-gray-500 text-black"
            />
          </div>
        </div>
      </div>

      
      <div className="w-full bg-white border-b border-gray-200">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 h-11 flex items-center justify-between gap-4">
          <ul className="flex items-center gap-5 xl:gap-7 overflow-x-auto no-scrollbar text-[13px] font-normal text-[#555555] whitespace-nowrap py-1">
            {bottomCategories.map((cat) => (
              <li key={cat}>
                <a
                  href={`#${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  className="hover:text-[#E80071] transition"
                >
                  {cat}
                </a>
              </li>
            ))}
          </ul>

        
          <a
            href="#offers"
            className="hidden sm:inline-flex items-center justify-center px-4 py-1 text-[11px] font-extrabold tracking-wider text-white uppercase shrink-0 hover:opacity-90 transition"
            style={{
              background: 'linear-gradient(120deg, #F02E8A 0%, #C8156B 100%)',
              borderRadius: '14px 4px 14px 4px',
              clipPath: 'polygon(4% 12%, 97% 0%, 100% 82%, 2% 98%)',
            }}
          >
            OFFERS
          </a>
        </div>
      </div>

      
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-5 py-4 space-y-4 shadow-md">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
              Explore
            </p>
            <ul className="grid grid-cols-2 gap-2.5 text-sm font-semibold text-[#222222]">
              {topNavLinks.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 hover:text-[#E80071]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
            <a
              href="#offers"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-block bg-[#E80071] text-white text-xs font-bold uppercase px-3.5 py-1.5 rounded-[4px]"
            >
              View Offers
            </a>
            <span className="text-xs text-gray-500">India</span>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;