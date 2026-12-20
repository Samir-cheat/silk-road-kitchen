import { MenuCategory, MenuItem } from '../types/models';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Main Dishes',
  'Salads',
  'Starters',
  'Drinks',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'wedding-plov',
    name: 'Wedding Plov',
    category: 'Main Dishes',
    price: 55000,
    prepTimeMinutes: 60,
    description:
      'Our signature Tashkent festive osh cooked slowly in a cast-iron kazan with tender braised beef, sweet golden carrots, chickpeas, raisins, cumin, and roasted whole garlic.',
    image: require('../../assets/images/plov.jpg'),
  },
  {
    id: 'lagman',
    name: 'Lagman',
    category: 'Main Dishes',
    price: 48000,
    prepTimeMinutes: 35,
    description:
      'Hand-pulled noodles in a rich, savory broth with seared beef chunks, bell peppers, ripe tomatoes, garlic, and freshly chopped cilantro.',
    image: require('../../assets/images/lagman.jpg'),
  },
  {
    id: 'lamb-shashlik',
    name: 'Lamb Shashlik',
    category: 'Main Dishes',
    price: 42000,
    prepTimeMinutes: 25,
    description:
      'Three charcoal-grilled skewers of marinated lamb served hot off the mangal with pickled red onions, herbs, and warm tandoor flatbread.',
    image: require('../../assets/images/shashlik.jpg'),
  },
  {
    id: 'achichuk-salad',
    name: 'Achichuk Salad',
    category: 'Salads',
    price: 22000,
    prepTimeMinutes: 10,
    description:
      'Classic Uzbek pairing for plov: paper-thin ripe tomatoes, crisp white onions, gentle green chili, basil, and a pinch of sea salt.',
    image: require('../../assets/images/achichuk-salad.jpg'),
  },
  {
    id: 'beef-samsa',
    name: 'Beef Samsa (2 pcs)',
    category: 'Starters',
    price: 28000,
    prepTimeMinutes: 20,
    description:
      'Flaky golden tandoor pastries stuffed with spiced hand-chopped beef and sweet onions, brushed with egg yolk and topped with sesame seeds.',
    image: require('../../assets/images/samsa.jpg'),
  },
  {
    id: 'pakhta-green-tea',
    name: 'Pakhta Green Tea',
    category: 'Drinks',
    price: 15000,
    prepTimeMinutes: 5,
    description:
      'Fragrant brewed Uzbek green tea served in a traditional blue-and-white cotton-flower ceramic teapot with piyola cups for the whole table.',
    image: require('../../assets/images/green-tea.jpg'),
  },
];
