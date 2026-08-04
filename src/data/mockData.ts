import { TempleTrip, PoojaSet, Booking, TempleDetail, UserProfile } from '../types';

export const INITIAL_TRIPS: TempleTrip[] = [
  {
    id: 'trip-1',
    templeName: 'Tirupati Tirumala Balaji VIP Darshan',
    city: 'Tirupati',
    state: 'Andhra Pradesh',
    category: 'Divya Desam',
    image: '/tirupati.jpg',
    gallery: [
      '/tirupati.jpg',
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=1200'
    ],
    pricePerSeat: 1850,
    departureTime: '04:00 AM',
    returnTime: '10:30 PM',
    pickupPoints: ['Chennai Central Railway Stn', 'Koyambedu CMBT Bus Stand', 'Tambaram Railway Station', 'Kanchipuram Bypass'],
    dropPoints: ['Tambaram', 'Koyambedu', 'Chennai Central'],
    vehicleType: 'AC Volvo B11R Multi-Axle Luxury',
    capacity: 25,
    availableSeats: 2,
    crowdLevel: 'High',
    description: 'One-day express pilgrimage to Sri Venkateswara Swamy Temple at Tirumala with guaranteed Special Entry Darshan pass, breakfast, Srivari Laddu Prasadam, and experienced guide.',
    darshanClosingTime: '08:00 PM',
    features: ['VIP Special Entry Pass Included', 'Pure Veg Breakfast & Lunch', 'Srivari Laddu Prasadam (2 Per Seat)', 'Experienced Spiritual Tour Guide', 'Clean AC Volvo Bus'],
    rating: 4.9,
    reviewCount: 1420
  },
  {
    id: 'trip-2',
    templeName: 'Madurai Meenakshi Amman & Alagar Kovil',
    city: 'Madurai',
    state: 'Tamil Nadu',
    category: 'Shakti Peeth',
    image: '/madurai.jpg',
    gallery: [
      '/madurai.jpg',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=1200'
    ],
    pricePerSeat: 1450,
    departureTime: '05:00 AM',
    returnTime: '09:00 PM',
    pickupPoints: ['Madurai Mattuthavani Bus Stand', 'Periyar Bus Stand', 'Madurai Junction Railway Stn'],
    dropPoints: ['Madurai Junction', 'Mattuthavani'],
    vehicleType: 'Mercedes Benz Sleeper/Seater Luxury Coach',
    capacity: 25,
    availableSeats: 18,
    crowdLevel: 'Medium',
    description: 'Immerse in the Dravidian architecture of Arulmigu Meenakshi Sundareshwarar Temple, visit the Golden Lotus Tank, Thirumalai Nayakar Palace, and Alagar Kovil Kallazhagar.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Architecture Walk', 'VIP Queue Token Assistance', 'Traditional Madurai Lunch Included', 'Footwear Care Service'],
    rating: 4.8,
    reviewCount: 980
  },
  {
    id: 'trip-3',
    templeName: 'Rameshwaram Ramanathaswamy & Dhanushkodi Tirthas',
    city: 'Rameshwaram',
    state: 'Tamil Nadu',
    category: 'Jyotirlinga',
    image: '/rameshwaram.jpg',
    pricePerSeat: 1950,
    departureTime: '03:30 AM',
    returnTime: '11:00 PM',
    pickupPoints: ['Madurai Junction', 'Ramnad Bus Stand', 'Rameshwaram Bus Stand'],
    dropPoints: ['Rameshwaram Stn', 'Madurai Junction'],
    vehicleType: 'AC Scania Metrolink Super Coach',
    capacity: 25,
    availableSeats: 6,
    crowdLevel: 'High',
    description: 'Sacred trip to one of the 12 Jyotirlingas. Includes holy bath in the 22 Holy Wells (Tirthas), Sphatika Linga Darshan, Pamban Bridge view, and Dhanushkodi Ram Setu point.',
    darshanClosingTime: '08:00 PM',
    features: ['22 Tirthas Holy Bath Guide', 'Sphatika Linga Early Morning Pass', '4x4 Jeep ride to Dhanushkodi', 'Sattvic South Indian Meals'],
    rating: 4.9,
    reviewCount: 2150
  },
  {
    id: 'trip-4',
    templeName: 'Tanjore Big Temple & Chidambaram Nataraja Express',
    city: 'Thanjavur & Chidambaram',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: '/tanjore.jpg',
    pricePerSeat: 1350,
    departureTime: '05:30 AM',
    returnTime: '09:30 PM',
    pickupPoints: ['Trichy Central Bus Stand', 'Tanjore New Bus Stand', 'Kumbakonam Railway Stn'],
    dropPoints: ['Tanjore', 'Trichy'],
    vehicleType: 'Force Traveller VIP 18-Seater',
    capacity: 25,
    availableSeats: 8,
    crowdLevel: 'Low',
    description: 'Explore UNESCO World Heritage Great Living Chola Temples: Brihadeeswarar Temple in Thanjavur and cosmic dancer Nataraja Temple at Chidambaram in one seamless day.',
    darshanClosingTime: '08:00 PM',
    features: ['UNESCO Heritage Historian Guide', 'Chidambaram Rahasya Special Pooja', 'Banana Leaf Traditional Meal', 'Comfortable Individual Reclining Seats'],
    rating: 4.7,
    reviewCount: 620
  },
  {
    id: 'trip-5',
    templeName: 'Palani Murugan Hill Temple Express',
    city: 'Palani',
    state: 'Tamil Nadu',
    category: 'Murugan Arupadai',
    image: '/palani.jpg',
    pricePerSeat: 1250,
    departureTime: '05:00 AM',
    returnTime: '08:30 PM',
    pickupPoints: ['Coimbatore Gandhipuram', 'Tiruppur New Bus Stand', 'Erode Junction'],
    dropPoints: ['Tiruppur', 'Coimbatore'],
    vehicleType: 'AC Volvo B9R Seater Coach',
    capacity: 25,
    availableSeats: 22,
    crowdLevel: 'Medium',
    description: 'Devotional trip to Arulmigu Dhandayuthapani Swamy Temple on Palani Hills. Includes Rope Car / Winch pre-booked tickets, Panchamirtham box, and Abhishekam darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Rope Car / Winch Ticket Included', 'Authentic Palani Panchamirtham Box', 'Special Darshan Line Token', 'Pure Veg Breakfast & Lunch'],
    rating: 4.8,
    reviewCount: 1100
  },
  {
    id: 'trip-6',
    templeName: 'Kanchipuram Silk & Sacred Temples Circuit',
    city: 'Kanchipuram',
    state: 'Tamil Nadu',
    category: 'Shakti Peeth',
    image: '/kanchipuram.jpg',
    pricePerSeat: 990,
    departureTime: '06:30 AM',
    returnTime: '07:30 PM',
    pickupPoints: ['Chennai Koyambedu', 'Guindy Kathipara', 'Tambaram Sanatorium'],
    dropPoints: ['Guindy', 'Koyambedu'],
    vehicleType: 'AC Executive Mini Luxury Bus',
    capacity: 25,
    availableSeats: 14,
    crowdLevel: 'Low',
    description: 'Visit Kamakshi Amman Temple, Ekambareswarar 3500-year-old Mango Tree Temple, Varadharaja Perumal Temple, and authentic Kanchi Silk Weavers Cooperative.',
    darshanClosingTime: '08:00 PM',
    features: ['5 Major Temples Covered', 'Authentic Silk Weavers Mill Visit', 'Filtered Drinking Water & Snacks', 'Spiritual Tour Escort'],
    rating: 4.8,
    reviewCount: 740
  },
  {
    id: 'trip-7',
    templeName: 'Srirangam Ranganathaswamy & Samayapuram Mariamman',
    city: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    category: 'Divya Desam',
    image: '/srirangam.jpg',
    pricePerSeat: 1200,
    departureTime: '05:30 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Trichy Central Bus Stand', 'Srirangam Rajagopuram', 'Chatram Bus Stand'],
    dropPoints: ['Srirangam', 'Trichy Central'],
    vehicleType: 'AC Luxury Air Suspension Coach',
    capacity: 25,
    availableSeats: 19,
    crowdLevel: 'Medium',
    description: 'Visit the world’s largest functioning Hindu temple complex Sri Ranganathaswamy at Srirangam with 21 grand gopurams, followed by Samayapuram Mariamman blessings.',
    darshanClosingTime: '08:30 PM',
    features: ['Quick Viswaroopa Darshan Tokens', '7 Enclosure Architectural Walking Tour', 'Prasadam Kumkum & Tulsi Pack', 'AC Bus with Reclining Seats'],
    rating: 4.9,
    reviewCount: 1530
  },
  {
    id: 'trip-8',
    templeName: 'Guruvayur Sree Krishna & Thrissur Vadakkunnathan',
    city: 'Guruvayur',
    state: 'Kerala',
    category: 'Popular Day Trip',
    image: '/guruvayur.jpg',
    pricePerSeat: 1650,
    departureTime: '04:30 AM',
    returnTime: '09:00 PM',
    pickupPoints: ['Kochi Ernakulam North', 'Aluva Metro Station', 'Thrissur Round'],
    dropPoints: ['Aluva', 'Ernakulam'],
    vehicleType: 'AC Volvo Multi-Axle Kerala Coach',
    capacity: 25,
    availableSeats: 15,
    crowdLevel: 'High',
    description: 'Devotional day trip to Guruvayur Sree Krishna Temple for Nirmalya Darshan, Elephant Sanctuary (Punnathur Kotta), and ancient Vadakkunnathan Temple in Thrissur.',
    darshanClosingTime: '08:00 PM',
    features: ['Nirmalya Darshan Queue Assistance', 'Kerala Traditional Palada Payasam', 'Elephant Sanctuary Entry Ticket', 'Experienced Malayalam/Tamil Escort'],
    rating: 4.9,
    reviewCount: 1290
  }
];

