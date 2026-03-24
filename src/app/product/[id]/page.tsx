"use client";

import { useCartStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/data";
import { useState } from "react";
import { ShoppingCart, Zap, Star } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProductDetail({ params }: { params: { id: string } }) {
  const product = PRODUCTS.find((p) => p.id === params.id);
  const { addToCart } = useCartStore();
  const router = useRouter();
  
  const [selectedSize, setSelectedSize] = useState(product?.sizes ? product.sizes[0] : "");
  const [activeImage, setActiveImage] = useState(product?.image);

  if (!product) return <div className="p-8 text-center text-xl font-bold">Product not found.</div>;

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const images = product.images || [product.image];

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    // Add nice animation or toast here in a real app
    router.push('/cart');
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize);
    router.push('/checkout');
  };

  return (
    <div className="bg-white min-h-screen pt-4 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Images */}
        <div className="lg:col-span-5 flex flex-col-reverse md:flex-row gap-4 sticky top-20 h-max">
          <div className="flex flex-row md:flex-col gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            {images.map((img, idx) => (
              <div 
                key={idx} 
                onMouseEnter={() => setActiveImage(img)}
                className={`w-16 h-16 border rounded-sm p-1 cursor-pointer hover:border-flipkart-blue ${activeImage === img ? 'border-flipkart-blue border-2' : ''}`}
              >
                <img src={img} alt="" className="w-full h-full object-contain" />
              </div>
            ))}
          </div>
          <div className="border rounded px-4 py-8 flex-1 flex flex-col items-center relative group">
            <div className="absolute top-4 right-4 text-gray-400 bg-gray-100 rounded-full p-2 hover:text-red-500 cursor-pointer shadow-sm z-10">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>
            <img src={activeImage} alt={product.title} className="w-full h-[400px] object-contain group-hover:scale-110 transition-transform duration-300" />
            
            <div className="flex gap-4 w-full mt-8">
              <button onClick={handleAddToCart} className="flex-1 bg-[#ff9f00] text-white py-4 rounded-sm font-bold flex items-center justify-center gap-2 text-lg shadow hover:bg-[#ff9f00]/90 transition">
                <ShoppingCart size={20} /> ADD TO CART
              </button>
              <button onClick={handleBuyNow} className="flex-1 bg-[#fb641b] text-white py-4 rounded-sm font-bold flex items-center justify-center gap-2 text-lg shadow hover:bg-[#fb641b]/90 transition">
                <Zap size={20} /> BUY NOW
              </button>
            </div>
          </div>
        </div>

        {/* Right: Details */}
        <div className="lg:col-span-7 pt-4 md:pt-0">
          <p className="text-gray-500 text-sm mb-2">Home &gt; {product.category} &gt; {product.brand}</p>
          <h1 className="text-xl md:text-2xl text-gray-800 font-normal mb-2">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-3 text-sm mb-4">
            <div className="bg-green-600 text-white font-bold px-2 py-0.5 rounded text-xs flex items-center gap-1">
              {product.rating} <Star size={12} fill="currentColor" />
            </div>
            <span className="text-gray-500 font-medium">{product.reviews.toLocaleString()} Ratings & Reviews</span>
            <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_62673a.png" className="h-6 ml-4" alt="f-assured" />
          </div>

          <div className="flex items-end gap-3 mb-4">
            <span className="text-3xl font-bold text-gray-900">₹{product.price.toLocaleString('en-IN')}</span>
            <span className="text-gray-500 line-through text-base mb-1">₹{product.mrp.toLocaleString('en-IN')}</span>
            <span className="text-green-600 font-bold text-base mb-1">{discount}% off</span>
          </div>

          {/* Sizes */}
          {product.sizes && (
            <div className="mb-6 mb-8 mt-6">
              <div className="flex items-center gap-4 text-sm mb-3">
                <span className="text-gray-500 font-medium">Size</span>
                <span className="font-medium text-flipkart-blue cursor-pointer">Size Chart</span>
              </div>
              <div className="flex gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`border px-4 py-2 text-sm font-medium transition ${
                      selectedSize === size
                        ? 'border-flipkart-blue text-flipkart-blue'
                        : 'border-gray-300 text-gray-800 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Highlights & Description */}
          <div className="border border-gray-200 mt-6 rounded">
            <div className="p-4 bg-gray-50 border-b border-gray-200">
              <h3 className="font-semibold text-gray-800">Product Description</h3>
            </div>
            <div className="p-6 text-sm text-gray-800 leading-relaxed shadow-inner">
              {product.description}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
