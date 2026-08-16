// Mock Data for YatraSaathi

export const initialItinerary = {
  "Day 1": [
    {
      id: "itinerary-1",
      time: "08:30 AM",
      title: "Hidden Waterfall Trail",
      category: "Nature Experience",
      description: "A scenic hike through dense forest trails leading to a secluded, less-crowded waterfall. Guide-escorted and pristine.",
      price: 200,
      localImpact: 150,
      safety: "Good",
      safetyScore: 92,
      crowdLevel: "Low",
      image: "/images/experiences/hidden-waterfall.jpg",
      weatherSensitive: true
    },
    {
      id: "itinerary-2",
      time: "11:30 AM",
      title: "Heritage Walk with Local Guide",
      category: "Verified Guide",
      description: "Walk through history with Ravi Kumar. Explore local heritage, architecture, and untold historical legends.",
      price: 800,
      localImpact: 700,
      safety: "Good",
      safetyScore: 95,
      crowdLevel: "Low",
      rating: 4.8,
      guideName: "Ravi Kumar",
      image: "/images/guides/ravi.jpg",
      weatherSensitive: false
    },
    {
      id: "itinerary-3",
      time: "01:30 PM",
      title: "Local Cuisine Experience",
      category: "Local Restaurant",
      description: "Authentic Kodava lunch featuring signature Pandi Curry, Akki Roti, and traditional spices at Coorg Traditional Kitchen.",
      price: 450,
      localImpact: 400,
      safety: "Excellent",
      safetyScore: 98,
      crowdLevel: "Medium",
      image: "/images/food/coorg-local-cuisine.jpg",
      weatherSensitive: false
    },
    {
      id: "itinerary-4",
      time: "04:00 PM",
      title: "Village Craft Experience",
      category: "Local Artisan",
      description: "Handicrafts workshop. Learn traditional bamboo basket weaving and support tribal artisan families directly.",
      price: 300,
      localImpact: 280,
      safety: "Good",
      safetyScore: 94,
      crowdLevel: "Low",
      image: "/images/experiences/basket-weaving.jpg",
      weatherSensitive: false
    }
  ],
  "Day 2": [
    {
      id: "itinerary-5",
      time: "09:00 AM",
      title: "Coffee Plantation Tour",
      category: "Local Experience",
      description: "Walk through organic estate trails. Experience bean-to-cup coffee processing with local family farmers.",
      price: 500,
      localImpact: 450,
      safety: "Good",
      safetyScore: 93,
      crowdLevel: "Low",
      image: "/images/experiences/coffee-plantation.jpg",
      weatherSensitive: true
    },
    {
      id: "itinerary-6",
      time: "01:00 PM",
      title: "Raja's Seat Sunset Point",
      category: "Nature View",
      description: "Commanding views of misty hills, green valleys, and beautiful seasonal flower fields.",
      price: 50,
      localImpact: 30,
      safety: "Good",
      safetyScore: 90,
      crowdLevel: "Medium",
      image: "/images/experiences/scenic-viewpoint.jpg",
      weatherSensitive: true
    }
  ],
  "Day 3": [
    {
      id: "itinerary-7",
      time: "10:00 AM",
      title: "Namdroling Monastery (Golden Temple)",
      category: "Heritage",
      description: "The largest teaching center of the Nyingma lineage of Tibetan Buddhism. Peaceful atmosphere and magnificent artwork.",
      price: 100,
      localImpact: 80,
      safety: "Excellent",
      safetyScore: 96,
      crowdLevel: "High",
      image: "/images/experiences/monastery.jpg",
      weatherSensitive: false
    },
    {
      id: "itinerary-8",
      time: "02:00 PM",
      title: "Dubare Elephant Camp",
      category: "Adventure",
      description: "Observe Asian elephants, learn about conservation, and watch them bathe. Managed by forest department.",
      price: 250,
      localImpact: 180,
      safety: "Good",
      safetyScore: 88,
      crowdLevel: "High",
      image: "/images/destinations/wayanad.jpg",
      weatherSensitive: true
    }
  ]
};

