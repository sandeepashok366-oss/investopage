import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaFacebookF, FaApple, FaGooglePlay } from "react-icons/fa";
import { CiInstagram, CiYoutube } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
import { FaPinterestSquare } from "react-icons/fa";
import { FiChevronUp } from "react-icons/fi";
import mobileView from '../assets/mobile-view.png';

const customerServiceLinks = [
  "FAQs and Help",
  "Klarna",
  "Order Lookup",
  "Para Ayuda",
  "Returns",
  "Shipping & Delivery",
];

const creditCardLinks = [
  "Apply for DemoShop Credit Card",
  "Cardholder Benefits",
  "Gift Cards",
  "Gift Card Balance",
  "DemoShop Card Services",
  "Pay Your Credit Card Bill",
];

const storesAndServicesLinks = [
  "Curbside & In Store Pickup",
  "Locations & Hours",
  "DemoShop App",
  "DemoShop Backstage",
  "DemoShop Brands",
  "DemoShop Wine Shop",
];

const companyLinks = [
  "About DemoShop",
  "Corporate Sales",
  "Corporate Site",
  "Investors",
  "DemoShop Jobs",
  "Sustainability",
];

const STREAM_CATEGORIES = [
  "mens-shirts",
  "womens-dresses",
  "womens-bags",
  "tops",
  "fragrances",
];

