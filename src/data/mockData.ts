export const communities = [
  { id: '1', name: 'Prestige Lakeside Habitat', location: 'Varthur, Bangalore' },
  { id: '2', name: 'Sobha City', location: 'Thanisandra, Bangalore' },
  { id: '3', name: 'Brigade Meadows', location: 'Kanakapura Road, Bangalore' },
  { id: '4', name: 'Purva Venezia', location: 'Yelahanka, Bangalore' },
  { id: '5', name: 'Mantri Espana', location: 'Bellandur, Bangalore' }
];

export const categories = [
  { id: 'electronics', name: 'Electronics', icon: 'Monitor' },
  { id: 'home-garden', name: 'Home & Garden', icon: 'Home' },
  { id: 'party-supplies', name: 'Party Supplies', icon: 'PartyPopper' },
  { id: 'travel-gear', name: 'Travel Gear', icon: 'Luggage' },
  { id: 'sports', name: 'Sports Equipment', icon: 'Dumbbell' },
  { id: 'tools', name: 'Tools', icon: 'Wrench' }
];

export const users = [
  {
    id: '1',
    phone: '+919876543210',
    name: 'Rajesh Kumar',
    email: 'rajesh.k@email.com',
    bio: 'Tech enthusiast and photographer',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    communityId: '1',
    rating: 4.8,
    reviewCount: 45,
    verifications: {
      phone: true,
      aadhaar: true,
      community: true
    }
  },
  {
    id: '2',
    phone: '+919876543211',
    name: 'Priya Sharma',
    email: 'priya.s@email.com',
    bio: 'Love hosting parties and events',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    communityId: '1',
    rating: 4.9,
    reviewCount: 62,
    verifications: {
      phone: true,
      aadhaar: true,
      community: true
    }
  },
  {
    id: '3',
    phone: '+919876543212',
    name: 'Amit Patel',
    email: 'amit.p@email.com',
    bio: 'Outdoor adventure lover',
    avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200',
    communityId: '2',
    rating: 4.7,
    reviewCount: 38,
    verifications: {
      phone: true,
      aadhaar: true,
      community: true
    }
  }
];