// Replanned Itinerary for Day 1 on weather alert (rainfall)
export const replannedItinerary = {
  original: {
    time: "08:30 AM",
    title: "Hidden Waterfall Trail",
    category: "Nature Experience",
    status: "Cancelled",
    reason: "Unsafe due to heavy rainfall warnings & slippery trails",
    price: 200,
    localImpact: 150,
    image: "/images/experiences/hidden-waterfall.jpg"
  },
  replacement: {
    time: "08:30 AM",
    title: "Coorg Cultural Experience",
    category: "Heritage Experience",
    status: "Weather-safe & Indoor",
    description: "Indoor traditional folk dance, museum visit and tribal folklore display. Safe from heavy rains, located 2.4 km away.",
    price: 600,
    localImpact: 550,
    safety: "Excellent",
    safetyScore: 97,
    crowdLevel: "Low",
    image: "/images/experiences/spice-farm.jpg"
  },
  recommendations: {
    restaurant: {
      name: "Coorg Traditional Kitchen",
      distance: "1.8 km",
      rating: 4.7,
      tag: "Indoor seating available"
    },
    guide: {
      name: "Ravi Kumar (Heritage Guide)",
      status: "Available today",
      price: "₹800"
    },
    transport: {
      name: "Coorg Jeep Services (3 seats)",
      status: "Available immediately",
      price: "₹350/person"
    }
  }
};

// Verified Local Guides
export const mockGuides = [
  {
    id: "guide-1",
    name: "Ravi Kumar",
    specialty: "Heritage & Culture Specialist",
    rating: 4.8,
    reviews: 120,
    languages: ["Kannada", "English"],
    price: 800,
    duration: "4 hours",
    distance: "1.2 km away",
    available: true,
    image: "/images/guides/ravi.jpg"
  },
  {
    id: "guide-2",
    name: "Meena Shetty",
    specialty: "Nature & Bird Watching Guide",
    rating: 4.9,
    reviews: 94,
    languages: ["Kannada", "English", "Hindi"],
    price: 1000,
    duration: "4 hours",
    distance: "2.1 km away",
    available: true,
    image: "/images/guides/meena.jpg"
  },
  {
    id: "guide-3",
    name: "Arjun P.",
    specialty: "Adventure & Trekking Expert",
    rating: 4.7,
    reviews: 64,
    languages: ["Kannada", "English", "Tamil"],
    price: 1200,
    duration: "6 hours",
    distance: "2.0 km away",
    available: false,
    image: "/images/guides/arjun.jpg"
  }
];

// Idle-Capacity Local Transport
export const mockTransport = [
  {
    id: "transport-1",
    provider: "Coorg Jeep Services",
    type: "Jeep",
    seats: 3,
    route: "Madikeri → Abbey Falls → Dubare",
    time: "2 PM – 6 PM",
    price: 350,
    image: "/images/transport/jeep.jpg"
  },
  {
    id: "transport-2",
    provider: "Auto Connect Coorg",
    type: "Auto Rickshaw",
    seats: 2,
    route: "Madikeri Town → Talacauvery",
    time: "Immediate pickup",
    price: 250,
    image: "/images/transport/auto.jpg"
  }
];

// Local Experiences Marketplace
export const mockExperiences = [
  {
    id: "exp-1",
    title: "Coffee Plantation Tour & Tasting",
    provider: "Ananda Estate Farms",
    price: 500,
    rating: 4.9,
    localImpact: 450,
    image: "/images/experiences/coffee-plantation.jpg"
  },
  {
    id: "exp-2",
    title: "Traditional Kodava Cooking Session",
    provider: "Aunt Amma's Kitchen",
    price: 800,
    rating: 4.8,
    localImpact: 750,
    image: "/images/how-it-works/step4.jpg"
  },
  {
    id: "exp-3",
    title: "Handicrafts & Basket Weaving Workshop",
    provider: "Nalknad Tribal Council",
    price: 450,
    rating: 4.7,
    localImpact: 420,
    image: "/images/experiences/basket-weaving.jpg"
  },
  {
    id: "exp-4",
    title: "Village Culture & Storytelling Walk",
    provider: "Madikeri Youth Collective",
    price: 300,
    rating: 4.6,
    localImpact: 280,
    image: "/images/experiences/spice-farm.jpg"
  }
];

