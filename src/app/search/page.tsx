"use client";

import { useSearchParams } from "next/navigation";
import { PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { Suspense } from "react";

function SearchPageContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.toLowerCase() || "";
  const categoryParams = searchParams.get("category");
  
  let filteredProducts = PRODUCTS;

  if (query) {
    filteredProducts = filteredProducts.filter(
      (p) => p.title.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
    );
  } else if (categoryParams) {
    filteredProducts = filteredProducts.filter(
      (p) => p.category.toLowerCase() === categoryParams.toLowerCase()
    );
  }

  // Very basic filtering state
  return (
    <div className="bg-[#f1f3f6] min-h-screen py-4 px-2 sm:px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4">
        
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 bg-white shadow min-h-max p-4 sticky top-20 text-sm h-max">
          <div className="border-b pb-4 mb-4">
            <h2 className="font-medium text-lg text-gray-800">Filters</h2>
          </div>
          
          <div className="border-b pb-4 mb-4">
            <h3 className="font-semibold text-gray-800 mb-4 uppercase text-xs">Categories</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer hover:text-flipkart-blue">
                <input type="checkbox" className="accent-flipkart-blue" />
                Mobiles
              </label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-flipkart-blue">
                <input type="checkbox" className="accent-flipkart-blue" />
                Fashion
              </label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-flipkart-blue">
                <input type="checkbox" className="accent-flipkart-blue" />
                Electronics
              </label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-flipkart-blue">
                <input type="checkbox" className="accent-flipkart-blue" />
                Home
              </label>
            </div>
          </div>

          <div className="border-b pb-4 mb-4">
            <h3 className="font-semibold text-gray-800 mb-4 uppercase text-xs">Price</h3>
            <input type="range" className="w-full accent-flipkart-blue" min="0" max="100000" />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>Min</span>
              <span>100000+</span>
            </div>
          </div>
          
          <div className="border-b pb-4 mb-4">
            <h3 className="font-semibold text-gray-800 mb-4 uppercase text-xs">Customer Ratings</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-flipkart-blue" />
                4★ & above
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-flipkart-blue" />
                3★ & above
              </label>
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 bg-white shadow rounded-sm min-h-[500px]">
          <div className="p-4 border-b text-sm">
            <h1 className="font-semibold text-gray-900 mb-2">
              {query ? `Search results for "${query}"` : categoryParams ? `Showing ${categoryParams}` : 'All Products'}
              <span className="text-gray-500 font-normal ml-2">(Showing {filteredProducts.length} products)</span>
            </h1>
            
            <div className="flex gap-6 text-gray-800 font-medium">
              <span className="font-semibold border-b-2 border-flipkart-blue text-flipkart-blue pb-1 cursor-pointer">Relevance</span>
              <span className="cursor-pointer hover:text-flipkart-blue">Popularity</span>
              <span className="cursor-pointer hover:text-flipkart-blue">Price -- Low to High</span>
              <span className="cursor-pointer hover:text-flipkart-blue">Price -- High to Low</span>
              <span className="cursor-pointer hover:text-flipkart-blue">Newest First</span>
            </div>
          </div>
          
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 divide-x top-divide">
              {filteredProducts.map((p) => (
                <div key={p.id} className="border-b">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          ) : (
            <div className="p-20 text-center flex flex-col items-center">
              <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/error-no-search-results_2353c5.png" alt="No results" className="w-64 mb-6" />
              <h2 className="text-xl font-bold text-gray-900">Sorry, no results found!</h2>
              <p className="text-gray-500 mt-2">Please check the spelling or try searching for something else</p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center font-bold">Loading...</div>}>
      <SearchPageContent />
    </Suspense>
  );
}
