import { TempleTrip, PoojaSet, Booking, TempleDetail, UserProfile } from '../types';

export const INITIAL_TRIPS: TempleTrip[] = [
  {
    id: 'trip-auto-0',
    templeName: 'Tirupati & Srikalahasti Sacred Circuit',
    templesCovered: ['Sri Venkateswara Swamy Temple', 'Srikalahasteeswara Temple', 'Sri Padmavathi Ammavari Temple'],
    city: 'Tirupati',
    state: 'Andhra Pradesh',
    category: 'Divya Desam',
    image: './temples/1.jpg',
    gallery: ['./temples/1.jpg'],
    pricePerSeat: 1500,
    departureTime: '05:00 AM',
    returnTime: '09:00 PM',
    pickupPoints: ['Central Station (05:00 AM)', 'Koyambedu Bus Terminus (05:30 AM)', 'Tambaram Sanatorium (06:00 AM)'],
    dropPoints: ['Tambaram', 'Koyambedu', 'Central Station'],
    vehicleType: 'Volvo AC Deluxe Coach (Single Bus 25-Seat Max)',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Complete 1-day sacred circuit covering Tirumala Venkateswara Temple, Srikalahasteeswara Rahu-Kethu shrine, and Padmavathi Ammavari Temple with VIP passes & pure veg prasad meal.',
    darshanClosingTime: '08:30 PM',
    features: ['3 Shrines Covered', 'VIP Entry Queue', 'AC Transport', 'South Indian Pure Veg Meal'],
    rating: 4.9,
    reviewCount: 538
  },
  {
    id: 'trip-auto-1',
    templeName: 'Madurai 3-Shrine Heritage Circuit',
    templesCovered: ['Meenakshi Amman Temple', 'Thiruparankundram Murugan Temple', 'Pazhamudhircholai Shrine'],
    city: 'Madurai',
    state: 'Tamil Nadu',
    category: 'Murugan Arupadai',
    image: './temples/2.jpg',
    gallery: ['./temples/2.jpg'],
    pricePerSeat: 1650,
    departureTime: '05:30 AM',
    returnTime: '08:30 PM',
    pickupPoints: ['Madurai Junction (05:30 AM)', 'Mattuthavani Bus Stand (06:00 AM)'],
    dropPoints: ['Mattuthavani', 'Madurai Junction'],
    vehicleType: 'Volvo AC Seater (Single Bus 25-Seat Max)',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Low',
    description: 'Auspicious Madurai circuit tour visiting the world-famous Meenakshi Sundareswarar Temple, Thiruparankundram Arupadai Veedu, and Solaimalai Pazhamudhircholai hill shrine.',
    darshanClosingTime: '08:30 PM',
    features: ['3 Shrines Covered', 'Guided Temple History', 'Special Archana Kit'],
    rating: 4.8,
    reviewCount: 197
  },
  {
    id: 'trip-auto-2',
    templeName: 'Rameshwaram & Dhanushkodi Island Yatra',
    templesCovered: ['Ramanathaswamy Temple', '22 Holy Theerthams', 'Dhanushkodi Ruins & Sangam', 'Pamban Bridge Viewpoint'],
    city: 'Rameswaram',
    state: 'Tamil Nadu',
    category: 'Jyotirlinga',
    image: './temples/3.jpg',
    gallery: ['./temples/3.jpg'],
    pricePerSeat: 1800,
    departureTime: '04:30 AM',
    returnTime: '09:30 PM',
    pickupPoints: ['Rameswaram Station (04:30 AM)', 'Agni Theertham Ghat (05:00 AM)'],
    dropPoints: ['Agni Theertham Ghat', 'Rameswaram Station'],
    vehicleType: 'Volvo AC Coach (Single Bus 25-Seat Max)',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Divine 1-day Rameshwaram Yatra featuring 22 Holy Wells bath, Jyotirlinga Darshan, Pamban bridge viewing, and Dhanushkodi Ram Setu point tour.',
    darshanClosingTime: '08:30 PM',
    features: ['4 Shrines & Landmarks Covered', '22 Theertham Bath Guide', 'AC Transport'],
    rating: 4.9,
    reviewCount: 186
  },
  {
    id: 'trip-auto-3',
    templeName: 'Thanjavur & Chidambaram Chola Circuit',
    templesCovered: ['Brihadeeswarar Temple (Big Temple)', 'Chidambaram Natarajar Temple', 'Thingaloor Chandran Navagraha Shrine'],
    city: 'Thanjavur',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './temples/4.jpg',
    gallery: ['./temples/4.jpg'],
    pricePerSeat: 1550,
    departureTime: '06:00 AM',
    returnTime: '08:30 PM',
    pickupPoints: ['Thanjavur Old Bus Stand (06:00 AM)', 'Chidambaram Bus Stand (07:00 AM)'],
    dropPoints: ['Chidambaram', 'Thanjavur'],
    vehicleType: 'Volvo AC Deluxe (Single Bus 25-Seat Max)',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Low',
    description: 'Architectural & spiritual Chola heritage tour exploring the UNESCO Brihadeeswarar Great Living Chola Temple, Chidambaram Cosmic Natarajar Sabhai, and Thingaloor Moon temple.',
    darshanClosingTime: '08:30 PM',
    features: ['3 Shrines Covered', 'UNESCO Heritage Tour', 'AC Coach'],
    rating: 4.8,
    reviewCount: 145
  },
  {
    id: 'trip-auto-4',
    templeName: 'Chennai City 4-Shrine Temple Tour',
    templesCovered: ['Vadapalani Murugan Temple', 'Kapaleeshwarar Temple (Mylapore)', 'Parthasarathy Temple (Triplicane)', 'Ashtalakshmi Temple (Besant Nagar)'],
    city: 'Chennai',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './temples/5.png',
    gallery: ['./temples/5.png'],
    pricePerSeat: 1200,
    departureTime: '06:30 AM',
    returnTime: '07:30 PM',
    pickupPoints: ['Central Railway Station (06:30 AM)', 'Koyambedu Metro Station (07:00 AM)', 'T. Nagar Panagal Park (07:30 AM)'],
    dropPoints: ['T. Nagar', 'Koyambedu', 'Central Station'],
    vehicleType: 'Volvo AC Deluxe (Single Bus 25-Seat Max)',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Low',
    description: 'Comprehensive Chennai temple circuit tour visiting Vadapalani Lord Murugan shrine, ancient 7th-century Kapaleeshwarar Dravidian gopuram, Parthasarathy Krishna temple, and Besant Nagar Seafront Ashtalakshmi shrine.',
    darshanClosingTime: '08:30 PM',
    features: ['4 Shrines Covered', 'City Pickup & Drop', 'Breakfast Included'],
    rating: 4.7,
    reviewCount: 107
  },
  {
    id: 'trip-auto-5',
    templeName: 'Kanchipuram 5-Shrine Divya Desam Circuit',
    templesCovered: ['Kamakshi Amman Temple', 'Varadharaja Perumal Temple', 'Ekambareswarar Temple', 'Kailasanathar Temple', 'Kumarakottam Murugan Shrine'],
    city: 'Kanchipuram',
    state: 'Tamil Nadu',
    category: 'Divya Desam',
    image: './trip-shape-2.jpg',
    gallery: ['./trip-shape-2.jpg'],
    pricePerSeat: 1450,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station (06:00 AM)', 'Koyambedu (06:30 AM)', 'Sriperumbudur (07:15 AM)'],
    dropPoints: ['Koyambedu', 'Central Station'],
    vehicleType: 'Volvo AC Coach (Single Bus 25-Seat Max)',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Low',
    description: 'Full 1-day Kanchipuram temple town tour visiting 5 holiest shrines: Kamakshi Amman Shakti Peeth, Varadharaja Perumal 40-year Athi Varadar shrine, Ekambareswarar Earth Lingam, 7th-century Kailasanathar sandstone marvel, and Kumarakottam Murugan temple.',
    darshanClosingTime: '08:30 PM',
    features: ['5 Shrines Covered', 'Silk Weaver Visit', 'VIP Archana Entry'],
    rating: 4.9,
    reviewCount: 220
  },
  {
    id: 'trip-auto-6',
    templeName: 'Srirangam & Samayapuram 3-Shrine Circuit',
    templesCovered: ['Sri Ranganathaswamy Temple (Srirangam)', 'Samayapuram Mariamman Temple', 'Thiruvanaikaval Jambukeshwarar Water Shrine'],
    city: 'Srirangam',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Vadakkunnathan Temple in Kerala with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 484
  },
  {
    id: 'trip-auto-8',
    templeName: 'Arunachaleswarar Temple',
    city: 'Tiruvannamalai',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Arunachaleswarar Temple in Tiruvannamalai with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 403
  },
  {
    id: 'trip-auto-9',
    templeName: 'Nataraja Temple',
    city: 'Chidambaram',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Nataraja Temple in Chidambaram with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 502
  },
  {
    id: 'trip-auto-10',
    templeName: 'Ekambareswarar Temple',
    city: 'Kanchipuram',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Ekambareswarar Temple in Kanchipuram with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 262
  },
  {
    id: 'trip-auto-11',
    templeName: 'Varadharaja Perumal Temple',
    city: 'Kanchipuram',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Varadharaja Perumal Temple in Kanchipuram with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 489
  },
  {
    id: 'trip-auto-12',
    templeName: 'Kailasanathar Temple',
    city: 'Kanchipuram',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Kailasanathar Temple in Kanchipuram with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 173
  },
  {
    id: 'trip-auto-13',
    templeName: 'Kapaleeshwarar Temple',
    city: 'Chennai',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Kapaleeshwarar Temple in Chennai with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 228
  },
  {
    id: 'trip-auto-14',
    templeName: 'Marundeeswarar Temple',
    city: 'Chennai',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Marundeeswarar Temple in Chennai with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 442
  },
  {
    id: 'trip-auto-15',
    templeName: 'Parthasarathy Temple',
    city: 'Chennai',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Parthasarathy Temple in Chennai with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 165
  },
  {
    id: 'trip-auto-16',
    templeName: 'Palani Murugan Temple',
    city: 'Dindigul',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Palani Murugan Temple in Dindigul with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 135
  },
  {
    id: 'trip-auto-17',
    templeName: 'Thiruchendur Murugan Temple',
    city: 'Thoothukudi',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Thiruchendur Murugan Temple in Thoothukudi with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 453
  },
  {
    id: 'trip-auto-18',
    templeName: 'Swamimalai Murugan Temple',
    city: 'Thanjavur',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Swamimalai Murugan Temple in Thanjavur with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 517
  },
  {
    id: 'trip-auto-19',
    templeName: 'Pazhamudircholai Murugan Temple',
    city: 'Madurai',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Pazhamudircholai Murugan Temple in Madurai with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 145
  },
  {
    id: 'trip-auto-20',
    templeName: 'Thiruparankundram Murugan Temple',
    city: 'Madurai',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Thiruparankundram Murugan Temple in Madurai with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 239
  },
  {
    id: 'trip-auto-21',
    templeName: 'Tiruttani Murugan Temple',
    city: 'Tiruttani',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Tiruttani Murugan Temple in Tiruttani with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 189
  },
  {
    id: 'trip-auto-22',
    templeName: 'Jambukeswarar Temple',
    city: 'Trichy',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Jambukeswarar Temple in Trichy with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 537
  },
  {
    id: 'trip-auto-23',
    templeName: 'Airavatesvara Temple',
    city: 'Darasuram',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Airavatesvara Temple in Darasuram with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 372
  },
  {
    id: 'trip-auto-24',
    templeName: 'Gangaikonda Cholapuram Temple',
    city: 'Ariyalur',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Gangaikonda Cholapuram Temple in Ariyalur with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 133
  },
  {
    id: 'trip-auto-25',
    templeName: 'Adi Kumbeswarar Temple',
    city: 'Kumbakonam',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Adi Kumbeswarar Temple in Kumbakonam with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 400
  },
  {
    id: 'trip-auto-26',
    templeName: 'Sarangapani Temple',
    city: 'Kumbakonam',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Sarangapani Temple in Kumbakonam with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 310
  },
  {
    id: 'trip-auto-27',
    templeName: 'Oppiliappan Temple',
    city: 'Kumbakonam',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Oppiliappan Temple in Kumbakonam with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 527
  },
  {
    id: 'trip-auto-28',
    templeName: 'Chakrapani Temple',
    city: 'Kumbakonam',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Chakrapani Temple in Kumbakonam with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 230
  },
  {
    id: 'trip-auto-29',
    templeName: 'Nellaiappar Temple',
    city: 'Tirunelveli',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Nellaiappar Temple in Tirunelveli with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 379
  },
  {
    id: 'trip-auto-30',
    templeName: 'Srivilliputhur Andal Temple',
    city: 'Srivilliputhur',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Srivilliputhur Andal Temple in Srivilliputhur with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 517
  },
  {
    id: 'trip-auto-31',
    templeName: 'Kanyakumari Bhagavathy Amman Temple',
    city: 'Kanyakumari',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Kanyakumari Bhagavathy Amman Temple in Kanyakumari with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 506
  },
  {
    id: 'trip-auto-32',
    templeName: 'Shore Temple',
    city: 'Mahabalipuram',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Shore Temple in Mahabalipuram with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 408
  },
  {
    id: 'trip-auto-33',
    templeName: 'Thyagaraja Temple',
    city: 'Tiruvarur',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Thyagaraja Temple in Tiruvarur with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 248
  },
  {
    id: 'trip-auto-34',
    templeName: 'Namakkal Anjaneyar Temple',
    city: 'Namakkal',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Namakkal Anjaneyar Temple in Namakkal with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 225
  },
  {
    id: 'trip-auto-35',
    templeName: 'Sankaranarayanar Temple',
    city: 'Sankarankovil',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Sankaranarayanar Temple in Sankarankovil with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 296
  },
  {
    id: 'trip-auto-36',
    templeName: 'Arulmigu Dhandayuthapani Swamy Temple',
    city: 'Palani',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: './trip-shape-2.jpg',
    gallery: [
      './trip-shape-2.jpg'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 25,
    availableSeats: 25,
    crowdLevel: 'Medium',
    description: 'Special guided tour to Arulmigu Dhandayuthapani Swamy Temple in Palani with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: 217
  }
];

export const INITIAL_POOJA_SETS: PoojaSet[] = [
  {
    id: 'pooja-1',
    title: 'Archana Special Pooja Kit',
    category: 'Archana',
    image: '/pooja-archana.jpg',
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
    title: 'Maha Abhishekam Samagri Box',
    category: 'Abhishekam',
    image: '/pooja-maha.jpg',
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
    image: '/pooja-sarva.jpg',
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
    title: 'Navagraha Shanti Homam Dravyam',
    category: 'Homam',
    image: '/pooja-navagraha.png',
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



export const INITIAL_BOOKINGS: Booking[] = [];



export const INITIAL_TEMPLES: TempleDetail[] = [
  {
    id: 'trip-auto-0',
    name: 'Sri Venkateswara Swamy Temple',
    city: 'Tirupati',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Tirupati, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './temples/1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-1',
    name: 'Meenakshi Amman Temple',
    city: 'Madurai',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Madurai, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './temples/2.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-2',
    name: 'Ramanathaswamy Temple',
    city: 'Rameswaram',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Rameswaram, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './temples/3.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-3',
    name: 'Brihadeeswarar Temple',
    city: 'Thanjavur',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Thanjavur, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './temples/4.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-4',
    name: 'Vadapalani Murugan Temple',
    city: 'Chennai',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Chennai, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './temples/5.png',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-5',
    name: 'Kamakshi Amman Temple',
    city: 'Kanchipuram',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Kanchipuram, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-6',
    name: 'Sri Ranganathaswamy Temple',
    city: 'Srirangam',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Srirangam, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-7',
    name: 'Vadakkunnathan Temple',
    city: 'Kerala',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Kerala, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-8',
    name: 'Arunachaleswarar Temple',
    city: 'Tiruvannamalai',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Tiruvannamalai, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-9',
    name: 'Nataraja Temple',
    city: 'Chidambaram',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Chidambaram, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-10',
    name: 'Ekambareswarar Temple',
    city: 'Kanchipuram',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Kanchipuram, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-11',
    name: 'Varadharaja Perumal Temple',
    city: 'Kanchipuram',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Kanchipuram, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-12',
    name: 'Kailasanathar Temple',
    city: 'Kanchipuram',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Kanchipuram, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-13',
    name: 'Kapaleeshwarar Temple',
    city: 'Chennai',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Chennai, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-14',
    name: 'Marundeeswarar Temple',
    city: 'Chennai',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Chennai, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-15',
    name: 'Parthasarathy Temple',
    city: 'Chennai',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Chennai, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-16',
    name: 'Palani Murugan Temple',
    city: 'Dindigul',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Dindigul, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-17',
    name: 'Thiruchendur Murugan Temple',
    city: 'Thoothukudi',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Thoothukudi, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-18',
    name: 'Swamimalai Murugan Temple',
    city: 'Thanjavur',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Thanjavur, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-19',
    name: 'Pazhamudircholai Murugan Temple',
    city: 'Madurai',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Madurai, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-20',
    name: 'Thiruparankundram Murugan Temple',
    city: 'Madurai',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Madurai, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-21',
    name: 'Tiruttani Murugan Temple',
    city: 'Tiruttani',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Tiruttani, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-22',
    name: 'Jambukeswarar Temple',
    city: 'Trichy',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Trichy, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-23',
    name: 'Airavatesvara Temple',
    city: 'Darasuram',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Darasuram, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-24',
    name: 'Gangaikonda Cholapuram Temple',
    city: 'Ariyalur',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Ariyalur, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-25',
    name: 'Adi Kumbeswarar Temple',
    city: 'Kumbakonam',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Kumbakonam, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-26',
    name: 'Sarangapani Temple',
    city: 'Kumbakonam',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Kumbakonam, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-27',
    name: 'Oppiliappan Temple',
    city: 'Kumbakonam',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Kumbakonam, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-28',
    name: 'Chakrapani Temple',
    city: 'Kumbakonam',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Kumbakonam, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-29',
    name: 'Nellaiappar Temple',
    city: 'Tirunelveli',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Tirunelveli, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-30',
    name: 'Srivilliputhur Andal Temple',
    city: 'Srivilliputhur',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Srivilliputhur, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-31',
    name: 'Kanyakumari Bhagavathy Amman Temple',
    city: 'Kanyakumari',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Kanyakumari, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-32',
    name: 'Shore Temple',
    city: 'Mahabalipuram',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Mahabalipuram, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-33',
    name: 'Thyagaraja Temple',
    city: 'Tiruvarur',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Tiruvarur, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-34',
    name: 'Namakkal Anjaneyar Temple',
    city: 'Namakkal',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Namakkal, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-35',
    name: 'Sankaranarayanar Temple',
    city: 'Sankarankovil',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Sankarankovil, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
  },
  {
    id: 'trip-auto-36',
    name: 'Arulmigu Dhandayuthapani Swamy Temple',
    city: 'Palani',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in Palani, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: './trip-shape-1.jpg',
    rating: 4.8,
    poojaTimings: [
      { name: 'Kala Santhi', time: '06:00 AM' },
      { name: 'Uchikalam', time: '12:00 PM' },
      { name: 'Sayarakshai', time: '05:30 PM' },
      { name: 'Arthajamam', time: '08:00 PM' }
    ],
    festivals: [
      { name: 'Brahmotsavam', date: 'April - May', description: 'Annual grand festival with chariot procession.' }
    ],
    dressCode: 'Traditional wear required',
    nearbyAttractions: ['Local markets', 'Ancient ponds'],
    reviews: [
      { devotee: 'Ramesh', rating: 5, comment: 'Divine experience', date: '2026-07-20' }
    ],
    significance: 'One of the most powerful ancient shrines in the region.',
    gopuramHeight: '150 ft'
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
