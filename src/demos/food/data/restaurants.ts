import type { Restaurant, MenuItem } from '@/demos/food/types';

const u = (id: string, w = 640) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const photo = (name: string) => `${BASE}/photos/${name}`;

export const CUISINES = ['North Indian', 'Italian', 'Chinese', 'Burgers & Grill', 'South Indian', 'Desserts'];

export const RESTAURANTS: Restaurant[] = [
  { id: 'r-01', slug: 'spice-route-kitchen', name: 'Spice Route Kitchen', cuisine: 'North Indian', rating: 4.5, deliveryTime: '30-35 min', minOrder: 199, image: u('1565895405140-6b9830a88c19'), featured: true },
  { id: 'r-02', slug: 'bella-napoli-pizzeria', name: 'Bella Napoli Pizzeria', cuisine: 'Italian', rating: 4.7, deliveryTime: '25-30 min', minOrder: 249, image: photo('fine-dining-plate.jpg'), featured: true },
  { id: 'r-03', slug: 'golden-dragon-express', name: 'Golden Dragon Express', cuisine: 'Chinese', rating: 4.3, deliveryTime: '35-40 min', minOrder: 179, image: u('1563245372-f21724e3856d'), featured: true },
  { id: 'r-04', slug: 'the-burger-yard', name: 'The Burger Yard', cuisine: 'Burgers & Grill', rating: 4.6, deliveryTime: '20-25 min', minOrder: 149, image: u('1568901346375-23c9450c58cd'), featured: true },
  { id: 'r-05', slug: 'dosa-corner', name: 'Dosa Corner', cuisine: 'South Indian', rating: 4.4, deliveryTime: '25-30 min', minOrder: 129, image: u('1568376794508-ae52c6ab3929'), featured: false },
  { id: 'r-06', slug: 'sweet-tooth-bakery', name: 'Sweet Tooth Bakery', cuisine: 'Desserts', rating: 4.8, deliveryTime: '20-25 min', minOrder: 99, image: u('1583338917451-face2751d8d5'), featured: false },
];

export const MENU_ITEMS: MenuItem[] = [
  { id: 'mi-01', restaurantId: 'r-01', name: 'Butter Chicken', description: 'Tender chicken in a rich, creamy tomato gravy, finished with butter.', price: 320, category: 'Mains', image: u('1564759224907-65b945ff0e84'), veg: false, spicy: false },
  { id: 'mi-02', restaurantId: 'r-01', name: 'Paneer Tikka Masala', description: 'Grilled paneer cubes simmered in a spiced tomato-onion gravy.', price: 280, category: 'Mains', image: u('1585937421612-70a008356fbe'), veg: true, spicy: true },
  { id: 'mi-03', restaurantId: 'r-01', name: 'Garlic Naan', description: 'Soft leavened flatbread topped with garlic and butter.', price: 60, category: 'Breads', image: u('1728910156510-77488f19b152'), veg: true, spicy: false },
  { id: 'mi-04', restaurantId: 'r-01', name: 'Dal Makhani', description: 'Slow-cooked black lentils finished with cream and butter.', price: 220, category: 'Mains', image: u('1565557623262-b51c2513a641'), veg: true, spicy: false },

  { id: 'mi-05', restaurantId: 'r-02', name: 'Margherita Pizza', description: 'San Marzano tomato, fresh mozzarella and basil on a wood-fired crust.', price: 349, category: 'Pizza', image: u('1552580715-4d9bc27f1e2f'), veg: true, spicy: false },
  { id: 'mi-06', restaurantId: 'r-02', name: 'Spicy Pepperoni Pizza', description: 'Pepperoni, mozzarella and a chili-infused tomato sauce.', price: 429, category: 'Pizza', image: u('1575301544251-cd6891c3aaab'), veg: false, spicy: true },
  { id: 'mi-07', restaurantId: 'r-02', name: 'Fettuccine Alfredo', description: 'Fettuccine in a silky parmesan cream sauce.', price: 389, category: 'Pasta', image: u('1567349077939-101215abd8ec'), veg: true, spicy: false },

  { id: 'mi-08', restaurantId: 'r-03', name: 'Kung Pao Chicken', description: 'Wok-tossed chicken with peanuts, chili and scallions.', price: 310, category: 'Mains', image: u('1543198432-a20fa3055570'), veg: false, spicy: true },
  { id: 'mi-09', restaurantId: 'r-03', name: 'Veg Hakka Noodles', description: 'Stir-fried noodles with mixed vegetables and soy sauce.', price: 240, category: 'Noodles', image: u('1624067046879-cca70a7cf79c'), veg: true, spicy: false },
  { id: 'mi-10', restaurantId: 'r-03', name: 'Dim Sum Platter', description: 'An assortment of steamed dumplings with dipping sauces.', price: 280, category: 'Starters', image: u('1608651273724-cfee1bd12cf6'), veg: false, spicy: false },

  { id: 'mi-11', restaurantId: 'r-04', name: 'Classic Cheeseburger', description: 'A grilled beef patty with cheddar, lettuce and house sauce.', price: 220, category: 'Burgers', image: u('1561758033-d89a9ad46330'), veg: false, spicy: false },
  { id: 'mi-12', restaurantId: 'r-04', name: 'Spicy Chicken Burger', description: 'Crispy fried chicken with a spicy mayo and pickles.', price: 240, category: 'Burgers', image: u('1551782450-a2132b4ba21d'), veg: false, spicy: true },
  { id: 'mi-13', restaurantId: 'r-04', name: 'Loaded Fries', description: 'Crispy fries topped with cheese sauce and jalapeños.', price: 160, category: 'Sides', image: u('1594212699903-ec8a3eca50f5'), veg: true, spicy: true },

  { id: 'mi-14', restaurantId: 'r-05', name: 'Masala Dosa', description: 'A crisp rice crepe filled with spiced potato filling.', price: 140, category: 'Dosa', image: u('1631452180539-96aca7d48617'), veg: true, spicy: false },
  { id: 'mi-15', restaurantId: 'r-05', name: 'Idli Sambar', description: 'Steamed rice cakes served with lentil stew and chutney.', price: 110, category: 'Breakfast', image: u('1596797038530-2c107229654b'), veg: true, spicy: false },

  { id: 'mi-16', restaurantId: 'r-06', name: 'Chocolate Lava Cake', description: 'A warm chocolate cake with a molten center, served with ice cream.', price: 180, category: 'Cakes', image: u('1626263468007-a9e0cf83f1ac'), veg: true, spicy: false },
  { id: 'mi-17', restaurantId: 'r-06', name: 'New York Cheesecake', description: 'A classic creamy cheesecake with a graham cracker crust.', price: 160, category: 'Cakes', image: u('1639832899627-5d77c5ce1eb8'), veg: true, spicy: false },
];