export const INITIAL_POOJA_SETS: PoojaSet[] = [
  {
    id: 'pooja-1',
    title: 'Archana Special Pooja Kit',
    category: 'Archana',
    image: '/pooja1.jpg',
    price: 251,
    description: 'Complete auspicious offering set for divine Archana blessings in your family’s nakshatra and gotra.',
    includedItems: [
      'Fresh Yellow Bananas (1 Pair)',
      'Fresh Coconut with Water',
      'Camphor & Handmade Agarbatti',
      'Betel Leaves & Areca Nuts',
      'Fresh Jasmine & Marigold Garland',
      'Ghee Diya Lamp (2 Nos)'
    ],
    popular: true
  },
  {
    id: 'pooja-2',
    title: 'Maha Abhishekam Devotional Set',
    category: 'Abhishekam',
    image: '/pooja2.jpg',
    price: 501,
    description: 'Sacred liquid offerings for deity holy bathing (Abhishekam) prepared according to Agama Shastras.',
    includedItems: [
      'Pure Cow Milk & Yogurt (500ml)',
      'Organic Honey & Pure Cow Ghee',
      'Special Panchamrutam Pack (Fruit Jam)',
      'Sandalwood Paste (Chandan Soap Cake)',
      'Sacred Ash (Vibhuti) & Pure Turmeric',
      'Rose Water (Paneer) Bottle'
    ],
    popular: true
  },
  {
    id: 'pooja-3',
    title: 'Sarva Devata Prasadam & Blessing Kit',
    category: 'Prasadam',
    image: '/pooja3.jpg',
    price: 751,
    description: 'Take home sanctified temple prasadam, protective tulsi beads, and blessed temple kumkum for divine protection.',
    includedItems: [
      'Special Temple Laddu & Puliyodarai Mix',
      'Sanctified Temple Kumkum & Turmeric Set',
      'Holy Tulsi Mala / Sacred Wrist Thread',
      'Brass Diya Diya Pair',
      'Laminated Temple Pocket Photo',
      'Incense Dhoop Cone Pack'
    ],
    popular: false
  },
  {
    id: 'pooja-4',
    title: 'Special Homam & Hawan Kit',
    category: 'Homam',
    image: '/pooja4.jpg',
    price: 1201,
    description: 'Grand sacrificial fire offerings for health, prosperity, and obstacle removal during temple homams.',
    includedItems: [
      'Sacred Herbal Woods (Samithu)',
      'Navadhanya 9 Grain Mixture',
      'Pure Desi Cow Ghee (250g)',
      'Hawan Samagri & Dry Fruits Powder',
      'Coconut & Camphor',
      'Red Cloth for Deity Offering'
    ],
    popular: false
  },
  {
    id: 'pooja-5',
    title: 'Fresh Sacred Flowers & Vilvam Pack',
    category: 'Flowers & Vilvam',
    image: '/pooja5.jpg',
    price: 151,
    description: 'Hand-picked fresh Bilva leaves for Lord Shiva or Lotus/Tulsi leaves for Lord Vishnu and Devi.',
    includedItems: [
      '108 Fresh Sacred Bilva Leaves (Vilvam)',
      'Fresh Red Lotus Flower',
      'Tulsi Garland (1 Metre)',
      'Fragrant Mallipoo Jasmine Strands'
    ],
    popular: false
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'SWAX-2026-8849',
    tripId: 'trip-1',
    templeName: 'Tirupati Tirumala Balaji VIP Darshan',
    city: 'Tirupati',
    travelDate: '2026-08-10',
    pickupPoint: 'Koyambedu CMBT Bus Stand (04:15 AM)',
    passengers: [
      { name: 'Ramesh Kumar', age: 48, gender: 'Male', phone: '9876543210', emergencyContact: '9876543211', aadharNumber: '4839 2019 4832' },
      { name: 'Lakshmi Ramesh', age: 44, gender: 'Female', phone: '9876543211', emergencyContact: '9876543210', aadharNumber: '9201 4832 1029' }
    ],
    selectedPoojaSets: [
      { poojaId: 'pooja-1', title: 'Archana Special Pooja Kit', quantity: 1, price: 251 },
      { poojaId: 'pooja-3', title: 'Sarva Devata Prasadam & Blessing Kit', quantity: 1, price: 751 }
    ],
    seatNumbers: ['Seat 12A', 'Seat 12B'],
    pricing: {
      seatTotal: 3700,
      poojaTotal: 1002,
      serviceFee: 100,
      gst: 240,
      grandTotal: 5042
    },
    paymentStatus: 'Paid',
    paymentMethod: 'UPI (Google Pay)',
    bookingDate: '2026-08-01',
    qrCode: 'SWAX-2026-8849-TIRUPATI-PASS',
    status: 'Upcoming',
    busNumber: 'TN 01 AK 7788',
    driverName: 'Murugan (Captain)',
    driverPhone: '+91 94440 12345',
    busLocation: {
      currentLocation: 'Chennai - Tirupati Highway (Near Tiruttani)',
      nextStop: 'Tirupati Bus Station',
      etaMinutes: 45,
      speedKm: 68,
      lastUpdated: '2 mins ago'
    }
  },
  {
    id: 'SWAX-2026-3104',
    tripId: 'trip-2',
    templeName: 'Madurai Meenakshi Amman & Alagar Kovil',
    city: 'Madurai',
    travelDate: '2026-07-15',
    pickupPoint: 'Periyar Bus Stand',
    passengers: [
      { name: 'Ramesh Kumar', age: 48, gender: 'Male', phone: '9876543210' }
    ],
    selectedPoojaSets: [
      { poojaId: 'pooja-1', title: 'Archana Special Pooja Kit', quantity: 1, price: 251 }
    ],
    seatNumbers: ['Seat 04C'],
    pricing: {
      seatTotal: 1450,
      poojaTotal: 251,
      serviceFee: 50,
      gst: 88,
      grandTotal: 1839
    },
    paymentStatus: 'Paid',
    paymentMethod: 'Credit Card',
    bookingDate: '2026-07-10',
    qrCode: 'SWAX-2026-3104-MADURAI-PASS',
    status: 'Completed',
    busNumber: 'TN 59 AB 9911',
    driverName: 'Selvam',
    driverPhone: '+91 98421 88822'
  }
];

