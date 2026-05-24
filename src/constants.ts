/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Guide, TravelPackage } from './types';

export const MOCK_GUIDES: Guide[] = [
  {
    id: 'g1',
    name: 'Aarav Sharma',
    city: 'Delhi',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1000',
    bio: 'Certified historian with 6 years of experience uncovering the hidden layers of Delhi. Specializing in Mughal architecture and the partition history of 1947.',
    languages: ['English', 'Hindi', 'French'],
    experienceYears: 6,
    hourlyRate: 1250, // ~$15
    dailyRate: 7500, // ~$90
    rating: 4.9,
    reviewsCount: 124,
    verified: true,
    reviews: [
      { id: 'rev1', userName: 'Emma W.', comment: 'Incredible depth of knowledge. Aarav made Old Delhi feel safe and fascinating.', rating: 5, date: 'Mar 15, 2026' }
    ]
  },
  {
    id: 'g2',
    name: 'Meera Iyer',
    city: 'Varanasi',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1000',
    bio: 'Born and raised on the banks of the Ganges. I share the spiritual pulse of Kashi through walks and evening rituals.',
    languages: ['English', 'Hindi', 'Spanish'],
    experienceYears: 8,
    hourlyRate: 1500,
    dailyRate: 9100,
    rating: 4.8,
    reviewsCount: 96,
    verified: true
  },
  {
    id: 'g3',
    name: 'Kabir Rathore',
    city: 'Jaipur',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1000',
    bio: 'I bring the stories of Rajput loyalty and royal splendor to life. Expert in fort history and gemstone heritage.',
    languages: ['English', 'Hindi', 'German'],
    experienceYears: 5,
    hourlyRate: 1350,
    dailyRate: 7900,
    rating: 4.7,
    reviewsCount: 112,
    verified: true
  },
  {
    id: 'g4',
    name: 'Nisha Menon',
    city: 'Kochi',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000',
    bio: 'A spice and coffee expert. I lead slow walks through Fort Kochi, exploring the Dutch, Portuguese, and Jewish history.',
    languages: ['English', 'Hindi'],
    experienceYears: 7,
    hourlyRate: 1200,
    dailyRate: 7000,
    rating: 4.9,
    reviewsCount: 145,
    verified: true
  }
];

