import { Restaurant, RestaurantDetails, Review } from '@/types';

// Demo location: San Francisco, CA
export const DEMO_LOCATION = {
  lat: 37.7749,
  lng: -122.4194,
  address: 'San Francisco, CA, USA'
};

// Mock restaurant data
export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    place_id: 'demo_1',
    name: 'The Golden Dragon',
    rating: 4.8,
    user_ratings_total: 342,
    vicinity: '816 Washington St, San Francisco',
    geometry: {
      location: {
        lat: 37.7956,
        lng: -122.4068
      }
    },
    photos: [
      {
        photo_reference: 'demo_photo_1',
        height: 1600,
        width: 1200
      }
    ],
    types: ['chinese_restaurant', 'restaurant', 'food'],
    price_level: 2,
    opening_hours: {
      open_now: true
    },
    distance: 2.3
  },
  {
    place_id: 'demo_2',
    name: 'Mama\'s Italian Kitchen',
    rating: 4.7,
    user_ratings_total: 528,
    vicinity: '1701 Stockton St, San Francisco',
    geometry: {
      location: {
        lat: 37.8005,
        lng: -122.4102
      }
    },
    photos: [
      {
        photo_reference: 'demo_photo_2',
        height: 1600,
        width: 1200
      }
    ],
    types: ['italian_restaurant', 'restaurant', 'food'],
    price_level: 3,
    opening_hours: {
      open_now: true
    },
    distance: 2.9
  },
  {
    place_id: 'demo_3',
    name: 'Sushi Zen',
    rating: 4.6,
    user_ratings_total: 412,
    vicinity: '1234 Grant Ave, San Francisco',
    geometry: {
      location: {
        lat: 37.7985,
        lng: -122.4078
      }
    },
    photos: [
      {
        photo_reference: 'demo_photo_3',
        height: 1600,
        width: 1200
      }
    ],
    types: ['japanese_restaurant', 'sushi', 'restaurant'],
    price_level: 3,
    opening_hours: {
      open_now: false
    },
    distance: 2.7
  },
  {
    place_id: 'demo_4',
    name: 'The Burger Joint',
    rating: 4.5,
    user_ratings_total: 891,
    vicinity: '567 Market St, San Francisco',
    geometry: {
      location: {
        lat: 37.7899,
        lng: -122.4012
      }
    },
    photos: [
      {
        photo_reference: 'demo_photo_4',
        height: 1600,
        width: 1200
      }
    ],
    types: ['american_restaurant', 'restaurant', 'food'],
    price_level: 2,
    opening_hours: {
      open_now: true
    },
    distance: 1.8
  },
  {
    place_id: 'demo_5',
    name: 'Tandoori Palace',
    rating: 4.5,
    user_ratings_total: 267,
    vicinity: '890 Valencia St, San Francisco',
    geometry: {
      location: {
        lat: 37.7599,
        lng: -122.4213
      }
    },
    photos: [
      {
        photo_reference: 'demo_photo_5',
        height: 1600,
        width: 1200
      }
    ],
    types: ['indian_restaurant', 'restaurant', 'food'],
    price_level: 2,
    opening_hours: {
      open_now: true
    },
    distance: 1.7
  },
  {
    place_id: 'demo_6',
    name: 'La Taqueria',
    rating: 4.4,
    user_ratings_total: 1203,
    vicinity: '2889 Mission St, San Francisco',
    geometry: {
      location: {
        lat: 37.7525,
        lng: -122.4185
      }
    },
    photos: [
      {
        photo_reference: 'demo_photo_6',
        height: 1600,
        width: 1200
      }
    ],
    types: ['mexican_restaurant', 'restaurant', 'food'],
    price_level: 1,
    opening_hours: {
      open_now: true
    },
    distance: 2.5
  }
];