// Structured Local Places database (Section 16)
export const localPlaces = [
  {
    id: "place-1",
    name: "Hidden Waterfall Trail",
    category: "Hidden Gems",
    latitude: 12.4510,
    longitude: 75.7180,
    rating: 4.8,
    price: 200,
    description: "A secluded hike leading to a pristine jungle waterfall away from crowds.",
    crowdLevel: "Low",
    sustainabilityScore: 92,
    localImpact: 150,
    available: true,
    interests: ["Nature", "Adventure"],
    image: "/images/experiences/hidden-waterfall.jpg"
  },
  {
    id: "place-2",
    name: "Organic Coffee Plantation Tour",
    category: "Local Experiences",
    latitude: 12.4110,
    longitude: 75.7520,
    rating: 4.9,
    price: 500,
    description: "Learn bean-to-cup secrets directly from family coffee farmers.",
    crowdLevel: "Low",
    sustainabilityScore: 95,
    localImpact: 450,
    available: true,
    interests: ["Nature", "Food"],
    image: "/images/experiences/coffee-plantation.jpg"
  },
  {
    id: "place-3",
    name: "Nalknad Tribal Basket Weaving",
    category: "Culture",
    latitude: 12.3920,
    longitude: 75.7830,
    rating: 4.7,
    price: 300,
    description: "Hands-on basket weaving workshop directly supporting tribal families.",
    crowdLevel: "Low",
    sustainabilityScore: 94,
    localImpact: 280,
    available: true,
    interests: ["Culture", "Heritage"],
    image: "/images/experiences/basket-weaving.jpg"
  },
  {
    id: "place-4",
    name: "Traditional Coorg Kitchen (Pandi Curry)",
    category: "Food",
    latitude: 12.4260,
    longitude: 75.7410,
    rating: 4.8,
    price: 450,
    description: "Authentic Kodava wood-fired specialties using farm-sourced ingredients.",
    crowdLevel: "Medium",
    sustainabilityScore: 88,
    localImpact: 400,
    available: true,
    interests: ["Food"],
    image: "/images/food/coorg-local-cuisine.jpg"
  },
  {
    id: "place-5",
    name: "Misty Valley Secret Viewpoint",
    category: "Hidden Gems",
    latitude: 12.4640,
    longitude: 75.7050,
    rating: 4.6,
    price: 0,
    description: "Breathtaking scenic overlook of the Western Ghats without crowded park gates.",
    crowdLevel: "Low",
    sustainabilityScore: 90,
    localImpact: 0,
    available: true,
    interests: ["Nature"],
    image: "/images/experiences/scenic-viewpoint.jpg"
  },
  {
    id: "place-6",
    name: "Organic Spice & Vanilla Farm Tour",
    category: "Local Experiences",
    latitude: 12.4010,
    longitude: 75.7290,
    rating: 4.7,
    price: 300,
    description: "Explore cardamom, vanilla, and pepper trails with guide-owner.",
    crowdLevel: "Low",
    sustainabilityScore: 92,
    localImpact: 250,
    available: true,
    interests: ["Nature", "Food"],
    image: "/images/experiences/spice-farm.jpg"
  },
  {
    id: "place-7",
    name: "Namdroling Monastic Heritage Walk",
    category: "Culture",
    latitude: 12.4310,
    longitude: 75.7640,
    rating: 4.7,
    price: 600,
    description: "Explore peaceful teachings, mural art, and prayer wheels with a native guide.",
    crowdLevel: "Medium",
    sustainabilityScore: 96,
    localImpact: 550,
    available: true,
    interests: ["Culture", "Heritage"],
    image: "/images/experiences/monastery.jpg"
  }
];

// Distance calculation utility (Haversine formula)
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const d = R * c;
  return parseFloat(d.toFixed(1));
}

