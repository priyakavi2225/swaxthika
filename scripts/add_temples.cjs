const fs = require('fs');
const path = require('path');

const templesList = `Meenakshi Amman Temple – Madurai
Brihadeeswarar Temple – Thanjavur
Ramanathaswamy Temple – Rameswaram
Sri Ranganathaswamy Temple – Srirangam
Arunachaleswarar Temple – Tiruvannamalai
Nataraja Temple – Chidambaram
Ekambareswarar Temple – Kanchipuram
Kamakshi Amman Temple – Kanchipuram
Varadharaja Perumal Temple – Kanchipuram
Kailasanathar Temple – Kanchipuram
Kapaleeshwarar Temple – Chennai
Marundeeswarar Temple – Chennai
Parthasarathy Temple – Chennai
Vadapalani Murugan Temple – Chennai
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

let mockDataPath = path.join(__dirname, '../src/data/mockData.ts');
let mockData = fs.readFileSync(mockDataPath, 'utf8');

// No check needed since we just run it once

const generatedTrips = templesList.map((line, i) => {
  let [name, city] = line.split('–').map(s => s.trim());
  if (!city) city = 'Tamil Nadu';
  
  return `  {
    id: 'trip-auto-${i}',
    templeName: '${name}',
    city: '${city}',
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

const generatedTemples = templesList.map((line, i) => {
  let [name, city] = line.split('–').map(s => s.trim());
  if (!city) city = 'Tamil Nadu';

  return `  {
    id: 'trip-auto-${i}',
    name: '${name}',
    city: '${city}',
    state: 'Tamil Nadu',
    history: 'A magnificent ancient temple located in ${city}, dedicated to preserving rich cultural and spiritual heritage.',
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
  }`;
}).join(',\n');


// Inject into INITIAL_TRIPS
mockData = mockData.replace(
  'export const INITIAL_TRIPS: TempleTrip[] = [',
  'export const INITIAL_TRIPS: TempleTrip[] = [\n' + generatedTrips + ','
);

// Inject into INITIAL_TEMPLES
mockData = mockData.replace(
  'export const INITIAL_TEMPLES: TempleDetail[] = [',
  'export const INITIAL_TEMPLES: TempleDetail[] = [\n' + generatedTemples + ','
);

fs.writeFileSync(mockDataPath, mockData, 'utf8');
console.log('Successfully injected 35 temples!');