// Mock reviews by restaurant
export const MOCK_REVIEWS: Record<string, Review[]> = {
  demo_1: [
    {
      author_name: 'Sarah Chen',
      rating: 5,
      text: 'The Kung Pao Chicken here is absolutely amazing! The spice level is perfect and the chicken is so tender. Also tried their Egg Rolls which were crispy and delicious. The Fried Rice was fragrant and not too oily. Highly recommend the Peking Duck as well - it\'s their specialty!',
      time: 1699564800,
      relative_time_description: '2 weeks ago'
    },
    {
      author_name: 'Mike Rodriguez',
      rating: 5,
      text: 'Best Chinese food in the city! The Dumplings are handmade and you can taste the difference. Sweet and Sour Pork is fantastic - not too sweet. Their Hot and Sour Soup is the perfect starter. The Mongolian Beef is also excellent with great flavor.',
      time: 1699478400,
      relative_time_description: '3 weeks ago'
    },
    {
      author_name: 'Emily Watson',
      rating: 4,
      text: 'Really enjoyed the Chow Mein and Spring Rolls. The General Tso\'s Chicken was good but a bit too sweet for my taste. The portions are generous and the service was quick. Will definitely come back for the Wonton Soup!',
      time: 1699392000,
      relative_time_description: '1 month ago'
    },
    {
      author_name: 'David Kim',
      rating: 5,
      text: 'The Ma Po Tofu is absolutely incredible - authentic and spicy! Also had their Szechuan Beef which was perfect. The Green Beans with garlic are a must-try side dish. This is my go-to spot for Chinese food.',
      time: 1699305600,
      relative_time_description: '1 month ago'
    }
  ],
  demo_2: [
    {
      author_name: 'Jennifer Lopez',
      rating: 5,
      text: 'The Margherita Pizza here is perfection! The crust is thin and crispy, and the San Marzano tomatoes make all the difference. Also tried the Carbonara Pasta - creamy and authentic. The Tiramisu for dessert was heavenly!',
      time: 1699564800,
      relative_time_description: '2 weeks ago'
    },
    {
      author_name: 'Anthony Russo',
      rating: 5,
      text: 'As an Italian, I can say this is the real deal! The Lasagna is just like nonna used to make. Their Fettuccine Alfredo is rich and creamy. Don\'t miss the Bruschetta appetizer - simple but perfect. The Panna Cotta is also amazing!',
      time: 1699478400,
      relative_time_description: '3 weeks ago'
    },
    {
      author_name: 'Maria Garcia',
      rating: 5,
      text: 'Best Italian restaurant in SF! The Risotto is cooked perfectly, creamy and flavorful. Had the Osso Buco which was fall-off-the-bone tender. The Caprese Salad is fresh and delicious. Highly recommend their homemade Gnocchi!',
      time: 1699392000,
      relative_time_description: '1 month ago'
    },
    {
      author_name: 'Robert Taylor',
      rating: 4,
      text: 'Great atmosphere and excellent food. The Spaghetti Bolognese is hearty and delicious. Tried their Chicken Parmesan which was very good. The Garlic Bread is a must-have starter. Would give 5 stars but service was a bit slow.',
      time: 1699305600,
      relative_time_description: '1 month ago'
    }
  ],
  demo_3: [
    {
      author_name: 'Kenji Tanaka',
      rating: 5,
      text: 'Authentic Japanese sushi! The Omakase is outstanding - every piece is fresh and perfectly prepared. The Toro Sushi melts in your mouth. Also tried the Salmon Sashimi and Yellowtail Roll. The Miso Soup is traditional and delicious.',
      time: 1699564800,
      relative_time_description: '2 weeks ago'
    },
    {
      author_name: 'Lisa Anderson',
      rating: 5,
      text: 'The best sushi I\'ve ever had! The Spicy Tuna Roll is incredible, and the Dragon Roll is beautifully presented. Their Tempura is light and crispy. Don\'t skip the Edamame - perfectly salted. The Green Tea Ice Cream is the perfect ending.',
      time: 1699478400,
      relative_time_description: '3 weeks ago'
    },
    {
      author_name: 'James Park',
      rating: 4,
      text: 'Very fresh fish and skilled chefs. Had the California Roll, Philadelphia Roll, and some Nigiri. The Teriyaki Chicken was also good. Portions are reasonable. The Sake selection is impressive!',
      time: 1699392000,
      relative_time_description: '1 month ago'
    },
    {
      author_name: 'Michelle Nguyen',
      rating: 5,
      text: 'Amazing quality! The Chirashi Bowl is loaded with fresh fish. Their Unagi is perfectly grilled and seasoned. The Ramen is also surprisingly good here. Love the Rainbow Roll - so colorful and tasty!',
      time: 1699305600,
      relative_time_description: '1 month ago'
    }
  ],
  demo_4: [
    {
      author_name: 'Tom Williams',
      rating: 5,
      text: 'The Classic Cheeseburger is phenomenal! Perfectly cooked patty, fresh vegetables, and an amazing secret sauce. The Sweet Potato Fries are crispy and addictive. Also tried the BBQ Bacon Burger - incredible! Best burger in the city!',
      time: 1699564800,
      relative_time_description: '2 weeks ago'
    },
    {
      author_name: 'Amanda Stevens',
      rating: 5,
      text: 'Absolutely love this place! The Mushroom Swiss Burger is my favorite - so juicy and flavorful. Their Onion Rings are perfectly crispy. The Vanilla Milkshake is thick and creamy. Portion sizes are huge!',
      time: 1699478400,
      relative_time_description: '3 weeks ago'
    },
    {
      author_name: 'Chris Johnson',
      rating: 4,
      text: 'Great burgers and good atmosphere. Had the Jalapeño Burger which had a nice kick. The Regular Fries are crispy and well-seasoned. The Chicken Sandwich is also really good. Only complaint is it can get crowded.',
      time: 1699392000,
      relative_time_description: '1 month ago'
    },
    {
      author_name: 'Nicole Brown',
      rating: 5,
      text: 'Best burger joint ever! The Avocado Burger is fresh and delicious. Their Loaded Fries with cheese and bacon are amazing. The Veggie Burger is surprisingly good too. Don\'t miss the Chocolate Shake!',
      time: 1699305600,
      relative_time_description: '1 month ago'
    }
  ],
  demo_5: [
    {
      author_name: 'Raj Patel',
      rating: 5,
      text: 'Authentic Indian flavors! The Chicken Tikka Masala is creamy and perfectly spiced. Their Garlic Naan is fresh from the tandoor. Also had the Lamb Vindaloo which was excellent. The Samosas are crispy and flavorful!',
      time: 1699564800,
      relative_time_description: '2 weeks ago'
    },
    {
      author_name: 'Priya Sharma',
      rating: 5,
      text: 'Reminds me of home! The Butter Chicken is amazing - rich and creamy. Their Biryani is fragrant with perfect spices. Don\'t miss the Palak Paneer and the Mango Lassi. The Gulab Jamun for dessert is a must!',
      time: 1699478400,
      relative_time_description: '3 weeks ago'
    },
    {
      author_name: 'Kevin Martinez',
      rating: 5,
      text: 'My favorite Indian restaurant! The Tandoori Chicken is smoky and tender. Their Dal Makhani is comfort food at its finest. The Vegetable Korma is creamy and delicious. Love their Chicken Curry too!',
      time: 1699392000,
      relative_time_description: '1 month ago'
    },
    {
      author_name: 'Sandra Lee',
      rating: 4,
      text: 'Very good Indian food. The Rogan Josh was flavorful and the Aloo Gobi was perfectly cooked. Their Naan selection is great. The Raita is refreshing. Only issue was the wait time but worth it!',
      time: 1699305600,
      relative_time_description: '1 month ago'
    }
  ],
  demo_6: [
    {
      author_name: 'Carlos Hernandez',
      rating: 5,
      text: 'Best tacos in San Francisco! The Carne Asada Tacos are perfectly seasoned and the meat is so tender. Their Carnitas are crispy and flavorful. The Salsa Verde is amazing. Don\'t skip the Chips and Guacamole!',
      time: 1699564800,
      relative_time_description: '2 weeks ago'
    },
    {
      author_name: 'Jessica Martinez',
      rating: 4,
      text: 'Delicious authentic Mexican food! The Super Burrito is massive and filled with flavor. Their Al Pastor is my favorite - so juicy! The Quesadilla is cheesy and perfect. The Horchata is refreshing and not too sweet.',
      time: 1699478400,
      relative_time_description: '3 weeks ago'
    },
    {
      author_name: 'Daniel Gomez',
      rating: 5,
      text: 'Incredible tacos! The Chicken Tacos are simple but delicious. Their Beans and Rice are the perfect side. The Pozole soup is authentic and hearty. Love the homemade Tortillas - makes all the difference!',
      time: 1699392000,
      relative_time_description: '1 month ago'
    },
    {
      author_name: 'Sofia Rodriguez',
      rating: 5,
      text: 'My go-to taqueria! The Fish Tacos are crispy and fresh. Their Nachos are loaded with toppings. The Elote (Mexican street corn) is amazing. Also love their Churros for dessert - crispy and sweet!',
      time: 1699305600,
      relative_time_description: '1 month ago'
    }
  ]
};

