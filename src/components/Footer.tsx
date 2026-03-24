export default function Footer() {
  return (
    <footer className="bg-[#172337] text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 text-xs">
          <div>
            <h6 className="text-[#878787] mb-4 uppercase">About</h6>
            <ul className="space-y-2">
              <li><a href="#" className="hover:underline">Contact Us</a></li>
              <li><a href="#" className="hover:underline">About Us</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
              <li><a href="#" className="hover:underline">Flipkart Stories</a></li>
              <li><a href="#" className="hover:underline">Press</a></li>
            </ul>
          </div>
          <div>
            <h6 className="text-[#878787] mb-4 uppercase">Help</h6>
            <ul className="space-y-2">
              <li><a href="#" className="hover:underline">Payments</a></li>
              <li><a href="#" className="hover:underline">Shipping</a></li>
              <li><a href="#" className="hover:underline">Cancellation & Returns</a></li>
              <li><a href="#" className="hover:underline">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h6 className="text-[#878787] mb-4 uppercase">Policy</h6>
            <ul className="space-y-2">
              <li><a href="#" className="hover:underline">Return Policy</a></li>
              <li><a href="#" className="hover:underline">Terms Of Use</a></li>
              <li><a href="#" className="hover:underline">Security</a></li>
              <li><a href="#" className="hover:underline">Privacy</a></li>
              <li><a href="#" className="hover:underline">Sitemap</a></li>
            </ul>
          </div>
          <div>
            <h6 className="text-[#878787] mb-4 uppercase">Social</h6>
            <ul className="space-y-2">
              <li><a href="#" className="hover:underline">Facebook</a></li>
              <li><a href="#" className="hover:underline">Twitter</a></li>
              <li><a href="#" className="hover:underline">YouTube</a></li>
            </ul>
          </div>
          <div className="col-span-2 border-l border-gray-600 pl-8">
            <h6 className="text-[#878787] mb-4 uppercase">Mail Us:</h6>
            <p className="space-y-1 mb-6">
              Flipkart Internet Private Limited, <br/>
              Buildings Alyssa, Begonia & <br/>
              Clove Embassy Tech Village, <br/>
              Outer Ring Road, Devarabeesanahalli Village, <br/>
              Bengaluru, 560103, <br/>
              Karnataka, India
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#172337] border-t border-gray-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-sm flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <div className="flex gap-4 items-center">
            <span className="flex items-center gap-2"><span className="text-flipkart-yellow text-lg">★</span> Become a Seller</span>
            <span className="flex items-center gap-2"><span className="text-flipkart-yellow text-lg">★</span> Advertise</span>
            <span className="flex items-center gap-2"><span className="text-flipkart-yellow text-lg">★</span> Gift Cards</span>
            <span className="flex items-center gap-2"><span className="text-flipkart-yellow text-lg">★</span> Help Center</span>
          </div>
          <div>
            © 2007-{new Date().getFullYear()} Flipkart.com
          </div>
        </div>
      </div>
    </footer>
  );
}
