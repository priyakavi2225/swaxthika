export type CrowdLevel = 'Low' | 'Medium' | 'High';

export interface TempleTrip {
  id: string;
  templeName: string;
  templesCovered?: string[];
  city: string;
  state: 'Tamil Nadu' | 'Andhra Pradesh' | 'Karnataka' | 'Kerala';
  category: 'Jyotirlinga' | 'Divya Desam' | 'Murugan Arupadai' | 'Shakti Peeth' | 'Popular Day Trip';
  image: string;
  gallery?: string[];
  pricePerSeat: number;
  departureTime: string;
  returnTime: string;
  pickupPoints: string[];
  dropPoints: string[];
  vehicleType: string; // e.g. 'AC Volvo Multi-Axle' | 'Mercedes Luxury Coach' | 'Force Traveller VIP'
  capacity: number;
  availableSeats: number;
  crowdLevel: CrowdLevel;
  description: string;
  darshanClosingTime: string;
  features: string[];
  rating: number;
  reviewCount: number;
}

export interface PoojaSet {
  id: string;
  title: string;
  image: string;
  price: number;
  category: 'Archana' | 'Abhishekam' | 'Homam' | 'Prasadam' | 'Flowers & Vilvam';
  description: string;
  includedItems: string[];
  popular?: boolean;
}

export interface Passenger {
  id?: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  emergencyContact?: string;
  aadharNumber?: string;
  relationship?: string; // e.g., 'Self', 'Spouse', 'Parent', 'Child'
}

export interface SelectedPoojaItem {
  poojaId: string;
  title: string;
  quantity: number;
  price: number;
}

export interface PricingSummary {
  seatTotal: number;
  poojaTotal: number;
  serviceFee: number;
  gst: number;
  grandTotal: number;
}

export interface Booking {
  id: string;
  tripId: string;
  templeName: string;
  city: string;
  travelDate: string;
  pickupPoint: string;
  passengers: Passenger[];
  selectedPoojaSets: SelectedPoojaItem[];
  seatNumbers: string[];
  pricing: PricingSummary;
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  paymentMethod: string;
  bookingDate: string;
  qrCode: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  busNumber: string;
  driverName: string;
  driverPhone: string;
  busLocation?: {
    currentLocation: string;
    nextStop: string;
    etaMinutes: number;
    speedKm: number;
    lastUpdated: string;
  };
}

export interface TempleDetail {
  id: string;
  name: string;
  city: string;
  state: string;
  bannerImage: string;
  gopuramHeight: string;
  history: string;
  significance: string;
  poojaTimings: { name: string; time: string }[];
  festivals?: { name: string; date: string; description: string }[];
  dressCode: string;
  nearbyAttractions: string[];
  rating: number;
  reviews: { devotee: string; rating: number; comment: string; date: string }[];
}

export interface UserProfile {
  id?: string;
  role?: 'customer' | 'admin';
  name: string;
  email: string;
  phone: string;
  password?: string;
  savedPassengers: Passenger[];
  wishlist: string[];
}
