"use client";

import { useCartStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Check } from "lucide-react";

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (items.length === 0) {
      router.push("/cart");
    }
  }, [items.length, router]);

  if (items.length === 0) {
    return null;
  }

  const handlePlaceOrder = () => {
    clearCart();
    router.push("/order-confirmation");
  };

  return (
    <div className="bg-[#f1f3f6] min-h-screen py-6 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side steps */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Step 1: Login */}
          <div className="bg-white shadow">
            <div className="p-4 flex gap-4 text-gray-800">
              <span className="bg-gray-100 text-flipkart-blue w-6 h-6 flex items-center justify-center font-bold text-sm rounded-sm">1</span>
              <div>
                <h3 className="font-semibold text-gray-400 uppercase text-sm flex gap-4 mb-2">Login <Check className="text-flipkart-blue w-5 h-5" /></h3>
                <div className="font-semibold text-sm">John Doe &nbsp;&nbsp;&nbsp; +91 9876543210</div>
              </div>
            </div>
          </div>

          {/* Step 2: Delivery Address */}
          <div className="bg-flipkart-blue text-white shadow">
            <div className="p-4 flex gap-4">
              <span className="bg-white text-flipkart-blue w-6 h-6 flex items-center justify-center font-bold text-sm rounded-sm">2</span>
              <h3 className="font-semibold uppercase text-sm pt-1">Delivery Address</h3>
            </div>
          </div>

          <div className="bg-white p-6 shadow -mt-4 border-t border-gray-100">
            <form onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input className="border p-2 focus:outline-flipkart-blue rounded-sm" placeholder="Name" required />
                <input className="border p-2 focus:outline-flipkart-blue rounded-sm" placeholder="10-digit mobile number" required />
                <input className="border p-2 focus:outline-flipkart-blue rounded-sm" placeholder="Pincode" required />
                <input className="border p-2 focus:outline-flipkart-blue rounded-sm" placeholder="Locality" required />
              </div>
              <textarea 
                className="w-full border p-2 focus:outline-flipkart-blue rounded-sm mb-4 min-h-[100px]" 
                placeholder="Address (Area and Street)" 
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              <button type="submit" className="bg-[#fb641b] text-white px-8 py-3 rounded-sm font-semibold shadow hover:bg-[#fb641b]/90">
                SAVE AND DELIVER HERE
              </button>
            </form>
          </div>

          {/* Step 3: Order Summary */}
          {step >= 3 && (
            <div className="bg-white shadow">
              <div className="p-4 flex gap-4 bg-flipkart-blue text-white">
                <span className="bg-white text-flipkart-blue w-6 h-6 flex items-center justify-center font-bold text-sm rounded-sm">3</span>
                <h3 className="font-semibold uppercase text-sm pt-1">Order Summary</h3>
              </div>
              <div className="p-4 space-y-4">
                {items.map(item => (
                  <div key={item.product.id} className="flex items-center gap-4 border-b pb-4">
                    <img src={item.product.image} className="w-16 h-16 object-contain" alt={item.product.title} />
                    <div>
                      <h4 className="font-semibold text-gray-800 text-sm line-clamp-1">{item.product.title}</h4>
                      <p className="text-gray-500 text-sm mt-1">Qty: {item.quantity}</p>
                      <p className="font-bold text-gray-900 mt-1">₹{item.product.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
                
                <div className="flex justify-between items-center bg-gray-50 p-4 -mb-4 -mx-4 border-t mt-4">
                  <p className="text-sm font-medium">Order confirmation email will be sent to your email.</p>
                  <button onClick={() => setStep(4)} className="bg-[#fb641b] text-white px-8 py-3 rounded-sm font-semibold shadow hover:bg-[#fb641b]/90">
                    CONTINUE
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Payment */}
          {step >= 4 && (
            <div className="bg-white shadow">
              <div className="p-4 flex gap-4 bg-flipkart-blue text-white">
                <span className="bg-white text-flipkart-blue w-6 h-6 flex items-center justify-center font-bold text-sm rounded-sm">4</span>
                <h3 className="font-semibold uppercase text-sm pt-1">Payment Options</h3>
              </div>
              <div className="p-6">
                <label className="flex items-center gap-4 cursor-pointer mb-6 border p-4 rounded-sm hover:shadow">
                  <input type="radio" name="payment" defaultChecked className="w-5 h-5 accent-flipkart-blue" />
                  <span className="font-semibold">Cash on Delivery (COD)</span>
                </label>
                
                <button onClick={handlePlaceOrder} className="w-full md:w-auto md:ml-auto md:block bg-[#fb641b] text-white px-10 py-3 rounded-sm font-semibold shadow text-lg hover:bg-[#fb641b]/90">
                  CONFIRM ORDER
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Right Side: Price Details (Static) */}
        <div className="lg:col-span-4 h-max">
           <div className="bg-white shadow rounded-sm border border-gray-100">
             <h3 className="p-4 border-b border-gray-200 text-gray-500 font-semibold uppercase text-sm">Price Details</h3>
             
             <div className="p-4 space-y-4 font-medium text-gray-800">
               <div className="flex justify-between">
                 <span>Price</span>
                 <span>₹{(items.reduce((acc, item) => acc + (item.product.mrp * item.quantity), 0)).toLocaleString()}</span>
               </div>
               <div className="flex justify-between text-green-600">
                 <span>Discount</span>
                 <span>- ₹{(items.reduce((acc, item) => acc + (item.product.mrp * item.quantity), 0) - getTotalPrice()).toLocaleString()}</span>
               </div>
               
               <div className="border-t border-dashed border-gray-300 my-4" />
               
               <div className="flex justify-between text-lg font-bold text-gray-900 pb-2">
                 <span>Total Payable</span>
                 <span>₹{getTotalPrice().toLocaleString()}</span>
               </div>
             </div>
           </div>
           
           <div className="mt-4 flex items-center gap-4 text-gray-500 text-sm font-medium p-4 border rounded-sm bg-white">
             <svg className="w-6 h-6 text-gray-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 4v16m8-8H4"/></svg>
             Safe and Secure Payments. Easy returns. 100% Authentic products.
           </div>
        </div>

      </div>
    </div>
  );
}
