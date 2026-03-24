"use client";

import Link from 'next/link';
import { ShoppingCart, Search, User, Store } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const cartItemsCount = useCartStore((state) => state.getTotalItems());
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="bg-flipkart-blue text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex flex-col items-end">
              <span className="text-xl font-bold tracking-tight italic">Flipkart</span>
              <div className="flex items-center text-[10px] italic hover:underline opacity-90">
                Explore <span className="text-flipkart-yellow font-bold mx-[2px]">Plus</span>
                <span className="text-flipkart-yellow text-xs ml-[2px]">★</span>
              </div>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl px-4 lg:px-8">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                className="w-full bg-white text-black px-4 py-2 pl-4 pr-10 rounded-sm focus:outline-none shadow-sm h-9 placeholder:text-gray-500 text-sm"
                placeholder="Search for products, brands and more"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute right-0 top-0 h-full px-3 text-flipkart-blue">
                <Search size={18} />
              </button>
            </form>
          </div>

          {/* Right Navigation */}
          <div className="flex items-center gap-6 text-sm font-medium">
            <Link href="/login" className="bg-white text-flipkart-blue px-8 py-[4px] font-semibold border border-gray-300 shadow hover:shadow-md transition">
              Login
            </Link>
            
            <Link href="/seller" className="hidden lg:flex items-center gap-1 hover:text-gray-200">
              <Store size={18} />
              <span>Become a Seller</span>
            </Link>
            
            <Link href="#" className="hidden lg:flex items-center gap-1 hover:text-gray-200">
              <User size={18} />
              <span>More</span>
              <svg className="w-3 h-3 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
            </Link>

            <Link href="/cart" className="flex items-center gap-2 hover:text-gray-200 relative">
              <ShoppingCart size={20} />
              <span className="hidden sm:block">Cart</span>
              {mounted && cartItemsCount > 0 && (
                <span className="absolute -top-2 -left-2 bg-flipkart-yellow text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </Link>
          </div>
          
        </div>
      </div>
    </header>
  );
}
