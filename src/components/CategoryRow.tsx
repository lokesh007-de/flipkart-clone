import Link from 'next/link';

const categories = [
  { name: "Top Offers", image: "https://rukminim1.flixcart.com/flap/128/128/image/f15c02bfeb02d15d.png?q=100", searchCategory: "" },
  { name: "Mobiles & Tablets", image: "https://rukminim1.flixcart.com/flap/128/128/image/22fddf3c7da4c4f4.png?q=100", searchCategory: "Mobiles" },
  { name: "Electronics", image: "https://rukminim1.flixcart.com/flap/128/128/image/69c6589653afdb9a.png?q=100", searchCategory: "Electronics" },
  { name: "TVs & Appliances", image: "https://rukminim1.flixcart.com/flap/128/128/image/ab7e2b022a4587dd.jpg?q=100", searchCategory: "Appliances" },
  { name: "Fashion", image: "https://rukminim1.flixcart.com/flap/128/128/image/0ff199d1bd27eb98.png?q=100", hasDropdown: true, searchCategory: "Fashion" },
  { name: "Beauty", image: "https://rukminim1.flixcart.com/flap/128/128/image/dff3f7adcf3a90c6.png?q=100", searchCategory: "" },
  { name: "Home & Furniture", image: "https://rukminim1.flixcart.com/flap/128/128/image/ab7e2b022a4587dd.jpg?q=100", searchCategory: "Home" },
  { name: "Flights", image: "https://rukminim1.flixcart.com/flap/128/128/image/71050627a56b4693.png?q=100", searchCategory: "" },
  { name: "Grocery", image: "https://rukminim1.flixcart.com/flap/128/128/image/29327f40e9c4d26b.png?q=100", searchCategory: "" },
];

export default function CategoryRow() {
  return (
    <div className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 overflow-x-auto no-scrollbar">
        <div className="flex justify-between items-center min-w-max gap-8 px-4">
          {categories.map((category) => (
            <Link 
              href={category.searchCategory ? `/search?category=${encodeURIComponent(category.searchCategory)}` : '/search'} 
              key={category.name}
              className="group flex flex-col items-center gap-2 hover:text-flipkart-blue transition cursor-pointer"
            >
              <div className="w-16 h-16 flex items-center justify-center">
                <img src={category.image} alt={category.name} className="w-full h-full object-contain" />
              </div>
              <span className="text-sm font-medium flex items-center gap-1 text-gray-800 group-hover:text-flipkart-blue">
                {category.name}
                {category.hasDropdown && (
                  <svg className="w-3 h-3 group-hover:-rotate-180 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
                  </svg>
                )}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
