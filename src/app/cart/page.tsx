"use client";

import { useCartStore } from "@/lib/store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus } from "lucide-react";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalItems, getTotalPrice, getTotalMRP } = useCartStore();
  const router = useRouter();

  const handleUpdate = (id: string, size: string | undefined, qty: number) => {
    if (qty > 0) {
      updateQuantity(id, qty, size);
    }
  };

  const discount = getTotalMRP() - getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="bg-[#f1f3f6] min-h-screen py-10 px-4">
        <div className="max-w-7xl mx-auto bg-white p-8 py-20 text-center shadow">
          <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt="Empty Cart" className="mx-auto w-64 mb-6" />
          <h2 className="text-2xl font-semibold mb-2">Your cart is empty!</h2>
          <p className="text-gray-500 mb-6">Add items to it now.</p>
          <Link href="/" className="bg-flipkart-blue text-white px-10 py-3 font-semibold shadow rounded-sm">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f1f3f6] min-h-screen py-4 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white shadow">
            <div className="border-b border-gray-100 p-4 font-semibold text-lg text-gray-800 flex items-center justify-between">
              <span>Flipkart ({getTotalItems()})</span>
            </div>
            
            <div className="divide-y divide-gray-100">
              {items.map((item, idx) => (
                <div key={`${item.product.id}-${item.size}-${idx}`} className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-4 gap-6 group">
                  <div className="sm:col-span-1 flex flex-col items-center gap-4">
                    <img src={item.product.image} alt={item.product.title} className="w-24 h-24 object-contain" />
                    
                    <div className="flex items-center gap-2 border rounded p-1">
                      <button 
                        onClick={() => handleUpdate(item.product.id, item.size, item.quantity - 1)}
                        className={`w-7 h-7 flex flex-col items-center justify-center rounded-full border ${item.quantity <= 1 ? 'border-gray-200 text-gray-400 bg-gray-50' : 'border-gray-300 bg-white shadow-sm'}`}
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={14} />
                      </button>
                      <input 
                        className="w-8 text-center border font-medium text-sm rounded outline-none" 
                        value={item.quantity}
                        readOnly
                      />
                      <button 
                        onClick={() => handleUpdate(item.product.id, item.size, item.quantity + 1)}
                        className="w-7 h-7 flex flex-col items-center justify-center rounded-full border border-gray-300 bg-white shadow-sm"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="sm:col-span-3">
                    <Link href={`/product/${item.product.id}`} className="text-lg text-gray-900 group-hover:text-flipkart-blue hover:underline line-clamp-2">
                      {item.product.title}
                    </Link>
                    <div className="text-sm text-gray-500 mt-1 flex gap-4">
                      {item.size && <span>Size: {item.size}</span>}
                    </div>
                    
                    <div className="mt-4 flex items-center gap-2">
                      <span className="text-gray-500 line-through text-md">₹{item.product.mrp.toLocaleString('en-IN')}</span>
                      <span className="text-xl font-bold text-gray-900">₹{item.product.price.toLocaleString('en-IN')}</span>
                      <span className="text-sm font-bold text-green-600">
                        {Math.round(((item.product.mrp - item.product.price) / item.product.mrp) * 100)}% Off
                      </span>
                    </div>

                    <div className="mt-6 flex items-center gap-6 font-semibold text-gray-900">
                      <button className="uppercase hover:text-flipkart-blue transition">Save for later</button>
                      <button onClick={() => removeFromCart(item.product.id, item.size)} className="uppercase hover:text-flipkart-blue transition">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-gray-200 p-4 bg-white flex justify-end sticky bottom-0 lg:static z-20 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
               <button onClick={() => router.push('/checkout')} className="bg-[#fb641b] text-white px-10 py-4 font-bold rounded-sm text-lg shadow hover:bg-[#fb641b]/90 w-full sm:w-auto">
                 PLACE ORDER
               </button>
            </div>

          </div>
        </div>

        {/* Right Price Details */}
        <div className="lg:col-span-4 sticky top-20 h-max">
          <div className="bg-white shadow rounded-sm border border-gray-100">
            <h3 className="p-4 border-b border-gray-200 text-gray-500 font-semibold uppercase text-sm">Price Details</h3>
            
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center text-gray-800 font-medium">
                <span>Price ({getTotalItems()} item{getTotalItems() > 1 ? 's' : ''})</span>
                <span>₹{getTotalMRP().toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center text-green-600 font-medium">
                <span>Discount</span>
                <span>- ₹{discount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center text-gray-800 font-medium">
                <span>Delivery Charges</span>
                <span className="text-green-600">Free</span>
              </div>
              
              <div className="border-t border-dashed border-gray-300 my-4" />
              
              <div className="flex justify-between items-center text-lg font-bold text-gray-900 pb-2">
                <span>Total Amount</span>
                <span>₹{getTotalPrice().toLocaleString('en-IN')}</span>
              </div>
              
              <div className="border-t border-dashed border-gray-300 my-4" />
              
              <p className="text-green-600 font-bold text-sm">
                You will save ₹{discount.toLocaleString('en-IN')} on this order
              </p>
            </div>
          </div>
          
          <div className="mt-4 flex items-center gap-4 text-gray-500 text-sm p-4 bg-white font-medium border border-gray-100 shadow rounded-sm">
            <svg className="w-6 h-6 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            Safe and Secure Payments. Easy returns. 100% Authentic products.
          </div>
        </div>

      </div>
    </div>
  );
}
