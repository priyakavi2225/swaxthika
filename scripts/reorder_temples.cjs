const fs = require('fs');
const path = require('path');

const userList = `Sri Venkateswara Swamy Temple – Tirupati
Meenakshi Amman Temple – Madurai
Ramanathaswamy Temple – Rameswaram
Brihadeeswarar Temple – Thanjavur
Vadapalani Murugan Temple – Chennai
Kamakshi Amman Temple – Kanchipuram
Sri Ranganathaswamy Temple – Srirangam
Vadakkunnathan Temple – Kerala`.split('\n').filter(Boolean);

const otherList = `Arunachaleswarar Temple – Tiruvannamalai
Nataraja Temple – Chidambaram
Ekambareswarar Temple – Kanchipuram
Varadharaja Perumal Temple – Kanchipuram
Kailasanathar Temple – Kanchipuram
Kapaleeshwarar Temple – Chennai
Marundeeswarar Temple – Chennai
Parthasarathy Temple – Chennai
Palani Murugan Temple – Dindigul
Thiruchendur Murugan Temple – Thoothukudi
Swamimalai Murugan Temple – Thanjavur
Pazhamudircholai Murugan Temple – Madurai
Thiruparankundram Murugan Temple – Madurai
Tiruttani Murugan Temple – Tiruttani
Jambukeswarar Temple – Trichy
Airavatesvara Temple – Darasuram
Gangaikonda Cholapuram Temple – Ariyalur
Adi Kumbeswarar Temple – Kumbakonam
Sarangapani Temple – Kumbakonam
Oppiliappan Temple – Kumbakonam
Chakrapani Temple – Kumbakonam
Nellaiappar Temple – Tirunelveli
Srivilliputhur Andal Temple – Srivilliputhur
Kanyakumari Bhagavathy Amman Temple – Kanyakumari
Shore Temple – Mahabalipuram
Thyagaraja Temple – Tiruvarur
Namakkal Anjaneyar Temple – Namakkal
Sankaranarayanar Temple – Sankarankovil
Arulmigu Dhandayuthapani Swamy Temple – Palani`.split('\n').filter(Boolean);

const fullList = [...userList, ...otherList];

const generatedTrips = fullList.map((line, i) => {
  let parts = line.split(/[–_]/).map(s => s.trim());
  let name = parts[0];
  let city = parts[1] || 'Tamil Nadu';
  
  let imagePath = './trip-shape-2.jpg';
  if (i === 0) imagePath = './temples/1.jpg';
  else if (i === 1) imagePath = './temples/2.jpg';
  else if (i === 2) imagePath = './temples/3.jpg';
  else if (i === 3) imagePath = './temples/4.jpg';
  else if (i === 4) imagePath = './temples/5.png';
  
  return `  {
    id: 'trip-auto-${i}',
    templeName: '${name}',
    city: '${city}',
    state: 'Tamil Nadu',
    category: 'Popular Day Trip',
    image: '${imagePath}',
    gallery: [
      '${imagePath}'
    ],
    pricePerSeat: 1500,
    departureTime: '06:00 AM',
    returnTime: '08:00 PM',
    pickupPoints: ['Central Station', 'Bus Stand'],
    dropPoints: ['City Center'],
    vehicleType: 'AC Deluxe Bus',
    capacity: 40,
    availableSeats: 40,
    crowdLevel: 'Medium',
    description: 'Special guided tour to ${name} in ${city} with priority darshan.',
    darshanClosingTime: '08:30 PM',
    features: ['Guided Tour', 'AC Transport'],
    rating: 4.8,
    reviewCount: ${Math.floor(Math.random() * 500) + 100}
  }`;
}).join(',\n');

const generatedTemples = fullList.map((line, i) => {
  let parts = line.split(/[–_]/).map(s => s.trim());
  let name = parts[0];
  let city = parts[1] || 'Tamil Nadu';

  let imagePath = './trip-shape-1.jpg';
  if (i === 0) imagePath = './temples/1.jpg';
  else if (i === 1) imagePath = './temples/2.jpg';
  else if (i === 2) imagePath = './temples/3.jpg';
  else if (i === 3) imagePath = './temples/4.jpg';
  else if (i === 4) imagePath = './temples/5.png';

  return `  {
    id: 'trip-auto-${i}',
    name: '${name}',
    city: '${city}',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in ${city}, dedicated to preserving rich cultural and spiritual heritage.',
    bannerImage: '${imagePath}',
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
  }`;
}).join(',\n');

let mockDataPath = path.join(__dirname, '../src/data/mockData.ts');
let oldMockData = fs.readFileSync(mockDataPath, 'utf8');

// Extract static sections
const poojaSetsStr = oldMockData.substring(
  oldMockData.indexOf('export const INITIAL_POOJA_SETS: PoojaSet[] = ['),
  oldMockData.indexOf('export const INITIAL_BOOKINGS: Booking[] = [')
);

const bookingsStr = oldMockData.substring(
  oldMockData.indexOf('export const INITIAL_BOOKINGS: Booking[] = ['),
  oldMockData.indexOf('export const INITIAL_TEMPLES: TempleDetail[] = [')
);

const userStr = oldMockData.substring(
  oldMockData.indexOf('export const INITIAL_USER: UserProfile = {')
);

const newMockData = `import { TempleTrip, PoojaSet, Booking, TempleDetail, UserProfile } from '../types';

export const INITIAL_TRIPS: TempleTrip[] = [
${generatedTrips}
];

${poojaSetsStr}
${bookingsStr}
export const INITIAL_TEMPLES: TempleDetail[] = [
${generatedTemples}
];

${userStr}`;

fs.writeFileSync(mockDataPath, newMockData, 'utf8');
console.log('Successfully regenerated mockData with prioritized list!');