function Footer() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      const results = await Promise.allSettled(
        STREAM_CATEGORIES.map(async (category) => {
          const res = await fetch(
            `https://dummyjson.com/products/category/${category}?limit=2`
          );
          if (!res.ok) throw new Error("Unable to load products");
          const data = await res.json();
          return data.products;
        })
      );

      setProducts(
        results.flatMap((r) => (r.status === "fulfilled" ? r.value : []))
      );
      setLoading(false);
    };

    loadProducts();
  }, []);

  const openProduct = (id) => {
    navigate(`/product/${id}`, { state: { source: "dummy" } });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full">
      <style>{`
        @keyframes footerFloatSlow {
          0%, 100% { transform: translateY(0px) rotate(-6deg); }
          50% { transform: translateY(-8px) rotate(-2deg); }
        }
        @keyframes footerFloatSlowAlt {
          0%, 100% { transform: translateY(0px) rotate(3deg); }
          50% { transform: translateY(8px) rotate(7deg); }
        }
        @keyframes footerPhoneBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes apparelStream {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-float-slow {
          animation: footerFloatSlow 3.6s ease-in-out infinite;
        }
        .animate-float-slow-alt {
          animation: footerFloatSlowAlt 4.2s ease-in-out infinite;
        }
        .animate-phone-bob {
          animation: footerPhoneBob 4s ease-in-out infinite;
        }
        .animate-apparel-stream {
          display: flex;
          width: max-content;
          animation: apparelStream 30s linear infinite;
        }
        .animate-apparel-stream:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Top Red Promo Section (Same as First Screenshot, Zig-Zag Removed) */}
      <section className="w-full bg-gradient-to-r from-[#8b1e24] via-[#a32229] to-[#6e151a] text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-center justify-center gap-3 sm:gap-4 shrink-0">
            <div className="hidden sm:flex flex-col gap-2">
              <div className="w-14 h-14 rounded-xl bg-white/95 text-[#111111] shadow-md flex flex-col items-center justify-center text-[10px] font-bold animate-float-slow">
                <span>Deals</span>
                <span className="text-[9px] text-[#a32229]">Daily</span>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/95 text-[#111111] shadow-md flex flex-col items-center justify-center text-[10px] font-bold animate-float-slow-alt">
                <span>Style</span>
                <span className="text-[9px] text-[#a32229]">Hub</span>
              </div>
            </div>

            <div className="w-[150px] sm:w-[170px] rounded-[24px] bg-[#141414] border-[3px] border-white/30 p-1.5 shadow-2xl flex flex-col gap-1.5 animate-phone-bob">
              <div className="w-10 h-1 bg-white/25 rounded-full mx-auto mt-0.5" />
              <div className="rounded-2xl overflow-hidden bg-white">
                <img
                  src={mobileView}
                  alt="DemoShop mobile view"
                  className="block w-full h-auto"
                />
              </div>
              <div className="w-7 h-1 bg-white/30 rounded-full mx-auto" />
            </div>
          </div>

          <div className="text-center lg:text-left max-w-xl w-full min-w-0">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Shop Smarter With DemoShop
            </h2>
            <p className="text-sm sm:text-[15px] text-white/90 mt-2 leading-relaxed">
              Get member-only drops, quick order updates, and faster checkout right on your phone.
            </p>

            <div className="mt-5 w-full overflow-hidden rounded-xl bg-black/20 border border-white/15 py-5">
              {products.length > 0 ? (
                <div className="animate-apparel-stream">
                  {[...products, ...products].map((item, idx) => (
                    <button
                      type="button"
                      key={`${item.id}-${idx}`}
                      onClick={() => openProduct(item.id)}
                      className={`flex items-center gap-2.5 bg-[#f6f7ee] text-[#111111] pl-2 pr-3.5 py-2 mr-3 rounded-lg shadow-sm shrink-0 cursor-pointer ${
                        idx % 2 === 0 ? "-translate-y-2" : "translate-y-2"
                      }`}
                    >
                      <div className="w-12 h-12 rounded-md bg-white flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="text-left leading-tight">
                        <span className="block text-[11px] font-bold text-[#111111] whitespace-nowrap max-w-[140px] truncate">
                          {item.title}
                        </span>
                        <span className="block text-[10px] font-medium text-[#a32229]">
                          ${item.price}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-center text-xs text-white/80 py-4">
                  {loading ? "Loading products..." : "Unable to load products"}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <div className="flex flex-col gap-2.5 w-44">
              <a
                href="#app-store"
                className="flex items-center gap-2.5 bg-black/90 hover:bg-black text-white border border-white/25 rounded-lg px-3.5 py-2 transition"
              >
                <FaApple className="text-2xl shrink-0" />
                <div className="text-left leading-tight">
                  <span className="block text-[9px] text-white/75">Download on the</span>
                  <span className="block text-xs font-semibold">App Store</span>
                </div>
              </a>

              <a
                href="#google-play"
                className="flex items-center gap-2.5 bg-black/90 hover:bg-black text-white border border-white/25 rounded-lg px-3.5 py-2 transition"
              >
                <FaGooglePlay className="text-xl shrink-0" />
                <div className="text-left leading-tight">
                  <span className="block text-[9px] text-white/75">GET IT ON</span>
                  <span className="block text-xs font-semibold">Google Play</span>
                </div>
              </a>
            </div>

            <div className="bg-white p-2 rounded-lg shadow-md flex flex-col items-center">
              <div className="w-20 h-20 grid grid-cols-5 gap-0.5 bg-white p-1 border border-gray-200">
                <span className="bg-[#111111] col-span-2 row-span-2 rounded-xs" />
                <span className="bg-transparent" />
                <span className="bg-[#111111] col-span-2 row-span-2 rounded-xs" />
                <span className="bg-[#111111]" />
                <span className="bg-[#111111]" />
                <span className="bg-[#111111]" />
                <span className="bg-[#111111]" />
                <span className="bg-transparent" />
                <span className="bg-[#111111] col-span-2 row-span-2 rounded-xs" />
                <span className="bg-[#111111]" />
                <span className="bg-[#111111]" />
              </div>
              <span className="text-[10px] font-semibold text-[#111111] mt-1">
                Scan to Install
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Footer Styled Like Second Screenshot */}
      <footer className="relative w-full bg-[#111111] text-white font-sans pt-10 pb-14 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-10 gap-x-6 lg:gap-x-8">
            <div className="lg:col-span-2">
              <h3 className="text-[14px] font-semibold text-white tracking-wide mb-4">
                Customer Service
              </h3>
              <ul className="space-y-2.5 text-[13px] font-normal text-[#d4d4d4]">
                {customerServiceLinks.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      className="hover:text-white transition"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-[14px] font-semibold text-white tracking-wide mb-4">
                DemoShop Credit Card
              </h3>
              <ul className="space-y-2.5 text-[13px] font-normal text-[#d4d4d4]">
                {creditCardLinks.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      className="hover:text-white transition"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-[14px] font-semibold text-white tracking-wide mb-4">
                Stores &amp; Services
              </h3>
              <ul className="space-y-2.5 text-[13px] font-normal text-[#d4d4d4]">
                {storesAndServicesLinks.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      className="hover:text-white transition"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-[14px] font-semibold text-white tracking-wide mb-4">
                DemoShop Inc.
              </h3>
              <ul className="space-y-2.5 text-[13px] font-normal text-[#d4d4d4]">
                {companyLinks.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      className="hover:text-white transition"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-2 lg:col-span-4 lg:pl-6">
              <h3 className="text-[14px] font-semibold text-white tracking-wide mb-1.5">
                Be the first to know with our emails
              </h3>
              <p className="text-[12.5px] text-[#c7c7c7] mb-4">
                If texts are more your style, we can send those too
              </p>

              <button
                type="button"
                className="w-full max-w-[420px] py-2.5 px-5 bg-transparent border border-[#525252] hover:border-white rounded-[4px] text-white text-[13.5px] font-medium hover:bg-white hover:text-black active:scale-[0.99] transition cursor-pointer"
              >
                Sign Me Up
              </button>

              <hr className="border-[#2a2a2a] my-5 max-w-[420px]" />

              <div className="max-w-[420px]">
                <p className="text-[13px] leading-[1.5] font-normal text-[#e5e5e5] mb-3.5">
                  Get 30% off demoshop.com purchases today when you open a DemoShop card. Discount in store varies. Save up to $100.
                </p>

                <div className="flex items-start gap-3.5">
                  <div className="w-[54px] h-[34px] rounded-[3px] bg-gradient-to-br from-[#d91c24] via-[#b81219] to-[#7a080d] border border-white/25 shrink-0 p-1.5 flex flex-col justify-between shadow-sm">
                    <span className="text-[6px] font-black tracking-wider uppercase text-white leading-none">
                      DEMOSHOP
                    </span>
                    <span className="text-[5px] text-white/80 leading-none">
                      CREDIT CARD
                    </span>
                  </div>

                  <div className="text-[11.5px] leading-[1.45] text-[#bdbdbd]">
                    <p>Check if you prequalify, no risk to your credit score. Subject to credit approval.</p>
                    <div className="flex items-center gap-4 mt-1.5 underline underline-offset-4 text-white">
                      <a href="#exclusions" className="hover:opacity-75 transition">
                        Exclusions &amp; Details
                      </a>
                      <a href="#check-now" className="hover:opacity-75 transition">
                        Check Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <hr className="border-[#2a2a2a] my-5 max-w-[420px]" />

              <div>
                <h4 className="text-[14px] font-semibold text-white tracking-wide mb-3.5">
                  Connect With Us
                </h4>
                <div className="flex items-center gap-5 text-[#e5e5e5]">
                  <a
                    href="#facebook"
                    aria-label="Facebook"
                    className="text-[19px] hover:text-white transition"
                  >
                    <FaFacebookF />
                  </a>
                  <a
                    href="#instagram"
                    aria-label="Instagram"
                    className="text-[22px] hover:text-white transition"
                  >
                    <CiInstagram />
                  </a>
                  <a
                    href="#x"
                    aria-label="X (Twitter)"
                    className="text-[19px] hover:text-white transition"
                  >
                    <FaXTwitter />
                  </a>
                  <a
                    href="#pinterest"
                    aria-label="Pinterest"
                    className="text-[20px] hover:text-white transition"
                  >
                    <FaPinterestSquare />
                  </a>
                  <a
                    href="#youtube"
                    aria-label="YouTube"
                    className="text-[24px] hover:text-white transition"
                  >
                    <CiYoutube />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-[#262626] mt-10 pt-0" />
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed sm:absolute bottom-5 right-5 sm:bottom-6 sm:right-8 w-10 h-10 rounded-full bg-white text-[#111111] flex items-center justify-center shadow-lg hover:bg-gray-200 active:scale-95 transition cursor-pointer z-40"
        >
          <FiChevronUp className="text-xl stroke-[2.5]" />
        </button>
      </footer>
    </div>
  );
}

export default Footer;