"use client";

import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="bg-[#f1f3f6] min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row bg-white shadow rounded overflow-hidden">
        
        {/* Left Side (Blue) */}
        <div className="bg-flipkart-blue text-white p-10 md:w-2/5 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-semibold mb-4">Login</h1>
            <p className="text-gray-200 text-lg leading-snug">Get access to your Orders, Wishlist and Recommendations</p>
          </div>
          <div className="mt-8">
            <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/login_img_c4a81e.png" alt="Login Banner" className="w-full mix-blend-multiply opacity-90" />
          </div>
        </div>

        {/* Right Side (Form) */}
        <div className="p-10 md:w-3/5 flex flex-col justify-between">
          <form className="space-y-6">
            <div className="relative group">
              <input 
                type="text" 
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-flipkart-blue bg-transparent transition-colors peer placeholder-transparent"
                placeholder="Enter Email/Mobile number"
                id="email"
                required
              />
              <label 
                htmlFor="email"
                className="absolute left-0 top-2 text-gray-500 cursor-text transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-flipkart-blue peer-valid:-top-4 peer-valid:text-xs text-sm"
              >
                Enter Email/Mobile number
              </label>
            </div>
            
            <p className="text-xs text-gray-500">
              By continuing, you agree to Flipkart&apos;s <a href="#" className="text-flipkart-blue">Terms of Use</a> and <a href="#" className="text-flipkart-blue">Privacy Policy</a>.
            </p>

            <button type="button" className="w-full bg-[#fb641b] text-white py-3 font-semibold shadow rounded-sm" onClick={() => window.location.href='/'}>
              Request OTP
            </button>
          </form>

          <div className="mt-10 text-center">
            <Link href="/" className="text-flipkart-blue font-semibold text-sm hover:underline">
              New to Flipkart? Create an account
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
