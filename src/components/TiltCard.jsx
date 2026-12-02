import React, { useRef } from "react";

const MAX_TILT = 18;

function TiltCard({ children, onClick, className = "" }) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  const handleMove = (e) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    cardRef.current.style.transform = `rotateX(${(0.5 - y) * MAX_TILT}deg) rotateY(${(x - 0.5) * MAX_TILT}deg) scale(1.03)`;
    glareRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.55), transparent 55%)`;
    glareRef.current.style.opacity = "1";
  };

  const handleLeave = () => {
    cardRef.current.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    glareRef.current.style.opacity = "0";
  };

  return (
    <div
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="group h-full cursor-pointer [perspective:900px]"
    >
      <div
        ref={cardRef}
        className={`relative h-full transition-[transform,box-shadow] duration-200 ease-out [transform-style:preserve-3d] group-hover:shadow-2xl ${className}`}
      >
        {children}
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-200 [transform:translateZ(1px)]"
        />
      </div>
    </div>
  );
}

export default TiltCard;