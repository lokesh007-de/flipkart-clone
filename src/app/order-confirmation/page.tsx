import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function OrderConfirmation() {
  return (
    <div className="bg-[#f1f3f6] min-h-screen py-10 px-4 flex items-center justify-center">
      <div className="bg-white shadow rounded w-full max-w-lg p-10 text-center">
        <div className="flex justify-center mb-6">
          <CheckCircle className="w-24 h-24 text-green-500" />
        </div>
        
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Confirmed!</h1>
        <p className="text-gray-500 mb-8">Thank you for shopping with us.</p>
        
        <div className="bg-gray-50 p-4 rounded mb-8 text-left text-sm border">
          <p className="font-semibold text-gray-700 mb-1">Order ID: <span className="text-gray-900 font-bold">OD{Math.floor(10000000000 + Math.random() * 90000000000)}</span></p>
          <p className="text-gray-500">You will receive an email confirmation shortly.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="bg-flipkart-blue text-white font-semibold py-3 px-8 rounded shadow hover:bg-flipkart-blue/90">
            Continue Shopping
          </Link>
          <Link href="#" className="border border-gray-300 text-gray-700 font-semibold py-3 px-8 rounded hover:bg-gray-50">
            Track Order
          </Link>
        </div>
      </div>
    </div>
  );
}