export const INITIAL_TEMPLES: TempleDetail[] = [
  {
    id: 'temple-1',
    name: 'Sri Venkateswara Swamy Temple (Tirumala Balaji)',
    city: 'Tirupati',
    state: 'Andhra Pradesh',
    bannerImage: '/tirupati.jpg',
    gopuramHeight: 'Ananda Nilayam Golden Vimanam',
    history: 'Constructed over centuries with contributions from Chola, Hoysala, and Vijayanagara dynasties. Lord Venkateswara, an incarnation of Lord Vishnu, is believed to reside here in Kali Yuga to save humanity.',
    significance: 'Most visited temple in the world. Famous for Srivari Laddu Prasadam, tonsure (hair offering), and the golden Ananda Nilayam tower.',
    poojaTimings: [
      { name: 'Suprabhatam', time: '03:00 AM - 03:30 AM' },
      { name: 'Thomala Seva', time: '03:30 AM - 04:00 AM' },
      { name: 'Archana', time: '04:00 AM - 05:30 AM' },
      { name: 'Sarvadarshan (General Queue)', time: '07:30 AM - 07:00 PM' },
      { name: 'Ekantha Seva', time: '01:30 AM' }
    ],
    festivals: [
      { name: 'Srivari Brahmotsavam', date: 'October 12, 2026', description: 'Nine-day annual festival where the Lord is taken on various vahanas around the temple streets.' },
      { name: 'Vaikuntha Ekadashi', date: 'December 29, 2026', description: 'Special Vaikuntha dwaram opens for devotees. Millions gather for darshan.' }
    ],
    dressCode: 'Strict Traditional Attire Required: Dhoti with Kurta/Utthareeyam for Men; Saree, Half-Saree, or Chudidhar with Dupatta for Women.',
    nearbyAttractions: ['Padmavathi Ammavari Temple (Tiruchanur)', 'Kapila Theertham Waterfalls', 'Sri Kalahasti Temple', 'Chandragiri Fort'],
    rating: 4.9,
    reviews: [
      { devotee: 'Srinivasan K.', rating: 5, comment: 'Swaxthika Travel made our VIP Darshan completely stress-free. The guide took care of our laddu tokens and queue entry seamlessly!', date: '2026-07-28' },
      { devotee: 'Meenakshi Sundaram', rating: 5, comment: 'Clean AC Volvo bus, delicious hot breakfast at Tirupati, and timely return. Highly recommended!', date: '2026-07-20' }
    ]
  },
  {
    id: 'temple-2',
    name: 'Arulmigu Meenakshi Sundareshwarar Temple',
    city: 'Madurai',
    state: 'Tamil Nadu',
    bannerImage: '/madurai.jpg',
    gopuramHeight: '170 Feet (14 Towering Gopurams)',
    history: 'Built by King Kulasekara Pandya and expanded during the Nayaka dynasty. Dedicated to Goddess Meenakshi (Parvati) and Lord Sundareshwarar (Shiva).',
    significance: 'Celebrated for its Hall of 1000 Pillars, Golden Lotus Tank (Pottramarai Kulam), musical pillars, and intricate Dravidian carvings.',
    poojaTimings: [
      { name: 'Thiruvananthal (Opening)', time: '05:00 AM' },
      { name: 'Uchikalam Pooja', time: '11:00 AM - 12:00 PM' },
      { name: 'Sayarakshai (Evening Aarthi)', time: '06:30 PM' },
      { name: 'Palliarai Pooja', time: '09:00 PM' }
    ],
    festivals: [
      { name: 'Maha Kumbhabhishekam', date: 'Upcoming Date TBD', description: 'The grand consecration ceremony of the temple vimanam and deities, a monumental spiritual event.' },
      { name: 'Aadi Perukku', date: 'August 3, 2026', description: 'A unique monsoon festival thanking the river Goddess. Special alankarams and poojas are performed.' },
      { name: 'Chithirai Thiruvizha', date: 'April 24, 2026', description: 'The grand celestial wedding of Goddess Meenakshi and Lord Sundareswarar.' },
      { name: 'Navaratri', date: 'October 10, 2026', description: 'Nine nights of special alankarams for Goddess Meenakshi.' }
    ],
    dressCode: 'Decent Indian Attire. Mobile phones and electronic items are prohibited inside temple premises.',
    nearbyAttractions: ['Thirumalai Nayakar Mahal', 'Alagar Kovil Kallazhagar Temple', 'Palamuthircholai Murugan Temple', 'Gandhi Memorial Museum'],
    rating: 4.9,
    reviews: [
      { devotee: 'Anand & Family', rating: 5, comment: 'The architecture historian guide provided by Swaxthika was top class. Learned so much about Tamil spiritual heritage!', date: '2026-07-22' }
    ]
  },
  {
    id: 'temple-3',
    name: 'Rameshwaram Ramanathaswamy & Dhanushkodi Tirthas',
    city: 'Rameshwaram',
    state: 'Tamil Nadu',
    bannerImage: '/rameshwaram.jpg',
    gopuramHeight: 'Third longest corridor in the world',
    history: 'A revered Jyotirlinga, historically believed to be established by Lord Rama.',
    significance: 'Famous for the 22 holy teerthams and the longest temple corridor in India.',
    poojaTimings: [
      { name: 'Sphatika Linga Pooja', time: '05:00 AM' },
      { name: 'Sarvadarshan', time: '06:00 AM - 08:00 PM' }
    ],
    festivals: [
      { name: 'Maha Shivaratri', date: 'March 08, 2026', description: 'Grand celebration with continuous poojas and fasting by devotees.' },
      { name: 'Thai Amavasya', date: 'January 28, 2026', description: 'Auspicious day for holy dip in Agni Theertham and ancestor worship.' }
    ],
    dressCode: 'Decent Indian Attire. Wet clothes are not allowed inside the main sanctum.',
    nearbyAttractions: ['Dhanushkodi', 'Pamban Bridge', 'Kalam National Memorial'],
    rating: 4.9,
    reviews: []
  },
  {
    id: 'temple-4',
    name: 'Tanjore Big Temple & Chidambaram Nataraja Express',
    city: 'Thanjavur & Chidambaram',
    state: 'Tamil Nadu',
    bannerImage: '/tanjore.jpg',
    gopuramHeight: '216 Feet Vimana',
    history: 'A UNESCO World Heritage Site built by Raja Raja Chola I.',
    significance: 'Architectural marvel of the Chola dynasty, renowned for its massive Shiva lingam.',
    poojaTimings: [
      { name: 'Morning Darshan', time: '06:00 AM - 12:00 PM' },
      { name: 'Evening Darshan', time: '04:00 PM - 08:30 PM' }
    ],
    festivals: [
      { name: 'Maha Shivaratri', date: 'March 08, 2026', description: 'Grand celebrations at the Big Temple with massive crowds.' },
      { name: 'Arudra Darshanam', date: 'December 22, 2026', description: 'The most important festival for Lord Nataraja in Chidambaram.' }
    ],
    dressCode: 'Traditional Indian wear.',
    nearbyAttractions: ['Saraswathi Mahal Library', 'Thanjavur Royal Palace'],
    rating: 4.7,
    reviews: []
  },
  {
    id: 'temple-5',
    name: 'Palani Murugan Hill Temple Express',
    city: 'Palani',
    state: 'Tamil Nadu',
    bannerImage: '/palani.jpg',
    gopuramHeight: 'Hill Shrine',
    history: 'One of the Six Abodes of Murugan. The idol was created by sage Bhogar using Navapashanam.',
    significance: 'Famous for the golden chariot, Panchamirtham, and tonsure offering.',
    poojaTimings: [
      { name: 'Vishvarupa Darshan', time: '06:00 AM' },
      { name: 'Kaala Santhi', time: '08:00 AM' }
    ],
    festivals: [
      { name: 'Thaipusam', date: 'February 03, 2026', description: 'Millions of devotees carry Kavadis up the hill.' },
      { name: 'Panguni Uthiram', date: 'March 24, 2026', description: 'Special chariot festival and fasting by devotees.' }
    ],
    dressCode: 'Decent Attire.',
    nearbyAttractions: ['Kodaikanal', 'Thiru Avinankudi Temple'],
    rating: 4.8,
    reviews: []
  }
];

export const INITIAL_USER: UserProfile = {
  name: 'Ramesh Kumar',
  email: 'ramesh.kumar@example.com',
  phone: '9876543210',
  savedPassengers: [
    { name: 'Ramesh Kumar', age: 48, gender: 'Male', phone: '9876543210', emergencyContact: '9876543211', aadharNumber: '4839 2019 4832', relationship: 'Self' },
    { name: 'Lakshmi Ramesh', age: 44, gender: 'Female', phone: '9876543211', emergencyContact: '9876543210', aadharNumber: '9201 4832 1029', relationship: 'Spouse' },
    { name: 'Karthik Ramesh', age: 19, gender: 'Male', phone: '9876543212', aadharNumber: '3029 1029 4810', relationship: 'Child' },
    { name: 'Kamala Ammal', age: 72, gender: 'Female', phone: '9876543210', relationship: 'Parent' }
  ],
  wishlist: ['trip-3', 'trip-8']
};
