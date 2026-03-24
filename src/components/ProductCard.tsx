import Link from "next/link";
import { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <Link href={`/product/${product.id}`} className="group bg-white p-4 block border border-transparent hover:shadow-xl transition relative h-[380px] flex flex-col justify-between">
      <div className="relative h-48 mb-4 overflow-hidden rounded-md group-hover:scale-105 transition-transform duration-300">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain"
        />
        {/* Wishlist icon placeholder */}
        <div className="absolute top-2 right-2 flex bg-white rounded-full p-2 shadow z-10 text-gray-400 hover:text-red-500 transition">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col justify-end">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-1 group-hover:text-flipkart-blue transition">
          {product.title}
        </h3>
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-green-600 text-white text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
            {product.rating} ★
          </div>
          <span className="text-gray-500 text-xs font-semibold">({product.reviews.toLocaleString()})</span>
        </div>
        
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-base font-bold text-gray-900">₹{product.price.toLocaleString('en-IN')}</span>
          <span className="text-sm text-gray-500 line-through">₹{product.mrp.toLocaleString('en-IN')}</span>
          <span className="text-sm font-bold text-green-600">{discount}% off</span>
        </div>
        <div className="text-xs text-gray-500 mt-1">Free delivery</div>
      </div>
    </Link>
  );
}