// Assistant Contextual Responses (Section 9)
export const getAssistantResponse = (messageText, context = {}) => {
  const normalized = messageText.toLowerCase();
  
  // Default fallbacks for coordinates (Madikeri center)
  const userLat = context.latitude || 12.4244;
  const userLon = context.longitude || 75.7382;

  // Function to attach current calculated distance and actions to places
  const getAugmentedPlaces = () => {
    return localPlaces.map(p => ({
      ...p,
      distance: calculateDistance(userLat, userLon, p.latitude, p.longitude)
    }));
  };

  if (normalized.includes("3 hours") || normalized.includes("hours left") || normalized.includes("can i do now")) {
    const places = getAugmentedPlaces().filter(p => p.price <= 500);
    // Sort by distance
    places.sort((a, b) => a.distance - b.distance);
    const bestPlace = places[0];

    return {
      text: `Based on your remaining time (3 hours), a budget of ₹500, and your location in Coorg, I highly recommend visiting ${bestPlace.name}. It is only ${bestPlace.distance} km away, costs ₹${bestPlace.price}, and supports host families directly.`,
      recommendations: [bestPlace]
    };
  }
  
  if (normalized.includes("less crowded") || normalized.includes("quiet") || normalized.includes("crowd")) {
    const quietPlaces = getAugmentedPlaces().filter(p => p.crowdLevel === "Low");
    quietPlaces.sort((a, b) => a.distance - b.distance);

    return {
      text: "If you want to skip crowded spots, here are the closest low-density local spots near you. They support local caretakers and have low footfall today:",
      recommendations: quietPlaces.slice(0, 2)
    };
  }

  if (normalized.includes("local food") || normalized.includes("eat") || normalized.includes("cuisine")) {
    const foodSpot = getAugmentedPlaces().find(p => p.category === "Food");
    return {
      text: `You should visit the ${foodSpot.name}. Located ${foodSpot.distance} km away, they serve Kodava wood-fired specialties using farm-sourced organic ingredients.`,
      recommendations: [foodSpot]
    };
  }

  if (normalized.includes("guide") || normalized.includes("kannada")) {
    const guideSpot = getAugmentedPlaces().find(p => p.id === "place-7"); // Monastic Heritage Walk has native guide
    return {
      text: "Ravi Kumar is a verified Heritage Guide fluent in Kannada and English. You can also take the Namdroling Monastic Heritage Walk with a native guide. Here is the details:",
      recommendations: [guideSpot]
    };
  }

  if (normalized.includes("hidden gem") || normalized.includes("gem")) {
    const gems = getAugmentedPlaces().filter(p => p.category === "Hidden Gems");
    gems.sort((a, b) => a.distance - b.distance);
    return {
      text: "Here are some pristine local viewpoints and waterfalls that aren't listed in commercial travel guides:",
      recommendations: gems.slice(0, 2)
    };
  }

  if (normalized.includes("under ₹500") || normalized.includes("500") || normalized.includes("cheap")) {
    const budgetSpots = getAugmentedPlaces().filter(p => p.price <= 500);
    budgetSpots.sort((a, b) => b.rating - a.rating);
    return {
      text: "Here are top-rated local activities in Coorg that cost under ₹500:",
      recommendations: budgetSpots.slice(0, 2)
    };
  }

  if (normalized.includes("within 5 km") || normalized.includes("5 km") || normalized.includes("nearby")) {
    const nearSpots = getAugmentedPlaces().filter(p => p.distance <= 5.0);
    nearSpots.sort((a, b) => a.distance - b.distance);
    return {
      text: "Here are highly rated local experiences and landmarks within 5 km of your location:",
      recommendations: nearSpots.slice(0, 3)
    };
  }

  // Fallback general recommendations (nearest 2)
  const defaultRecs = getAugmentedPlaces();
  defaultRecs.sort((a, b) => a.distance - b.distance);

  return {
    text: "I'm Saathi, your travel companion. I coordinate custom suggestions using your location, interests, and budget to support authentic local experiences.",
    recommendations: defaultRecs.slice(0, 2)
  };
};