export const MOCK_PACKAGES: TravelPackage[] = [
  {
    id: 'p1',
    title: 'Golden Triangle Starter',
    description: 'The definitive introduction to India’s imperial history and vibrant culture. From the chaotic charm of Old Delhi to the ivory-white splendor of the Taj Mahal and the pink-hued forts of Jaipur.',
    city: 'Delhi, Agra, Jaipur',
    price: 41500, // Roughly $499
    durationDays: 5,
    image: 'https://images.unsplash.com/photo-1524492707947-2f85a64b67ad?auto=format&fit=crop&q=80&w=2000',
    highlights: ['Airport Pickup', 'English Speaking Guide', 'Taj Mahal Sunrise', 'Amber Fort Tour', 'Old Delhi Food Walk'],
    includes: ['Airport Pickup & Drop', 'Stay in Heritage Hotels', 'Breakfast & Dinner', 'Private AC Transport', 'Monument Entry Fees', 'Verified Local Guide'],
    itinerary: [
      { day: 1, title: 'Arrival in Delhi', description: 'Met at the airport with a private sign-board and transferred to your boutique hotel. Afternoon walk in Old Delhi.', activities: ['Airport Pickup', 'Spice Market Tour'] },
      { day: 2, title: 'Icons of Delhi', description: 'Explore the grand architecture of New Delhi including Qutub Minar and Humayun’s Tomb.', activities: ['Rickshaw Ride', 'Lutyens Delhi tour'] },
      { day: 3, title: 'The Taj Narrative', description: 'Early drive to Agra. Witness the Taj Mahal at sunset - a truly spiritual experience.', activities: ['Taj Mahal Entry', 'Agra Fort'] },
      { day: 4, title: 'Pink City Majesty', description: 'Drive to Jaipur. Explore Hawa Mahal and the bustling local bazaars of Johari Bazar.', activities: ['Jewelry Market Visit', 'Local Dinner'] },
      { day: 5, title: 'Forts & Departure', description: 'Visit Amber Fort. Afternoon transfer back to Delhi airport for your final drop.', activities: ['Fort Tour', 'Airport Drop'] }
    ]
  },
  {
    id: 'p2',
    title: 'Delhi Layover Explorer',
    description: 'Perfect for travelers with a short stay. We handle your transit, luggage, and show you the soul of the capital in a day.',
    city: 'Delhi',
    price: 7400, // Roughly $89
    durationDays: 1,
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&q=80&w=2000',
    highlights: ['Airport Pickup/Drop', 'Street Food Walk', 'Humayun’s Tomb', 'Qutub Minar'],
    includes: ['Airport Transfers', 'Local Storyteller', 'All Entrance Fees', 'Lunch with a Local Family'],
    itinerary: [{ day: 1, title: 'Curated Delhi', description: 'Maximize your layover with a professional guide and private car.', activities: ['Pick-up', 'Monument Tour', 'Lunch', 'Airport Drop'] }]
  },
  {
    id: 'p3',
    title: 'Spiritual India Experience',
    description: 'Dive into the mystical atmosphere of Varanasi. Witness ancient rituals on the banks of the Ganges.',
    city: 'Varanasi',
    price: 29000, // Roughly $349
    durationDays: 4,
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80&w=2000',
    highlights: ['Ganga Aarti', 'Sunrise Boat Ride', 'Temple Walk', 'Sarnath Visit'],
    includes: ['Airport Pickup', 'Stay at Ghats', 'Vegetarian Meals', 'Yoga Sessions'],
    itinerary: [{ day: 1, title: 'Spirit of Kashi', description: 'Arrival and evening Aarti ceremony.', activities: ['Boat Ride', 'Evening Aarti'] }]
  },
  {
    id: 'p4',
    title: 'Royal Rajasthan Escape',
    description: 'A journey through the iconic blue and gold cities of the Thar desert.',
    city: 'Jaipur, Jodhpur, Udaipur',
    price: 58000, // $699
    durationDays: 6,
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&q=80&w=2000',
    highlights: ['Heritage Stays', 'Desert Forts', 'Private Transport', 'Folk Music Dinner'],
    includes: ['Palace Hotels', 'Royal Dining', 'Photography Guide', 'Inter-city Cab'],
    itinerary: []
  },
  {
    id: 'p5',
    title: 'Kerala Slow Travel',
    description: 'Unwind in the backwaters and misty tea plantations of God’s Own Country.',
    city: 'Kochi, Munnar, Alleppey',
    price: 49500, // $599
    durationDays: 5,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=2000',
    highlights: ['Tea Plantation Walk', 'Houseboat Stay', 'Private Cab', 'Ayurvedic Massage'],
    includes: ['Houseboat Stay', 'Local Meals', 'Pick-up from COK airport', 'Spice Garden entry'],
    itinerary: []
  },
  {
    id: 'p6',
    title: 'Adventure & Yoga India',
    description: 'Wellness meets white water in the foothills of the Himalayas.',
    city: 'Rishikesh',
    price: 24800, // $299
    durationDays: 4,
    image: 'https://images.unsplash.com/photo-1545208393-2160295ef69e?auto=format&fit=crop&q=80&w=2000',
    highlights: ['Daily Yoga', 'Ganga Aarti', 'Rafting Optional', 'Mountain Treks'],
    includes: ['Yoga Instructor', 'Organic Meals', 'Airport Transfer from DED', 'Ashram Stay'],
    itinerary: []
  },
  {
    id: 'p7',
    title: 'Mumbai Food & Culture',
    description: 'From colonial architecture to the bustle of the local trains and the soul of street food.',
    city: 'Mumbai',
    price: 16500, // $199
    durationDays: 2,
    image: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&q=80&w=2000',
    highlights: ['Street Food Walk', 'Dharavi Insight', 'Local Train Experience', 'Colonial Heritage'],
    includes: ['Boutique Stay', 'Airport Pickup', 'Local Storyteller', 'All Transport'],
    itinerary: []
  },
  {
    id: 'p8',
    title: 'Goa Easy Escape',
    description: 'A blend of Portuguese heritage and sun-soaked relaxation.',
    city: 'Goa',
    price: 33000, // $399
    durationDays: 4,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=2000',
    highlights: ['Beach Stay', 'North Goa Tour', 'Spice Plantation', 'Sunset Dinner'],
    includes: ['Airport Pickup', 'Beach Resort', 'Breakfast', 'Private Car'],
    itinerary: []
  }
];
