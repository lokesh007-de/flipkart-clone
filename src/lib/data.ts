export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  category: string;
  brand: string;
  image: string;
  images?: string[];
  sizes?: string[];
}

export const CATEGORIES = [
  { name: 'Mobiles', icon: 'Smartphone' },
  { name: 'Fashion', icon: 'Shirt' },
  { name: 'Electronics', icon: 'Monitor' },
  { name: 'Home', icon: 'Home' },
  { name: 'Appliances', icon: 'WashingMachine' },
  { name: 'Toys', icon: 'Gamepad2' },
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    title: "APPLE iPhone 14 (Blue, 128 GB)",
    description: "15.49 cm (6.1 inch) Super Retina XDR Display. 12MP + 12MP | 12MP Front Camera. A15 Bionic Chip, 6 Core Processor",
    price: 58999,
    mrp: 69900,
    rating: 4.6,
    reviews: 23145,
    category: "Mobiles",
    brand: "Apple",
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/3/5/l/-original-imaghx9qmacmvdsq.jpeg?q=70",
    images: ["https://rukminim2.flixcart.com/image/832/832/xif0q/mobile/3/5/l/-original-imaghx9qmacmvdsq.jpeg?q=70"]
  },
  {
    id: "2",
    title: "Google Pixel 7a (Snow, 128 GB)",
    description: "8 GB RAM | 128 GB ROM. 15.49 cm (6.1 inch) Full HD+ Display. 64MP (OIS) + 13MP | 13MP Front Camera. Tensor G2 Processor",
    price: 37999,
    mrp: 43999,
    rating: 4.3,
    reviews: 8431,
    category: "Mobiles",
    brand: "Google",
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/n/i/d/-original-imagpgx4erjqnpzx.jpeg?q=70",
  },
  {
    id: "3",
    title: "SAMSUNG Galaxy S23 5G (Green, 256 GB)",
    description: "8 GB RAM | 256 GB ROM. 15.49 cm (6.1 inch) Full HD+ Display. 50MP + 10MP + 12MP | 12MP Front Camera. Snapdragon 8 Gen 2 Processor",
    price: 64999,
    mrp: 95999,
    rating: 4.5,
    reviews: 1204,
    category: "Mobiles",
    brand: "Samsung",
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/p/1/s/-original-imagz62rrcaeqxqy.jpeg?q=70"
  },
  {
    id: "4",
    title: "PUMA Men Running Shoes",
    description: "Stylish and comfortable running shoes by puma.",
    price: 1499,
    mrp: 3999,
    rating: 4.1,
    reviews: 582,
    category: "Fashion",
    brand: "PUMA",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/c/x/k/-original-imagywwgmyyzdxtd.jpeg?q=70",
    sizes: ["7", "8", "9", "10", "11"]
  },
  {
    id: "5",
    title: "Levis Men Slim Fit Jeans",
    description: "Blue slim fit jeans made of high quality denim.",
    price: 1899,
    mrp: 3500,
    rating: 4.4,
    reviews: 1422,
    category: "Fashion",
    brand: "Levis",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/jean/r/3/d/32-80516-1188-levi-s-original-imagsy4n5p3gzrhh.jpeg?q=70",
    sizes: ["30", "32", "34", "36"]
  },
  {
    id: "6",
    title: "U.S. POLO ASSN. Men Printed T-Shirt",
    description: "Casual men printed T-shirt, comfortable and lightweight.",
    price: 799,
    mrp: 1499,
    rating: 4.2,
    reviews: 832,
    category: "Fashion",
    brand: "US Polo",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/t-shirt/z/r/v/l-usts0384-u-s-polo-assn-original-imags32pznvzwpye.jpeg?q=70",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "7",
    title: "Sony WH-1000XM5 Bluetooth Headset",
    description: "Industry leading noise canceling headphones. Adaptive sound control, crystal clear hands-free calling.",
    price: 26990,
    mrp: 34990,
    rating: 4.7,
    reviews: 4500,
    category: "Electronics",
    brand: "Sony",
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/headphone/p/r/z/wh-1000xm5-sony-original-imaggc7syhxnt7tq.jpeg?q=70"
  },
  {
    id: "8",
    title: "ASUS Vivobook 15 Core i5 11th Gen",
    description: "8 GB/512 GB SSD/Windows 11 Home. Thin and Light Laptop.",
    price: 39990,
    mrp: 58990,
    rating: 4.2,
    reviews: 12050,
    category: "Electronics",
    brand: "ASUS",
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/computer/q/e/w/-original-imagpxgqjkwzxwxd.jpeg?q=70"
  },
  {
    id: "9",
    title: "LG 139 cm (55 inch) Ultra HD 4K LED Smart WebOS TV",
    description: "Experience vibrant colors and high resolution with this 4K Smart TV.",
    price: 43990,
    mrp: 79990,
    rating: 4.4,
    reviews: 2130,
    category: "Electronics",
    brand: "LG",
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/television/h/h/o/-original-imagrx8g7yfqmzyx.jpeg?q=70"
  },
  {
    id: "10",
    title: "Pigeon Favourites Cookware Set",
    description: "4 pieces set, non-stick, aluminium cookware.",
    price: 999,
    mrp: 2399,
    rating: 4.0,
    reviews: 5040,
    category: "Home",
    brand: "Pigeon",
    image: "https://rukminim2.flixcart.com/image/612/612/kthnotes0/cookware-set/a/a/0/4-favourites-pigeon-original-imag6ruag7eazbmg.jpeg?q=70"
  },
  {
    id: "11",
    title: "Milton Thermosteel Flip Lid Flask",
    description: "1000 ml stainless steel bottle, keeps hot/cold for 24 hours.",
    price: 899,
    mrp: 1250,
    rating: 4.3,
    reviews: 8023,
    category: "Home",
    brand: "Milton",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/bottle/f/p/o/1000-thermosteel-flip-lid-flask-1000-ml-flask-silver-milton-original-imagpg69jxzgzsqw.jpeg?q=70"
  },
  {
    id: "12",
    title: "Sofa Set 3 Seater with Lounger",
    description: "Premium fabric sofa, L-shaped configuration.",
    price: 18999,
    mrp: 35999,
    rating: 4.5,
    reviews: 650,
    category: "Home",
    brand: "Furny",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/sofa-set/l/p/j/-original-imagngzk7wngb5gq.jpeg?q=70"
  },
  {
    id: "13",
    title: "Whirlpool 265 L Frost Free Double Door Refrigerator",
    description: "Convertible fridge, Multi air flow, Inverter compressor.",
    price: 25990,
    mrp: 33450,
    rating: 4.4,
    reviews: 3200,
    category: "Appliances",
    brand: "Whirlpool",
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/refrigerator-new/d/i/g/-original-imagzygh8h6fztzm.jpeg?q=70"
  },
  {
    id: "14",
    title: "Dyson V12 Detect Slim Absolute",
    description: "Cordless vacuum cleaner with laser dust detection.",
    price: 52900,
    mrp: 58900,
    rating: 4.8,
    reviews: 320,
    category: "Appliances",
    brand: "Dyson",
    image: "https://rukminim2.flixcart.com/image/312/312/l0igvww0/vacuum-cleaner/l/s/c/-original-imagcaf5xhzftvj3.jpeg?q=70"
  },
  {
    id: "15",
    title: "Philips Air Fryer XL",
    description: "Rapid Air Technology, 1.2Kg / 6.2L capacity.",
    price: 8999,
    mrp: 11995,
    rating: 4.5,
    reviews: 1450,
    category: "Appliances",
    brand: "Philips",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/air-fryer/o/a/f/-original-imags3ybyyy6g5z3.jpeg?q=70"
  },
  {
    id: "16",
    title: "LEGO Classic Large Creative Brick Box",
    description: "790 pieces of colorful LEGO bricks for creative play.",
    price: 3999,
    mrp: 4999,
    rating: 4.9,
    reviews: 12000,
    category: "Toys",
    brand: "LEGO",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/block-construction/2/4/j/classic-large-creative-brick-box-10698-lego-original-imagq9zhhzv24q2w.jpeg?q=70"
  },
  {
    id: "17",
    title: "Hot Wheels 5-Car Pack",
    description: "Assorted die-cast cars set for kids.",
    price: 699,
    mrp: 750,
    rating: 4.6,
    reviews: 5800,
    category: "Toys",
    brand: "Hot Wheels",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/vehicle-pull-along/i/e/m/5-car-pack-assortment-mattel-original-imaghh8zxgf2e7z8.jpeg?q=70"
  },
  {
    id: "18",
    title: "Barbie Dreamhouse Dollhouse",
    description: "Large 3-story dollhouse with pool, slide, and elevator.",
    price: 18999,
    mrp: 22999,
    rating: 4.7,
    reviews: 350,
    category: "Toys",
    brand: "Barbie",
    image: "https://rukminim2.flixcart.com/image/612/612/ktszgy80/doll-doll-house/s/k/j/dreamhouse-dollhouse-with-pool-slide-and-elevator-barbie-original-imag7n8zgzzczfgg.jpeg?q=70"
  },
  {
    id: "19",
    title: "Puma Men's Graphic Print Regular Fit T-Shirt",
    description: "100% cotton T-Shirt with printed logo.",
    price: 599,
    mrp: 1299,
    rating: 4.0,
    reviews: 210,
    category: "Fashion",
    brand: "PUMA",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/t-shirt/j/t/d/m-67319962-puma-original-imagnj4f2s9zhhgh.jpeg?q=70",
    sizes: ["M", "L", "XL"]
  },
  {
    id: "20",
    title: "realme Buds Wireless 3",
    description: "Active Noise cancellation, 360 spatial audio effect.",
    price: 1799,
    mrp: 2999,
    rating: 4.3,
    reviews: 8092,
    category: "Electronics",
    brand: "Realme",
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/headphone/4/y/n/buds-wireless-3-in-ear-earphones-with-anc-360-spatial-audio-original-imagq8xgmvhgz2qg.jpeg?q=70"
  }
];
