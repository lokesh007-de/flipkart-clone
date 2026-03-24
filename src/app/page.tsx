import CategoryRow from "@/components/CategoryRow";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/data";

export default function Home() {
  const getProductsByCategory = (category: string) => 
    PRODUCTS.filter(p => p.category === category).slice(0, 5);

  const bestOfElectronics = getProductsByCategory("Electronics");
  const topFashion = getProductsByCategory("Fashion");
  const featuredMobiles = getProductsByCategory("Mobiles");

  return (
    <div className="bg-[#f1f3f6] pb-8 min-h-screen">
      <CategoryRow />
      <HeroBanner />
      
      <main className="max-w-7xl mx-auto px-4 mt-6">
        
        {/* Section 1: Best of Electronics */}
        <section className="bg-white shadow">
          <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
            <h2 className="text-xl font-medium text-gray-900">Best of Electronics</h2>
            <button className="bg-flipkart-blue text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-x divide-gray-100">
            {bestOfElectronics.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Section 2: Promotional Banner Row */}
        <div className="my-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <img src="https://rukminim1.flixcart.com/fk-p-flap/520/280/image/d34dced04d80540d.jpg?q=20" alt="Promo" className="w-full shadow cursor-pointer" />
          <img src="https://rukminim1.flixcart.com/fk-p-flap/520/280/image/a090e94bbade53f7.jpg?q=20" alt="Promo" className="w-full shadow cursor-pointer" />
          <img src="https://rukminim1.flixcart.com/fk-p-flap/520/280/image/1b88e100344bb14b.jpg?q=20" alt="Promo" className="w-full shadow cursor-pointer" />
        </div>

        {/* Section 3: Beauty, Food, Toys & more */}
        <section className="bg-white shadow">
          <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
            <h2 className="text-xl font-medium text-gray-900">Top Deals on Fashion</h2>
            <button className="bg-flipkart-blue text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-x divide-gray-100">
            {topFashion.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
        
         {/* Section 4: Phones */}
         <section className="bg-white shadow mt-4">
          <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
            <h2 className="text-xl font-medium text-gray-900">Featured Smartphones</h2>
            <button className="bg-flipkart-blue text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 divide-x divide-gray-100">
            {featuredMobiles.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
