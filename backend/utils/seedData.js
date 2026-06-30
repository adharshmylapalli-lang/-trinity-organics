const users = [
  {
    name: 'Adharsh',
    email: 'admin@trinityorganics.com',
    phone: '7981660267',
    password: 'adminpassword123',
    address: {
      street: '123 Ghani Street, Gandhipuram',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      zipCode: '641001',
      phone: '7981660267',
    },
    isAdmin: true,
  },
  {
    name: 'Rahul Sharma',
    email: 'rahul@gmail.com',
    phone: '9811223344',
    password: 'customerpassword123',
    address: {
      street: '45 Park Avenue, Connaught Place',
      city: 'New Delhi',
      state: 'Delhi',
      zipCode: '110001',
      phone: '9811223344',
    },
    isAdmin: false,
  },
];

const products = [
  {
    name: 'Wood-Pressed Groundnut Oil',
    price: 340,
    description: 'Premium, 100% natural wood-pressed groundnut oil, rich in nutrients and natural flavor. Crushed in traditional wooden ghani without heat.',
    detailedDescription: 'Our wood-pressed groundnut oil is extracted using traditional wooden mills (Ghani) at room temperature. This cold-pressed technique ensures that the oil retains all its natural nutrients, biological properties, aroma, and rich flavor. High in monounsaturated fats (MUFA) and free from any chemical solvents, preservatives, or artificial additives, it is ideal for healthy, day-to-day cooking, deep frying, and sautéing.',
    benefits: [
      'Rich in MUFA & Heart Healthy',
      'High in Vitamin E (Antioxidants)',
      'No Chemicals or Preservatives',
      'Enhances Food Taste Naturally'
    ],
    extractionMethod: 'Extracted from premium quality sun-dried groundnuts using traditional Vagai (East Indian Walnut) wood-pressed ghani at low speeds to prevent temperature rise.',
    category: 'Groundnut Oil',
    images: ['groundnut_oil_1', 'groundnut_oil_2'],
    sizes: [
      { volume: '500ml', priceMultiplier: 0.6 },
      { volume: '1L', priceMultiplier: 1.0 },
      { volume: '5L', priceMultiplier: 4.5 }
    ],
    stock: 50,
  },
  {
    name: 'Wood-Pressed Coconut Oil',
    price: 420,
    description: 'Raw, unrefined cold-pressed coconut oil, perfect for cooking, hair, and skin. Made using traditional wooden mills.',
    detailedDescription: 'Trinity Organics Wood-Pressed Coconut Oil is manufactured from handpicked, sulfur-free, sun-dried copras using wooden ghani extraction. This retains its natural high lauric acid content and pleasant coconut fragrance. Rich in Medium Chain Triglycerides (MCTs) which provide instant energy, our coconut oil is multipurpose—superb for dietary cooking, baking, oil pulling, and natural skin/hair nourishment.',
    benefits: [
      'Rich in Lauric Acid (Boosts Immunity)',
      'Contains MCTs for Quick Energy',
      'Great for Skin and Hair Nourishment',
      '100% Raw and Unrefined'
    ],
    extractionMethod: 'Crafted from hand-selected sulfur-free copras crushed in slow-moving wooden ghani mills, retaining its natural white color and sweet aroma.',
    category: 'Coconut Oil',
    images: ['coconut_oil_1', 'coconut_oil_2'],
    sizes: [
      { volume: '500ml', priceMultiplier: 0.6 },
      { volume: '1L', priceMultiplier: 1.0 },
      { volume: '5L', priceMultiplier: 4.5 }
    ],
    stock: 40,
  },
  {
    name: 'Wood-Pressed Sesame Oil',
    price: 460,
    description: 'Rich, traditional wood-pressed sesame oil (Gingelly oil), crushed with palm jaggery for balancing acidity.',
    detailedDescription: 'Our wood-pressed sesame oil is crushed in wooden ghani mills along with organic palm jaggery, adhering to traditional Indian techniques. The addition of jaggery helps balance the seed\'s heat and acidity, and stabilizes the oil while enhancing its nutritional profile. High in antioxidants like sesamol and sesamolin, and rich in calcium, it is excellent for traditional recipes, body massages, oil pulling, and overall immunity.',
    benefits: [
      'Loaded with Sesamol & Sesamolin Antioxidants',
      'Crushed with Palm Jaggery for Balance',
      'Excellent for Oil Pulling & Body Massage',
      'Aids in Blood Pressure Management'
    ],
    extractionMethod: 'Extracted by crushing black sesame seeds together with organic palm jaggery in traditional wooden ghani mills.',
    category: 'Sesame Oil',
    images: ['sesame_oil_1', 'sesame_oil_2'],
    sizes: [
      { volume: '500ml', priceMultiplier: 0.6 },
      { volume: '1L', priceMultiplier: 1.0 },
      { volume: '5L', priceMultiplier: 4.5 }
    ],
    stock: 35,
  },
];

module.exports = { users, products };
