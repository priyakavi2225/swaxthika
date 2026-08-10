import { TempleTrip, PoojaSet, Booking, TempleDetail, UserProfile } from '../types';

export const INITIAL_TRIPS: TempleTrip[] = [
  {
    id: "trip-auto-0",
    templeName: "Parthasarathy Temple",
    city: "Chennai",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./temple-parthasarathy.jpg",
    gallery: [
      "./temples/1.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Parthasarathy Temple in Chennai with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 538
  },
  {
    id: "trip-auto-1",
    templeName: "Palani Murugan Temple",
    city: "Palani",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./temple-palani.jpg",
    gallery: [
      "./temples/2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Palani Murugan Temple in Palani with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 197
  },
  {
    id: "trip-auto-2",
    templeName: "Thiruchendur Murugan Temple",
    city: "Thiruchendur",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./temple-thiruchendur.jpg",
    gallery: [
      "./temples/3.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Thiruchendur Murugan Temple in Thiruchendur with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 186
  },
  {
    id: "trip-auto-3",
    templeName: "Swamimalai Murugan Temple",
    city: "Swamimalai",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./temple-swamimalai.jpg",
    gallery: [
      "./temples/4.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Swamimalai Murugan Temple in Swamimalai with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 145
  },
  {
    id: "trip-auto-4",
    templeName: "Pazhamudircholai Murugan Temple",
    city: "Madurai",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./temple-pazhamudircholai.jpg",
    gallery: [
      "./temples/5.png"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Pazhamudircholai Murugan Temple in Madurai with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 107
  },
  {
    id: "trip-auto-5",
    templeName: "Kamakshi Amman Temple",
    city: "Kanchipuram",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Kamakshi Amman Temple in Kanchipuram with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 220
  },
  {
    id: "trip-auto-6",
    templeName: "Sri Ranganathaswamy Temple",
    city: "Srirangam",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Sri Ranganathaswamy Temple in Srirangam with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 521
  },
  {
    id: "trip-auto-7",
    templeName: "Vadakkunnathan Temple",
    city: "Kerala",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Vadakkunnathan Temple in Kerala with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 484
  },
  {
    id: "trip-auto-8",
    templeName: "Arunachaleswarar Temple",
    city: "Tiruvannamalai",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Arunachaleswarar Temple in Tiruvannamalai with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 403
  },
  {
    id: "trip-auto-9",
    templeName: "Nataraja Temple",
    city: "Chidambaram",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Nataraja Temple in Chidambaram with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 502
  },
  {
    id: "trip-auto-10",
    templeName: "Ekambareswarar Temple",
    city: "Kanchipuram",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Ekambareswarar Temple in Kanchipuram with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 262
  },
  {
    id: "trip-auto-11",
    templeName: "Varadharaja Perumal Temple",
    city: "Kanchipuram",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Varadharaja Perumal Temple in Kanchipuram with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 489
  },
  {
    id: "trip-auto-12",
    templeName: "Kailasanathar Temple",
    city: "Kanchipuram",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Kailasanathar Temple in Kanchipuram with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 173
  },
  {
    id: "trip-auto-13",
    templeName: "Kapaleeshwarar Temple",
    city: "Chennai",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Kapaleeshwarar Temple in Chennai with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 228
  },
  {
    id: "trip-auto-14",
    templeName: "Marundeeswarar Temple",
    city: "Chennai",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Marundeeswarar Temple in Chennai with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 442
  },
  {
    id: "trip-auto-15",
    templeName: "Parthasarathy Temple",
    city: "Chennai",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Parthasarathy Temple in Chennai with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 165
  },
  {
    id: "trip-auto-16",
    templeName: "Palani Murugan Temple",
    city: "Dindigul",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Palani Murugan Temple in Dindigul with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 135
  },
  {
    id: "trip-auto-17",
    templeName: "Thiruchendur Murugan Temple",
    city: "Thoothukudi",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Thiruchendur Murugan Temple in Thoothukudi with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 453
  },
  {
    id: "trip-auto-18",
    templeName: "Swamimalai Murugan Temple",
    city: "Thanjavur",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Swamimalai Murugan Temple in Thanjavur with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 517
  },
  {
    id: "trip-auto-19",
    templeName: "Pazhamudircholai Murugan Temple",
    city: "Madurai",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Pazhamudircholai Murugan Temple in Madurai with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 145
  },
  {
    id: "trip-auto-20",
    templeName: "Thiruparankundram Murugan Temple",
    city: "Madurai",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Thiruparankundram Murugan Temple in Madurai with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 239
  },
  {
    id: "trip-auto-21",
    templeName: "Tiruttani Murugan Temple",
    city: "Tiruttani",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Tiruttani Murugan Temple in Tiruttani with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 189
  },
  {
    id: "trip-auto-22",
    templeName: "Jambukeswarar Temple",
    city: "Trichy",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Jambukeswarar Temple in Trichy with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 537
  },
  {
    id: "trip-auto-23",
    templeName: "Airavatesvara Temple",
    city: "Darasuram",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Airavatesvara Temple in Darasuram with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 372
  },
  {
    id: "trip-auto-24",
    templeName: "Gangaikonda Cholapuram Temple",
    city: "Ariyalur",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Gangaikonda Cholapuram Temple in Ariyalur with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 133
  },
  {
    id: "trip-auto-25",
    templeName: "Adi Kumbeswarar Temple",
    city: "Kumbakonam",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Adi Kumbeswarar Temple in Kumbakonam with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 400
  },
  {
    id: "trip-auto-26",
    templeName: "Sarangapani Temple",
    city: "Kumbakonam",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Sarangapani Temple in Kumbakonam with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 310
  },
  {
    id: "trip-auto-27",
    templeName: "Oppiliappan Temple",
    city: "Kumbakonam",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Oppiliappan Temple in Kumbakonam with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 527
  },
  {
    id: "trip-auto-28",
    templeName: "Chakrapani Temple",
    city: "Kumbakonam",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Chakrapani Temple in Kumbakonam with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 230
  },
  {
    id: "trip-auto-29",
    templeName: "Nellaiappar Temple",
    city: "Tirunelveli",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Nellaiappar Temple in Tirunelveli with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 379
  },
  {
    id: "trip-auto-30",
    templeName: "Srivilliputhur Andal Temple",
    city: "Srivilliputhur",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Srivilliputhur Andal Temple in Srivilliputhur with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 517
  },
  {
    id: "trip-auto-31",
    templeName: "Kanyakumari Bhagavathy Amman Temple",
    city: "Kanyakumari",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Kanyakumari Bhagavathy Amman Temple in Kanyakumari with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 506
  },
  {
    id: "trip-auto-32",
    templeName: "Shore Temple",
    city: "Mahabalipuram",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Shore Temple in Mahabalipuram with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 408
  },
  {
    id: "trip-auto-33",
    templeName: "Thyagaraja Temple",
    city: "Tiruvarur",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Thyagaraja Temple in Tiruvarur with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 248
  },
  {
    id: "trip-auto-34",
    templeName: "Namakkal Anjaneyar Temple",
    city: "Namakkal",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Namakkal Anjaneyar Temple in Namakkal with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 225
  },
  {
    id: "trip-auto-35",
    templeName: "Sankaranarayanar Temple",
    city: "Sankarankovil",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Sankaranarayanar Temple in Sankarankovil with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
    rating: 4.8,
    reviewCount: 296
  },
  {
    id: "trip-auto-36",
    templeName: "Arulmigu Dhandayuthapani Swamy Temple",
    city: "Palani",
    state: "Tamil Nadu",
    category: "Popular Day Trip",
    image: "./trip-shape-2.jpg",
    gallery: [
      "./trip-shape-2.jpg"
    ],
    pricePerSeat: 1500,
    departureTime: "06:00 AM",
    returnTime: "08:00 PM",
    pickupPoints: [
      "Central Station",
      "Bus Stand"
    ],
    dropPoints: [
      "City Center"
    ],
    vehicleType: "AC Deluxe Bus",
    capacity: 25,
    availableSeats: 25,
    crowdLevel: "Medium",
    description: "Special guided tour to Arulmigu Dhandayuthapani Swamy Temple in Palani with priority darshan.",
    darshanClosingTime: "08:30 PM",
    features: [
      "Guided Tour",
      "AC Transport"
    ],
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
    id: "trip-auto-0",
    name: "Parthasarathy Temple",
    city: "Chennai",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Chennai, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-parthasarathy.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-1",
    name: "Palani Murugan Temple",
    city: "Palani",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Palani, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-palani.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-2",
    name: "Thiruchendur Murugan Temple",
    city: "Thiruchendur",
    state: "Kerala",
    history: "A magnificent ancient temple located in Thiruchendur, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-thiruchendur.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-3",
    name: "Swamimalai Murugan Temple",
    city: "Swamimalai",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Swamimalai, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-swamimalai.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-4",
    name: "Pazhamudircholai Murugan Temple",
    city: "Madurai",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Madurai, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-pazhamudircholai.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-restored-0",
    name: "Ekambareswarar Temple",
    city: "Kanchipuram",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Kanchipuram, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-ekambareswarar.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-restored-1",
    name: "Varadharaja Perumal Temple",
    city: "Kanchipuram",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Kanchipuram, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-varadharaja.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-restored-2",
    name: "Kailasanathar Temple",
    city: "Kanchipuram",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Kanchipuram, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-kailasanathar.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-restored-3",
    name: "Kapaleeshwarar Temple",
    city: "Chennai",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Chennai, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-kapaleeshwarar.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-restored-4",
    name: "Marundeeswarar Temple",
    city: "Chennai",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Chennai, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-marundeeswarar.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-restored-5",
    name: "Kamakshi Amman Temple",
    city: "Kanchipuram",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Kanchipuram, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-kamakshi.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-restored-6",
    name: "Sri Ranganathaswamy Temple",
    city: "Srirangam",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Srirangam, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-ranganathaswamy.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-restored-7",
    name: "Vadakkunnathan Temple",
    city: "Thrissur",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Thrissur, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-vadakkunnathan.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-restored-8",
    name: "Arunachaleswarar Temple",
    city: "Tiruvannamalai",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Tiruvannamalai, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-arunachaleswarar.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-restored-9",
    name: "Nataraja Temple",
    city: "Chidambaram",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Chidambaram, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./temple-nataraja.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-20",
    name: "Thiruparankundram Murugan Temple",
    city: "Madurai",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Madurai, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-21",
    name: "Tiruttani Murugan Temple",
    city: "Tiruttani",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Tiruttani, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-22",
    name: "Jambukeswarar Temple",
    city: "Trichy",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Trichy, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-23",
    name: "Airavatesvara Temple",
    city: "Darasuram",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Darasuram, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-24",
    name: "Gangaikonda Cholapuram Temple",
    city: "Ariyalur",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Ariyalur, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-25",
    name: "Adi Kumbeswarar Temple",
    city: "Kumbakonam",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Kumbakonam, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-26",
    name: "Sarangapani Temple",
    city: "Kumbakonam",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Kumbakonam, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-27",
    name: "Oppiliappan Temple",
    city: "Kumbakonam",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Kumbakonam, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-28",
    name: "Chakrapani Temple",
    city: "Kumbakonam",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Kumbakonam, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-29",
    name: "Nellaiappar Temple",
    city: "Tirunelveli",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Tirunelveli, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-30",
    name: "Srivilliputhur Andal Temple",
    city: "Srivilliputhur",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Srivilliputhur, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-31",
    name: "Kanyakumari Bhagavathy Amman Temple",
    city: "Kanyakumari",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Kanyakumari, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-32",
    name: "Shore Temple",
    city: "Mahabalipuram",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Mahabalipuram, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-33",
    name: "Thyagaraja Temple",
    city: "Tiruvarur",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Tiruvarur, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-34",
    name: "Namakkal Anjaneyar Temple",
    city: "Namakkal",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Namakkal, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-35",
    name: "Sankaranarayanar Temple",
    city: "Sankarankovil",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Sankarankovil, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
  },
  {
    id: "trip-auto-36",
    name: "Arulmigu Dhandayuthapani Swamy Temple",
    city: "Palani",
    state: "Tamil Nadu",
    history: "A magnificent ancient temple located in Palani, dedicated to preserving rich cultural and spiritual heritage.",
    bannerImage: "./trip-shape-1.jpg",
    rating: 4.8,
    poojaTimings: [
      {
        name: "Kala Santhi",
        time: "06:00 AM"
      },
      {
        name: "Uchikalam",
        time: "12:00 PM"
      },
      {
        name: "Sayarakshai",
        time: "05:30 PM"
      },
      {
        name: "Arthajamam",
        time: "08:00 PM"
      }
    ],
    festivals: [
      {
        name: "Brahmotsavam",
        date: "April - May",
        description: "Annual grand festival with chariot procession."
      }
    ],
    dressCode: "Traditional wear required",
    nearbyAttractions: [
      "Local markets",
      "Ancient ponds"
    ],
    reviews: [
      {
        devotee: "Ramesh",
        rating: 5,
        comment: "Divine experience",
        date: "2026-07-20"
      }
    ],
    significance: "One of the most powerful ancient shrines in the region.",
    gopuramHeight: "150 ft"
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
