import React, { useState } from 'react';

function Threecard() {
  const [isHovered, setIsHovered] = useState(false);

  // Aapki Static Images ka Data (6-8 images ideal hain)
  const staticProducts = [
    { id: 1, title: "Plush Throw Blanket", price: "49.99", img: "/path-to-image.png" },
    { id: 2, title: "Cozy Throw", price: "49.99", img: "/path-to-image.png" },
    { id: 3, title: "Luxury Bedding", price: "49.99", img: "/path-to-image.png" },
    { id: 4, title: "Faux Fur Blanket", price: "49.99", img: "/path-to-image.png" },
    { id: 5, title: "Ultra Soft Blanket", price: "49.99", img: "/path-to-image.png" },
    { id: 6, title: "Winter Fleece", price: "49.99", img: "/path-to-image.png" },
    { id: 7, title: "Thermal Velvet", price: "49.99", img: "/path-to-image.png" },
    { id: 8, title: "Premium Blanket", price: "49.99", img: "/path-to-image.png" },
  ];

  const totalItems = staticProducts.length;
  const radius = 340; // Spacing ke liye perfect 3D Radius

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center overflow-hidden p-5">
      {/* Dynamic 3D tilt aur rotate keyframes */}
      <style>{`
        @keyframes spin3D {
          from {
            transform: rotateX(-12deg) rotateY(0deg);
          }
          to {
            transform: rotateX(-12deg) rotateY(360deg);
          }
        }
      `}</style>

      <h1 className="text-white text-2xl font-bold mb-20 tracking-wide">
        3D Product Showcase (Hover to Pause)
      </h1>

      {/* Perspective view wrapper */}
      <div
        className="relative w-48 h-64"
        style={{ perspective: "1200px" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Continuous Y-axis rotating ring */}
        <div
          className="w-full h-full relative"
          style={{
            transformStyle: "preserve-3d",
            animation: "spin3D 22s linear infinite",
            animationPlayState: isHovered ? "paused" : "running",
          }}
        >
          {staticProducts.map((T, index) => {
            const angle = (360 / totalItems) * index;

            return (
              <div
                key={T.id}
                className="absolute inset-0 bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-2xl p-3 shadow-2xl flex flex-col items-center justify-between transition-all duration-300 hover:border-cyan-400 hover:scale-105"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  backfaceVisibility: "hidden", // Bahar ki image na mirror ho
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Pop-out overlay 3D visual */}
                <img
                  src={T.img}
                  alt={T.title}
                  className="w-full h-36 object-cover bg-white rounded-xl p-2 shadow-lg transition-transform duration-300"
                  style={{
                    transform: "translateZ(25px)", // Product card se nikalta hua 3D effect
                  }}
                />

                <div
                  className="text-center w-full mt-2"
                  style={{ transform: "translateZ(15px)" }}
                >
                  <h2 className="text-white font-semibold text-sm truncate">
                    {T.title}
                  </h2>
                  <p className="text-cyan-400 font-bold text-sm mt-1">
                    ${T.price}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Threecard;