export const items = [
  {
    id: '1',
    title: 'Canon EOS 90D DSLR Camera with 2 Lenses',
    description: 'Professional DSLR camera with 18-55mm and 55-250mm lenses. Perfect for photography enthusiasts. Includes battery, charger, memory card, and camera bag.',
    category: 'electronics',
    ownerId: '1',
    pricePerDay: 1200,
    approximateValue: 85000,
    securityDeposit: 10000,
    images: [
      'https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    rating: 4.9,
    reviewCount: 23,
    status: 'active',
    unavailableDates: ['2025-10-25', '2025-10-26', '2025-11-05']
  },
  {
    id: '2',
    title: 'Camping Tent - 4 Person Capacity',
    description: '4-person waterproof camping tent with easy setup. Includes stakes, rainfly, and carrying bag. Great for weekend getaways.',
    category: 'travel-gear',
    ownerId: '3',
    pricePerDay: 500,
    approximateValue: 12000,
    securityDeposit: 2000,
    images: [
      'https://images.pexels.com/photos/699558/pexels-photo-699558.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    rating: 4.7,
    reviewCount: 18,
    status: 'active',
    unavailableDates: []
  },
  {
    id: '3',
    title: 'Professional DJ Controller & Speakers',
    description: 'Complete DJ setup with Pioneer controller and JBL speakers. Perfect for house parties and events. Includes all cables and microphone.',
    category: 'party-supplies',
    ownerId: '2',
    pricePerDay: 2500,
    approximateValue: 95000,
    securityDeposit: 15000,
    images: [
      'https://images.pexels.com/photos/744320/pexels-photo-744320.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    rating: 5.0,
    reviewCount: 31,
    status: 'active',
    unavailableDates: ['2025-10-28', '2025-10-29', '2025-10-30']
  },
  {
    id: '4',
    title: 'DJI Mavic Air 2 Drone',
    description: '4K camera drone with 34-minute flight time. Includes 3 batteries, controller, carrying case. Perfect for aerial photography.',
    category: 'electronics',
    ownerId: '1',
    pricePerDay: 1500,
    approximateValue: 75000,
    securityDeposit: 12000,
    images: [
      'https://images.pexels.com/photos/1483130/pexels-photo-1483130.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2876511/pexels-photo-2876511.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    rating: 4.8,
    reviewCount: 15,
    status: 'active',
    unavailableDates: []
  },
  {
    id: '5',
    title: 'Ladder - 20 Feet Aluminum Extension',
    description: 'Heavy-duty aluminum extension ladder. Safe and sturdy for home repairs and painting.',
    category: 'tools',
    ownerId: '3',
    pricePerDay: 300,
    approximateValue: 8000,
    securityDeposit: 1500,
    images: [
      'https://images.pexels.com/photos/5691607/pexels-photo-5691607.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    rating: 4.6,
    reviewCount: 12,
    status: 'active',
    unavailableDates: []
  },
  {
    id: '6',
    title: 'Projector & 100" Screen',
    description: 'Full HD projector with portable projection screen. Perfect for movie nights and presentations.',
    category: 'electronics',
    ownerId: '2',
    pricePerDay: 800,
    approximateValue: 35000,
    securityDeposit: 5000,
    images: [
      'https://images.pexels.com/photos/2235130/pexels-photo-2235130.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    rating: 4.7,
    reviewCount: 20,
    status: 'active',
    unavailableDates: ['2025-10-27']
  }
];

export const bookings = [
  {
    id: '1',
    itemId: '1',
    renterId: '2',
    ownerId: '1',
    startDate: '2025-10-20',
    endDate: '2025-10-22',
    status: 'completed',
    totalAmount: 3600,
    rentalFee: 3600,
    serviceFee: 360,
    securityDeposit: 10000,
    pickupConfirmed: true,
    returnConfirmed: true,
    renterReview: {
      rating: 5,
      comment: 'Amazing camera! Rajesh was very helpful and the equipment was in perfect condition.'
    }
  },
  {
    id: '2',
    itemId: '3',
    renterId: '1',
    ownerId: '2',
    startDate: '2025-10-28',
    endDate: '2025-10-30',
    status: 'confirmed',
    totalAmount: 7500,
    rentalFee: 7500,
    serviceFee: 750,
    securityDeposit: 15000,
    pickupConfirmed: false,
    returnConfirmed: false
  }
];

export const reviews = [
  {
    id: '1',
    bookingId: '1',
    fromUserId: '2',
    toUserId: '1',
    rating: 5,
    comment: 'Amazing camera! Rajesh was very helpful and the equipment was in perfect condition.',
    createdAt: '2025-10-23'
  },
  {
    id: '2',
    bookingId: '1',
    fromUserId: '1',
    toUserId: '2',
    rating: 5,
    comment: 'Great renter! Took good care of the equipment and returned on time.',
    createdAt: '2025-10-23'
  }
];

export const messages = [
  {
    id: '1',
    bookingId: '2',
    senderId: '1',
    receiverId: '2',
    message: 'Hi Priya, excited to use the DJ setup for my party!',
    timestamp: '2025-10-19T10:30:00',
    read: true
  },
  {
    id: '2',
    bookingId: '2',
    senderId: '2',
    receiverId: '1',
    message: 'Great! The equipment is ready. What time would you like to pick it up?',
    timestamp: '2025-10-19T10:35:00',
    read: true
  },
  {
    id: '3',
    bookingId: '2',
    senderId: '1',
    receiverId: '2',
    message: 'How about 5 PM on the 28th?',
    timestamp: '2025-10-19T10:40:00',
    read: false
  }
];
