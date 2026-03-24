"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const banners = [
  "https://rukminim2.flixcart.com/fk-p-flap/1600/270/image/dc961427bc582de6.jpg?q=20",
  "https://rukminim2.flixcart.com/fk-p-flap/1600/270/image/cd19bed6f2c79237.jpg?q=20",
  "https://rukminim2.flixcart.com/fk-p-flap/1600/270/image/9e9aa250dfecdbc3.jpg?q=20",
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c === 0 ? banners.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c + 1) % banners.length);

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 mt-4 overflow-hidden group">
      <div 
        className="flex transition-transform duration-500 ease-in-out" 
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((src, i) => (
          <img key={i} src={src} alt={`Banner ${i}`} className="w-full flex-shrink-0 object-cover h-[140px] md:h-[220px] lg:h-[270px]" />
        ))}
      </div>
      
      <button 
        onClick={prev} 
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-6 shadow hover:bg-white text-gray-800 transition rounded opacity-0 group-hover:opacity-100 hidden md:block"
        aria-label="Previous banner"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={next} 
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-6 shadow hover:bg-white text-gray-800 transition rounded opacity-0 group-hover:opacity-100 hidden md:block"
        aria-label="Next banner"
      >
        <ChevronRight size={24} />
      </button>
      
      {/* dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, i) => (
          <div 
            key={i} 
            className={`h-2 rounded-full transition-all ${
              i === current ? 'bg-white w-6' : 'bg-gray-400 w-2'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
