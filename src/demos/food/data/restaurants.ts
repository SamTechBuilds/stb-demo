import type { Restaurant, MenuItem } from '@/demos/food/types';

function img(hue: number, n: number, label: string, w = 640, h = 480) {
  return `https://placehold.co/${w}x${h}/hsl(${hue},70%,45%)/ffffff?text=${encodeURIComponent(label)}+${n}`;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const photo = (name: string) => `${BASE}/photos/${name}`;

export const CUISINES = ['North Indian', 'Italian', 'Chinese', 'Burgers & Grill', 'South Indian', 'Desserts'];

export const RESTAURANTS: Restaurant[] = [
  { id: 'r-01', slug: 'spice-route-kitchen', name: 'Spice Route Kitchen', cuisine: 'North Indian', rating: 4.5, deliveryTime: '30-35 min', minOrder: 199, image: img(18, 1, 'Spice+Route'), featured: true },
  { id: 'r-02', slug: 'bella-napoli-pizzeria', name: 'Bella Napoli Pizzeria', cuisine: 'Italian', rating: 4.7, deliveryTime: '25-30 min', minOrder: 249, image: photo('fine-dining-plate.jpg'), featured: true },
  { id: 'r-03', slug: 'golden-dragon-express', name: 'Golden Dragon Express', cuisine: 'Chinese', rating: 4.3, deliveryTime: '35-40 min', minOrder: 179, image: img(0, 3, 'Golden+Dragon'), featured: true },
  { id: 'r-04', slug: 'the-burger-yard', name: 'The Burger Yard', cuisine: 'Burgers & Grill', rating: 4.6, deliveryTime: '20-25 min', minOrder: 149, image: img(28, 4, 'Burger+Yard'), featured: true },
  { id: 'r-05', slug: 'dosa-corner', name: 'Dosa Corner', cuisine: 'South Indian', rating: 4.4, deliveryTime: '25-30 min', minOrder: 129, image: img(42, 5, 'Dosa+Corner'), featured: false },
  { id: 'r-06', slug: 'sweet-tooth-bakery', name: 'Sweet Tooth Bakery', cuisine: 'Desserts', rating: 4.8, deliveryTime: '20-25 min', minOrder: 99, image: img(330, 6, 'Sweet+Tooth'), featured: false },
];

export const MENU_ITEMS: MenuItem[] = [
  { id: 'mi-01', restaurantId: 'r-01', name: 'Butter Chicken', description: 'Tender chicken in a rich, creamy tomato gravy, finished with butter.', price: 320, category: 'Mains', image: img(18, 11, 'Butter+Chicken'), veg: false, spicy: false },
  { id: 'mi-02', restaurantId: 'r-01', name: 'Paneer Tikka Masala', description: 'Grilled paneer cubes simmered in a spiced tomato-onion gravy.', price: 280, category: 'Mains', image: img(18, 12, 'Paneer+Tikka'), veg: true, spicy: true },
  { id: 'mi-03', restaurantId: 'r-01', name: 'Garlic Naan', description: 'Soft leavened flatbread topped with garlic and butter.', price: 60, category: 'Breads', image: img(18, 13, 'Garlic+Naan'), veg: true, spicy: false },
  { id: 'mi-04', restaurantId: 'r-01', name: 'Dal Makhani', description: 'Slow-cooked black lentils finished with cream and butter.', price: 220, category: 'Mains', image: img(18, 14, 'Dal+Makhani'), veg: true, spicy: false },

  { id: 'mi-05', restaurantId: 'r-02', name: 'Margherita Pizza', description: 'San Marzano tomato, fresh mozzarella and basil on a wood-fired crust.', price: 349, category: 'Pizza', image: img(5, 15, 'Margherita'), veg: true, spicy: false },
  { id: 'mi-06', restaurantId: 'r-02', name: 'Spicy Pepperoni Pizza', description: 'Pepperoni, mozzarella and a chili-infused tomato sauce.', price: 429, category: 'Pizza', image: img(5, 16, 'Pepperoni'), veg: false, spicy: true },
  { id: 'mi-07', restaurantId: 'r-02', name: 'Fettuccine Alfredo', description: 'Fettuccine in a silky parmesan cream sauce.', price: 389, category: 'Pasta', image: img(5, 17, 'Fettuccine'), veg: true, spicy: false },

  { id: 'mi-08', restaurantId: 'r-03', name: 'Kung Pao Chicken', description: 'Wok-tossed chicken with peanuts, chili and scallions.', price: 310, category: 'Mains', image: img(0, 18, 'Kung+Pao'), veg: false, spicy: true },
  { id: 'mi-09', restaurantId: 'r-03', name: 'Veg Hakka Noodles', description: 'Stir-fried noodles with mixed vegetables and soy sauce.', price: 240, category: 'Noodles', image: img(0, 19, 'Hakka+Noodles'), veg: true, spicy: false },
  { id: 'mi-10', restaurantId: 'r-03', name: 'Dim Sum Platter', description: 'An assortment of steamed dumplings with dipping sauces.', price: 280, category: 'Starters', image: img(0, 20, 'Dim+Sum'), veg: false, spicy: false },

  { id: 'mi-11', restaurantId: 'r-04', name: 'Classic Cheeseburger', description: 'A grilled beef patty with cheddar, lettuce and house sauce.', price: 220, category: 'Burgers', image: img(28, 21, 'Cheeseburger'), veg: false, spicy: false },
  { id: 'mi-12', restaurantId: 'r-04', name: 'Spicy Chicken Burger', description: 'Crispy fried chicken with a spicy mayo and pickles.', price: 240, category: 'Burgers', image: img(28, 22, 'Chicken+Burger'), veg: false, spicy: true },
  { id: 'mi-13', restaurantId: 'r-04', name: 'Loaded Fries', description: 'Crispy fries topped with cheese sauce and jalapeños.', price: 160, category: 'Sides', image: img(28, 23, 'Loaded+Fries'), veg: true, spicy: true },

  { id: 'mi-14', restaurantId: 'r-05', name: 'Masala Dosa', description: 'A crisp rice crepe filled with spiced potato filling.', price: 140, category: 'Dosa', image: img(42, 24, 'Masala+Dosa'), veg: true, spicy: false },
  { id: 'mi-15', restaurantId: 'r-05', name: 'Idli Sambar', description: 'Steamed rice cakes served with lentil stew and chutney.', price: 110, category: 'Breakfast', image: img(42, 25, 'Idli+Sambar'), veg: true, spicy: false },

  { id: 'mi-16', restaurantId: 'r-06', name: 'Chocolate Lava Cake', description: 'A warm chocolate cake with a molten center, served with ice cream.', price: 180, category: 'Cakes', image: img(330, 26, 'Lava+Cake'), veg: true, spicy: false },
  { id: 'mi-17', restaurantId: 'r-06', name: 'New York Cheesecake', description: 'A classic creamy cheesecake with a graham cracker crust.', price: 160, category: 'Cakes', image: img(330, 27, 'Cheesecake'), veg: true, spicy: false },
];