// Mock restaurant details
export const MOCK_DETAILS: Record<string, RestaurantDetails> = {
  demo_1: {
    ...MOCK_RESTAURANTS[0],
    formatted_address: '816 Washington St, Chinatown, San Francisco, CA 94108, USA',
    formatted_phone_number: '(415) 555-0101',
    website: 'https://example.com/golden-dragon',
    opening_hours: {
      open_now: true,
      weekday_text: [
        'Monday: 11:00 AM – 10:00 PM',
        'Tuesday: 11:00 AM – 10:00 PM',
        'Wednesday: 11:00 AM – 10:00 PM',
        'Thursday: 11:00 AM – 10:00 PM',
        'Friday: 11:00 AM – 11:00 PM',
        'Saturday: 11:00 AM – 11:00 PM',
        'Sunday: 11:00 AM – 9:00 PM'
      ]
    }
  },
  demo_2: {
    ...MOCK_RESTAURANTS[1],
    formatted_address: '1701 Stockton St, North Beach, San Francisco, CA 94133, USA',
    formatted_phone_number: '(415) 555-0102',
    website: 'https://example.com/mamas-italian',
    opening_hours: {
      open_now: true,
      weekday_text: [
        'Monday: Closed',
        'Tuesday: 5:00 PM – 10:00 PM',
        'Wednesday: 5:00 PM – 10:00 PM',
        'Thursday: 5:00 PM – 10:00 PM',
        'Friday: 5:00 PM – 11:00 PM',
        'Saturday: 12:00 PM – 11:00 PM',
        'Sunday: 12:00 PM – 9:00 PM'
      ]
    }
  },
  demo_3: {
    ...MOCK_RESTAURANTS[2],
    formatted_address: '1234 Grant Ave, Chinatown, San Francisco, CA 94133, USA',
    formatted_phone_number: '(415) 555-0103',
    website: 'https://example.com/sushi-zen',
    opening_hours: {
      open_now: false,
      weekday_text: [
        'Monday: 5:30 PM – 10:00 PM',
        'Tuesday: 5:30 PM – 10:00 PM',
        'Wednesday: Closed',
        'Thursday: 5:30 PM – 10:00 PM',
        'Friday: 5:30 PM – 11:00 PM',
        'Saturday: 5:00 PM – 11:00 PM',
        'Sunday: 5:00 PM – 10:00 PM'
      ]
    }
  },
  demo_4: {
    ...MOCK_RESTAURANTS[3],
    formatted_address: '567 Market St, Financial District, San Francisco, CA 94105, USA',
    formatted_phone_number: '(415) 555-0104',
    website: 'https://example.com/burger-joint',
    opening_hours: {
      open_now: true,
      weekday_text: [
        'Monday: 11:00 AM – 9:00 PM',
        'Tuesday: 11:00 AM – 9:00 PM',
        'Wednesday: 11:00 AM – 9:00 PM',
        'Thursday: 11:00 AM – 9:00 PM',
        'Friday: 11:00 AM – 10:00 PM',
        'Saturday: 11:00 AM – 10:00 PM',
        'Sunday: 11:00 AM – 9:00 PM'
      ]
    }
  },
  demo_5: {
    ...MOCK_RESTAURANTS[4],
    formatted_address: '890 Valencia St, Mission District, San Francisco, CA 94110, USA',
    formatted_phone_number: '(415) 555-0105',
    website: 'https://example.com/tandoori-palace',
    opening_hours: {
      open_now: true,
      weekday_text: [
        'Monday: 11:30 AM – 2:30 PM, 5:00 PM – 10:00 PM',
        'Tuesday: 11:30 AM – 2:30 PM, 5:00 PM – 10:00 PM',
        'Wednesday: 11:30 AM – 2:30 PM, 5:00 PM – 10:00 PM',
        'Thursday: 11:30 AM – 2:30 PM, 5:00 PM – 10:00 PM',
        'Friday: 11:30 AM – 2:30 PM, 5:00 PM – 10:30 PM',
        'Saturday: 12:00 PM – 10:30 PM',
        'Sunday: 12:00 PM – 10:00 PM'
      ]
    }
  },
  demo_6: {
    ...MOCK_RESTAURANTS[5],
    formatted_address: '2889 Mission St, Mission District, San Francisco, CA 94110, USA',
    formatted_phone_number: '(415) 555-0106',
    opening_hours: {
      open_now: true,
      weekday_text: [
        'Monday: 11:00 AM – 9:00 PM',
        'Tuesday: 11:00 AM – 9:00 PM',
        'Wednesday: 11:00 AM – 9:00 PM',
        'Thursday: 11:00 AM – 9:00 PM',
        'Friday: 11:00 AM – 9:00 PM',
        'Saturday: 10:00 AM – 9:00 PM',
        'Sunday: 10:00 AM – 9:00 PM'
      ]
    }
  }
};
