import React, { useState, useEffect, useRef } from 'react';
import { TempleTrip, Booking, PoojaSet, TempleDetail, UserProfile, Passenger, SelectedPoojaItem, PricingSummary } from './types';
import { INITIAL_TRIPS, INITIAL_POOJA_SETS, INITIAL_BOOKINGS, INITIAL_TEMPLES, INITIAL_USER } from './data/mockData';
import { supabase, mapRowToTrip, mapRowToPooja, mapTripToRow, upsertTripInSupabase } from './lib/supabase';

// Components
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { TripCard } from './components/TripCard';
import { Step1ChooseTrip } from './components/MultiStepBooking/Step1ChooseTrip';
import { Step2TripDetails } from './components/MultiStepBooking/Step2TripDetails';
import { Step3SeatsPassengers } from './components/MultiStepBooking/Step3SeatsPassengers';
import { Step4PoojaSets } from './components/MultiStepBooking/Step4PoojaSets';
import { Step5ReviewPayment } from './components/MultiStepBooking/Step5ReviewPayment';
import { BookingSuccessModal } from './components/BookingSuccessModal';
import { MyBookings } from './components/MyBookings';
import { TempleDetailsModal } from './components/TempleDetailsModal';
import { PoojaShop } from './components/PoojaShop';
import { AdminDashboard } from './components/AdminDashboard';
import { UserProfileModal } from './components/UserProfileModal';
import { BusTrackerModal } from './components/BusTrackerModal';
import { AboutUs } from './components/AboutUs';
import { ContactUs } from './components/ContactUs';
import { CustomerAuthModal } from './components/CustomerAuthModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { CustomPackageBuilderModal } from './components/CustomPackageBuilderModal';
import { PackageCircuitDetailsModal } from './components/PackageCircuitDetailsModal';

// Icons
import { Sparkles, Star, ShieldCheck, Heart, Clock, ChevronRight, ChevronLeft, MapPin, Users, HelpCircle, ChevronDown, CheckCircle2, MessageSquare, Compass, X, BookOpen, Ticket } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Srinivasan & Kamala Ammal',
    location: 'Chennai',
    trip: 'Tirupati VIP Darshan Tour',
    comment: 'At age 72, standing in long queues was impossible for us. Swaxthika Travel handled our VIP entry pass and low-floor bus boarding so comfortably. God bless the team!'
  },
  {
    name: 'Karthik & Meenakshi',
    location: 'Bengaluru',
    trip: 'Madurai & Rameshwaram Express',
    comment: 'The 22 Holy Tirthas bath guide in Rameshwaram was top class. Punctual bus departure, excellent vegetarian lunch, and smooth return!'
  },
  {
    name: 'Anand Kumar',
    location: 'Hyderabad',
    trip: 'Tanjore Big Temple & Chidambaram',
    comment: 'Very professional. The driver and guide were courteous. Pre-booked pooja sets were fresh and handed over right before entering Chidambaram Nataraja temple.'
  }
];

export default function App() {
  // Navigation & View State
  const [currentTab, setCurrentTab] = useState<string>(() => {
    const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    if (path === 'temples') return 'temples';
    if (path === 'trips') return 'trips';
    if (path === 'pooja-shop' || path === 'pooja-sets') return 'pooja-sets';
    if (path === 'my-bookings') return 'my-bookings';
    if (path === 'about-us' || path === 'about') return 'about';
    if (path === 'contact') return 'contact';
    if (path === 'admin') return 'admin';
    if (path === 'console') return 'console';
    return 'home';
  });
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    const path = window.location.pathname.toLowerCase();
    return (path.includes('/console') || path.includes('/admin')) && localStorage.getItem('swaxthika_admin_authenticated') === 'true';
  });
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');

  // Auth Modals State
  const [customerAuthOpen, setCustomerAuthOpen] = useState(false);
  const [adminAuthOpen, setAdminAuthOpen] = useState(false);

  // App Data States
  const [trips, setTrips] = useState<TempleTrip[]>(() => {
    try {
      const saved = localStorage.getItem('swaxthika_trips');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed.every((t: any) => t.templesCovered && t.templesCovered.length > 0)) {
          return parsed;
        }
      }
    } catch (e) {}
    localStorage.removeItem('swaxthika_trips');
    return INITIAL_TRIPS;
  });
  const [poojaSets, setPoojaSets] = useState<PoojaSet[]>(INITIAL_POOJA_SETS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  
  // Load saved logged-in user profile from localStorage if present
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const savedUser = localStorage.getItem('swaxthika_current_user');
      if (savedUser) {
        return JSON.parse(savedUser);
      }
    } catch (e) {
      console.error('Error loading saved user from localStorage:', e);
    }
    return null;
  });

  const [temples, setTemples] = useState<TempleDetail[]>(INITIAL_TEMPLES);
  
  // Loading state for Supabase fetch
  const [isLoadingData, setIsLoadingData] = useState<boolean>(true);

  // Modals
  const [userProfileOpen, setUserProfileOpen] = useState(false);
  const [selectedTempleDetail, setSelectedTempleDetail] = useState<TempleDetail | null>(null);
  const [selectedPackageTripForDetails, setSelectedPackageTripForDetails] = useState<TempleTrip | null>(null);
  const [trackingBooking, setTrackingBooking] = useState<Booking | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Multi-Step Booking Flow State
  const [bookingFlowOpen, setBookingFlowOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedTrip, setSelectedTrip] = useState<TempleTrip | null>(null);
  const [travelDate, setTravelDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedPickup, setSelectedPickup] = useState<string>('');
  const [selectedDrop, setSelectedDrop] = useState<string>('');
  const [seatCount, setSeatCount] = useState<number>(1);
  const [passengers, setPassengers] = useState<Passenger[]>([
    { name: '', age: '' as any, gender: '' as any, phone: '', emergencyContact: '', aadharNumber: '' }
  ]);
  const [selectedPoojaSets, setSelectedPoojaSets] = useState<SelectedPoojaItem[]>([]);
  const [showCustomPackageModal, setShowCustomPackageModal] = useState<boolean>(false);

  // FAQ open accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Dynamically update document title and sync URL subpath for active page
  useEffect(() => {
    const titles: Record<string, string> = {
      home: "Swaxthika Travel | South India's #1 Devotional Day Trip Platform",
      temples: "Sacred Temples Directory | Swaxthika Travel",
      trips: "Devotional Day Trips & Packages | Swaxthika Travel",
      'pooja-sets': "Pooja Sets & Prasadam Shop | Swaxthika Travel",
      'my-bookings': "My Bookings & E-Tickets | Swaxthika Travel",
      about: "About Us & Sacred Heritage | Swaxthika Travel",
      contact: "Contact Us & Support | Swaxthika Travel",
      admin: "Admin Portal | Swaxthika Travel",
      console: "Security Checkpoint | Swaxthika Travel"
    };
    document.title = titles[currentTab] || "Swaxthika Travel";

    const pathMap: Record<string, string> = {
      home: '/',
      temples: '/temples',
      trips: '/trips',
      'pooja-sets': '/pooja-shop',
      'my-bookings': '/my-bookings',
      about: '/about',
      contact: '/contact',
      admin: '/admin',
      console: '/console'
    };
    const targetPath = pathMap[currentTab] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  }, [currentTab]);

  // Listen to browser Back/Forward popstate changes to update currentTab state
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
      let tab = 'home';
      if (path === 'temples') tab = 'temples';
      else if (path === 'trips') tab = 'trips';
      else if (path === 'pooja-shop' || path === 'pooja-sets') tab = 'pooja-sets';
      else if (path === 'my-bookings') tab = 'my-bookings';
      else if (path === 'about-us' || path === 'about') tab = 'about';
      else if (path === 'contact') tab = 'contact';
      else if (path === 'admin') tab = 'admin';
      else if (path === 'console') tab = 'console';
      
      setCurrentTab(tab);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Listen for Supabase Auth state changes & restore user profile on page refresh
  useEffect(() => {
    async function restoreUserProfile(session: any) {
      if (!session?.user) return;

      // Check existing localStorage user profile first
      let currentLocal: UserProfile | null = null;
      try {
        const saved = localStorage.getItem('swaxthika_current_user');
        if (saved) currentLocal = JSON.parse(saved);
      } catch (e) {}

      // Query database user_profiles table for full_name and savedPassengers
      let dbName = '';
      let dbPhone = '';
      let dbPassengers: any[] = [];

      try {
        const { data: dbProfile } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('email', session.user.email)
          .maybeSingle();

        if (dbProfile) {
          dbName = dbProfile.full_name || dbProfile.name || '';
          dbPhone = dbProfile.phone || '';
          dbPassengers = dbProfile.saved_passengers || dbProfile.savedPassengers || [];
        }
      } catch (err) {}

      const finalName = dbName || currentLocal?.name || session.user.user_metadata?.full_name || 'Devotee';
      const finalPhone = dbPhone || currentLocal?.phone || session.user.user_metadata?.phone || '';
      const finalPassengers = dbPassengers.length ? dbPassengers : (currentLocal?.savedPassengers || []);

      const loggedUser: UserProfile = {
        id: session.user.id,
        name: finalName,
        email: session.user.email || '',
        phone: finalPhone,
        role: session.user.user_metadata?.role || currentLocal?.role || 'customer',
        savedPassengers: finalPassengers,
        wishlist: currentLocal?.wishlist || []
      };

      setUser(loggedUser);
      localStorage.setItem('swaxthika_current_user', JSON.stringify(loggedUser));

      if (window.location.search.includes('error') || window.location.hash.includes('access_token')) {
        window.history.replaceState({}, '', window.location.pathname);
      }
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) restoreUserProfile(session);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) restoreUserProfile(session);
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  // Auto-sync Devotee #1 with logged-in user's onboarding profile
  useEffect(() => {
    if (user && user.name) {
      setPassengers((prev) => {
        const updated = [...prev];
        const primarySaved = user.savedPassengers?.[0];
        if (!updated[0] || !updated[0].name.trim()) {
          updated[0] = {
            name: user.name || primarySaved?.name || '',
            age: primarySaved?.age || ('' as any),
            gender: primarySaved?.gender || ('' as any),
            phone: user.phone || primarySaved?.phone || '',
            emergencyContact: primarySaved?.emergencyContact || '',
            aadharNumber: primarySaved?.aadharNumber || ''
          };
        }
        return updated;
      });
    }
  }, [user]);

  // Strict Route Guard: Verification Checkpoint on /console & Redirect to /admin Portal if Authorized
  useEffect(() => {
    const path = window.location.pathname.toLowerCase();
    const isConsolePath = path.includes('/console');
    const isAdminPath = path.includes('/admin');
    const isAuthenticated = localStorage.getItem('swaxthika_admin_authenticated') === 'true' || isAdmin;

    if (isAdminPath || isConsolePath) {
      if (!isAuthenticated) {
        // Auto-redirect unauthorized access attempts to /console verification checkpoint
        if (window.location.pathname !== '/console') {
          window.history.pushState({}, '', '/console');
        }
        setIsAdmin(false);
        setCurrentTab('console');
        setAdminAuthOpen(true);
      } else {
        // Redirect authorized Admin to /admin portal
        if (window.location.pathname !== '/admin') {
          window.history.pushState({}, '', '/admin');
        }
        setIsAdmin(true);
        setCurrentTab('admin');
        setAdminAuthOpen(false);
      }
    }
  }, [isAdmin]);

  // Testimonial Carousel State
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    if (currentTab !== 'home') return;
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [currentTab]);

  // Fetch data from Supabase on mount & seed database
  useEffect(() => {
    async function fetchSupabaseData() {
      try {
        setIsLoadingData(true);
        setTemples(INITIAL_TEMPLES);

        // Fetch Trips from Supabase
        const { data: tripsData, error: tripsError } = await supabase.from('trips').select('*');
        if (!tripsError && tripsData && tripsData.length > 0) {
          setTrips(tripsData.map(mapRowToTrip));
        } else {
          setTrips(INITIAL_TRIPS);
          // Seed INITIAL_TRIPS into Supabase table so live updates (e.g. Crowd Level) persist
          const rowsToInsert = INITIAL_TRIPS.map(mapTripToRow);
          supabase.from('trips').upsert(rowsToInsert).then(({ error }) => {
            if (error) console.warn("Supabase initial trip seed warning:", error);
          });
        }

        // Fetch Pooja Sets from Supabase
        const { data: poojaData, error: poojaError } = await supabase.from('pooja_sets').select('*');
        if (!poojaError && poojaData && poojaData.length > 0) {
          setPoojaSets(poojaData.map(mapRowToPooja));
        } else {
          setPoojaSets(INITIAL_POOJA_SETS);
        }

        // Fetch Bookings from Supabase
        const { data: bookingsData, error: bookingsError } = await supabase.from('bookings').select('*');
        if (!bookingsError && bookingsData) {
          const mappedBookings: Booking[] = bookingsData.map(b => ({
            id: b.id,
            tripId: b.trip_id || '',
            templeName: b.temple_name || '',
            city: b.city || '',
            travelDate: b.travel_date || '',
            pickupPoint: b.pickup_point || '',
            passengers: b.passengers || [],
            selectedPoojaSets: b.selected_pooja_sets || [],
            seatNumbers: b.seat_numbers || [],
            pricing: b.pricing || { seatTotal: 0, poojaTotal: 0, serviceFee: 0, gst: 0, grandTotal: 0 },
            paymentStatus: b.payment_status || 'Paid',
            paymentMethod: b.payment_method || 'UPI',
            bookingDate: b.booking_date || '',
            qrCode: b.qr_code || '',
            status: b.status || 'Upcoming',
            busNumber: b.bus_number || '',
            driverName: b.driver_name || '',
            driverPhone: b.driver_phone || ''
          }));
          setBookings(mappedBookings);
        }
        
      } catch (error) {
        console.error("Error fetching from Supabase:", error);
      } finally {
        setIsLoadingData(false);
      }
    }
    
    fetchSupabaseData();
  }, []);

  // Listen for real-time live changes on Supabase 'trips' and 'bookings' tables
  useEffect(() => {
    const channel = supabase
      .channel('public:db_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'trips' }, (payload) => {
        if (payload.new) {
          const updatedTrip = mapRowToTrip(payload.new);
          setTrips((prev) => prev.map((t) => (t.id === updatedTrip.id ? updatedTrip : t)));
        }
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'bookings' }, (payload) => {
        if (payload.new) {
          const b: any = payload.new;
          const mappedBooking: Booking = {
            id: b.id,
            tripId: b.trip_id || '',
            templeName: b.temple_name || '',
            city: b.city || '',
            travelDate: b.travel_date || '',
            pickupPoint: b.pickup_point || '',
            passengers: b.passengers || [],
            selectedPoojaSets: b.selected_pooja_sets || [],
            seatNumbers: b.seat_numbers || [],
            pricing: b.pricing || { seatTotal: 0, poojaTotal: 0, serviceFee: 0, gst: 0, grandTotal: 0 },
            paymentStatus: b.payment_status || 'Paid',
            paymentMethod: b.payment_method || 'UPI',
            bookingDate: b.booking_date || '',
            qrCode: b.qr_code || '',
            status: b.status || 'Upcoming',
            busNumber: b.bus_number || '',
            driverName: b.driver_name || '',
            driverPhone: b.driver_phone || ''
          };
          setBookings((prev) => [mappedBooking, ...prev.filter(x => x.id !== mappedBooking.id)]);
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Prevent background scrolling when modals are open
  useEffect(() => {
    if (bookingFlowOpen || userProfileOpen || selectedTempleDetail || trackingBooking || confirmedBooking) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [bookingFlowOpen, userProfileOpen, selectedTempleDetail, trackingBooking, confirmedBooking]);

  // Scroll to top of modal when booking step changes
  const modalScrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (modalScrollRef.current) {
      modalScrollRef.current.scrollTop = 0;
    }
  }, [bookingStep]);

  // Open Multi-step wizard
  const startBookingFlow = (tripId?: string) => {
    setSelectedPoojaSets([]);
    if (tripId) {
      const found = trips.find((t) => t.id === tripId);
      if (found) {
        setSelectedTrip(found);
        setSelectedPickup(found.pickupPoints[0] || '');
        setSelectedDrop(found.dropPoints[0] || '');
        setBookingStep(1);
        setBookingFlowOpen(true);
      } else {
        setSelectedTrip(null);
        setCurrentTab('trips');
        setBookingFlowOpen(false);
      }
    } else {
      setCurrentTab('trips');
      setBookingFlowOpen(false);
    }
  };

  // Receive combined/single trip from cart and open booking flow
  const handleProceedWithCart = (trip: TempleTrip) => {
    setSelectedTrip(trip);
    setSelectedPickup(trip.pickupPoints[0] || '');
    setSelectedDrop(trip.dropPoints[0] || '');
    setSelectedPoojaSets([]);
    setBookingStep(1);
    setBookingFlowOpen(true);
  };

  // Calculate pricing breakdown dynamically
  const calculatePricing = (): PricingSummary => {
    const seatPrice = selectedTrip ? selectedTrip.pricePerSeat : 0;
    const seatTotal = seatPrice * passengers.length;
    const poojaTotal = selectedPoojaSets.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const serviceFee = 100;
    const gst = Math.round((seatTotal + poojaTotal + serviceFee) * 0.05);
    const grandTotal = seatTotal + poojaTotal + serviceFee + gst;

    return { seatTotal, poojaTotal, serviceFee, gst, grandTotal };
  };

  // Payment Completed Callback
  const handlePaymentComplete = async (newBooking: Booking) => {
    // 1. Update local UI state immediately for responsiveness
    setBookings(prev => [newBooking, ...prev.filter(b => b.id !== newBooking.id)]);
    
    // Decrease available seats locally
    setTrips(prevTrips => prevTrips.map(t => 
      t.id === newBooking.tripId 
        ? { ...t, availableSeats: Math.max(0, t.availableSeats - newBooking.passengers.length) }
        : t
    ));

    setConfirmedBooking(newBooking);
    setBookingFlowOpen(false);

    // 2. Save the Booking to Supabase database tables
    try {
      // Ensure selected trip exists in Supabase trips table to prevent foreign key constraint violations
      if (selectedTrip) {
        await upsertTripInSupabase(selectedTrip);
      }

      // A. Upsert into 'bookings' table
      const { error: bookingErr } = await supabase.from('bookings').upsert([{
        id: newBooking.id,
        trip_id: newBooking.tripId,
        temple_name: newBooking.templeName,
        city: newBooking.city,
        travel_date: newBooking.travelDate,
        pickup_point: newBooking.pickupPoint,
        passengers: newBooking.passengers,
        selected_pooja_sets: newBooking.selectedPoojaSets,
        seat_numbers: newBooking.seatNumbers,
        pricing: newBooking.pricing,
        payment_status: newBooking.paymentStatus,
        payment_method: newBooking.paymentMethod,
        booking_date: newBooking.bookingDate || new Date().toISOString(),
        qr_code: newBooking.qrCode,
        status: newBooking.status,
        bus_number: newBooking.busNumber || 'TN 01 AK 7788',
        driver_name: newBooking.driverName || 'Murugan',
        driver_phone: newBooking.driverPhone || '+91 94440 12345',
        bus_location: newBooking.busLocation || null
      }]);

      if (bookingErr) {
        console.error("Error inserting booking into Supabase:", bookingErr);
      } else {
        console.log("Successfully saved booking to Supabase:", newBooking.id);
      }

      // B. Insert into 'booking_passengers' table (preserving exact sequential order)
      if (newBooking.passengers && newBooking.passengers.length > 0) {
        const passengerInserts = newBooking.passengers.map((p, idx) => ({
          booking_id: newBooking.id,
          name: p.name || `Devotee ${idx + 1}`,
          phone: p.phone || '',
          emergency_contact: p.emergencyContact || '',
          aadhar_number: p.aadharNumber || '',
          passenger_order: idx + 1
        }));
        const { error: passErr } = await supabase.from('booking_passengers').insert(passengerInserts);
        if (passErr) {
          console.warn("Retrying booking_passengers insert without order column:", passErr);
          const fallbackInserts = newBooking.passengers.map((p, idx) => ({
            booking_id: newBooking.id,
            name: p.name || `Devotee ${idx + 1}`,
            phone: p.phone || ''
          }));
          await supabase.from('booking_passengers').insert(fallbackInserts);
        }
      }

      // C. Insert into 'booking_poojas' table
      if (newBooking.selectedPoojaSets && newBooking.selectedPoojaSets.length > 0) {
        const poojaInserts = newBooking.selectedPoojaSets.map(p => ({
          booking_id: newBooking.id,
          pooja_id: p.poojaId,
          quantity: p.quantity,
          price_at_booking: p.price
        }));
        const { error: poojaErr } = await supabase.from('booking_poojas').insert(poojaInserts);
        if (poojaErr) console.error("Error inserting booking_poojas:", poojaErr);
      }

      // D. Update Trip Available Seats in DB
      const trip = trips.find(t => t.id === newBooking.tripId);
      if (trip) {
        await supabase.from('trips')
          .update({ available_seats: Math.max(0, trip.availableSeats - newBooking.passengers.length) })
          .eq('id', newBooking.tripId);
      }
    } catch (err) {
      console.error("Critical error saving booking to Supabase:", err);
    }
  };

  // Cancel Booking Handler
  const handleCancelBooking = async (bookingId: string) => {
    const bookingToCancel = bookings.find(b => b.id === bookingId);
    
    // Increase available seats back
    if (bookingToCancel && bookingToCancel.status !== 'Cancelled') {
      setTrips(prevTrips => prevTrips.map(t => 
        t.id === bookingToCancel.tripId 
          ? { ...t, availableSeats: Math.min(t.capacity, t.availableSeats + bookingToCancel.passengers.length) }
          : t
      ));
    }

    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'Cancelled', paymentStatus: 'Refunded' } : b))
    );

    // Persist status change to Supabase
    try {
      await supabase
        .from('bookings')
        .update({ status: 'Cancelled', payment_status: 'Refunded' })
        .eq('id', bookingId);
    } catch (err) {
      console.error("Error cancelling booking in Supabase:", err);
    }
  };

  // Search handler from Hero
  const handleHeroSearch = (destination: string, date: string, numPassengers: number) => {
    if (date) setTravelDate(date);
    if (numPassengers > 0) {
      setSeatCount(numPassengers);
      setPassengers(
        Array.from({ length: numPassengers }, () => ({
          name: '',
          age: '' as any,
          gender: '' as any,
          phone: '',
          emergencyContact: '',
          aadharNumber: ''
        }))
      );
    }
    setGlobalSearchQuery(destination);
    setCurrentTab('trips');
    startBookingFlow();
  };

  // Search handler from Navbar
  const handleNavbarSearch = (query: string) => {
    setGlobalSearchQuery(query);
    setCurrentTab('trips');
    setBookingFlowOpen(false); // Close wizard if open so they can see the full page results
  };

  const handleSelectTempleFromSearch = (temple: TempleDetail) => {
    setSelectedTempleDetail(temple);
  };

  const handleSelectLocationFromSearch = (location: string) => {
    setGlobalSearchQuery(location);
    setCurrentTab('temples'); // Show temples directory filtered by location
  };

  const handleSelectDateFromSearch = (date: string) => {
    // If it looks like a date, set it and open trips
    setTravelDate(date);
    setCurrentTab('trips');
    setBookingFlowOpen(false);
  };

  // FAQ items list
  const faqs = [
    {
      q: 'What is included in the Swaxthika Temple Day Trip package?',
      a: 'All packages include round-trip luxury AC Volvo/Mercedes bus transport, pre-booked Special Entry VIP darshan tokens, pure vegetarian breakfast and lunch, experienced tour escort guide, and foot care assistance at temple premises.'
    },
    {
      q: 'What is the required dress code for temple darshan?',
      a: 'Strict traditional Indian attire is mandatory as per temple board rules. Men must wear Dhoti with Kurta/Shirt or Utthareeyam. Women must wear Saree, Half-Saree, or Chudidhar with Dupatta. Jeans, shorts, and sleeveless tops are not allowed inside temple towers.'
    },
    {
      q: 'Is Aadhar Card mandatory for Tirupati and VIP Darshan passes?',
      a: 'Yes, original government-issued photo ID (Aadhar Card, Passport, or Voter ID) is strictly required by the temple administration at the VIP entry gates. Please carry your original ID during travel.'
    },
    {
      q: 'How are pooja sets delivered during the trip?',
      a: 'When you pre-book pooja sets during the booking process, your consecrated items (coconut, flowers, camphor, prasadam box) will be handed over to you directly by your Bus Captain before reaching the temple.'
    },
    {
      q: 'What is the cancellation and refund policy?',
      a: 'We offer a 100% full refund for cancellations made 24 hours prior to departure. 50% refund is issued for cancellations made within 12-24 hours. Refunds are processed instantly back to your original payment mode.'
    }
  ];

  // Dedicated Admin Portal & Verification Checkpoint Routing
  const isConsoleRoute = window.location.pathname.toLowerCase().includes('/console');
  const isAdminRoute = window.location.pathname.toLowerCase().includes('/admin') || currentTab === 'admin' || currentTab === 'console' || isAdmin;
  const isAuthenticatedAdmin = localStorage.getItem('swaxthika_admin_authenticated') === 'true' || isAdmin;

  if (isConsoleRoute || isAdminRoute) {
    if (!isAuthenticatedAdmin) {
      // Verification Checkpoint on /console
      return (
        <div className="min-h-screen bg-[#3B2A22] flex items-center justify-center font-['Inter',sans-serif]">
          <AdminLoginModal
            isOpen={true}
            isDedicatedPage={true}
            onClose={() => {
              window.history.pushState({}, '', '/');
              setIsAdmin(false);
              setCurrentTab('home');
            }}
            onAdminLoginSuccess={() => {
              localStorage.setItem('swaxthika_admin_authenticated', 'true');
              setIsAdmin(true);
              setCurrentTab('admin');
              setAdminAuthOpen(false);
              window.location.href = '/admin';
            }}
          />
        </div>
      );
    }

    // Authenticated Admin -> Force browser address bar URL to /admin
    if (window.location.pathname.toLowerCase() !== '/admin') {
      window.history.replaceState({}, '', '/admin');
    }

    return (
      <div className="min-h-screen bg-[#FBF4E7] text-[#3B2A22] flex flex-col justify-between font-['Inter',sans-serif]">
        {/* Dedicated Admin Portal Top Header */}
        <header className="bg-[#5C1A1A] text-white border-b-2 border-[#C79A3B] px-4 sm:px-6 py-3.5 flex items-center justify-between shadow-xl sticky top-0 z-40">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.history.pushState({}, '', '/admin')}>
            <div className="w-10 h-10 rounded-xl bg-[#FBF4E7] p-1 border border-[#C79A3B] shadow-md flex items-center justify-center">
              <img src="/admin-logo.png" alt="Swaxthika Admin" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="font-heading font-extrabold text-lg sm:text-xl text-[#FBF4E7]">
                Swaxthika Admin Portal
              </h1>
              <p className="text-[10px] text-[#C79A3B] uppercase tracking-wider font-bold -mt-0.5">
                Restricted Admin Portal • v2.4
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                localStorage.removeItem('swaxthika_admin_authenticated');
                setIsAdmin(false);
                setCurrentTab('home');
                window.history.pushState({}, '', '/');
              }}
              className="bg-[#A6231A] hover:bg-[#801B14] text-white px-3.5 py-1.5 rounded-xl text-xs font-extrabold border border-[#C79A3B]/60 shadow-md flex items-center space-x-1 transition-all"
            >
              <span>Exit Admin Portal & Lock</span>
            </button>
          </div>
        </header>

        {/* Dedicated Admin Portal Content */}
        <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-6">
          <AdminDashboard
            trips={trips}
            setTrips={setTrips}
            bookings={bookings}
            setBookings={setBookings}
            poojaSets={poojaSets}
            setPoojaSets={setPoojaSets}
          />
        </main>

        {/* Dedicated Admin Portal Footer */}
        <footer className="bg-[#3B2A22] text-[#FBF4E7]/70 py-3.5 px-6 border-t border-[#C79A3B]/30 text-center text-xs font-medium">
          Swaxthika Travel Admin Portal © 2026. Confidential System — Authorized Operations Personnel Only.
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF4E7] text-[#3B2A22] flex flex-col justify-between font-['Inter',sans-serif]">
      
      {/* Sticky Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        bookingCount={bookings.filter((b) => b.status === 'Upcoming').length}
        openBookingFlow={startBookingFlow}
        openUserProfile={() => setUserProfileOpen(true)}
        currentUser={user}
        onOpenCustomerAuth={() => setCustomerAuthOpen(true)}
        onOpenAdminAuth={() => setAdminAuthOpen(true)}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        onSearch={handleNavbarSearch}
        temples={temples}
        trips={trips}
        onSelectTemple={handleSelectTempleFromSearch}
        onSelectDate={handleSelectDateFromSearch}
        onSelectLocation={handleSelectLocationFromSearch}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        
        {/* Public Devotee Booking Portal View */}
        <>
            {isLoadingData && (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-10 h-10 border-4 border-[#C79A3B] border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-[#5C1A1A] font-bold text-sm">Syncing with secure servers...</p>
              </div>
            )}

            {/* HOME TAB VIEW */}
            {currentTab === 'home' && !isLoadingData && (
              <div className="space-y-12 pb-12">
                
                {/* Hero Section */}
                <Hero 
                  onSearch={handleHeroSearch} 
                  openBookingFlow={startBookingFlow} 
                  openCustomPackageBuilder={() => setShowCustomPackageModal(true)}
                />



                {/* Popular Temples Directory Section */}
                <section className="bg-[#FBF4E7] text-[#3B2A22] pt-0 pb-12">
                  
                  {/* Decorative Full-Width Banner with CTA */}
                  <div className="w-full relative mb-12 min-h-[250px] sm:min-h-[300px] md:h-[450px] lg:h-[500px] border-b-2 border-[#C79A3B]/30 shadow-sm overflow-hidden flex items-center justify-center bg-[#FBF4E7]">
                    {/* Full Background Image */}
                    <div className="absolute inset-0 w-full h-full">
                      <img 
                        src="./sacred-banner-bg.jpg" 
                        alt="Sacred Journey Banner" 
                        className="w-full h-full object-contain md:object-cover md:object-center opacity-70 md:opacity-100"
                      />
                    </div>

                    <div className="relative z-10 flex flex-col items-center justify-center text-center px-2 sm:px-4 w-full h-full">
                      <h2 className="font-heading font-extrabold text-xl sm:text-3xl md:text-5xl lg:text-6xl text-[#5C1A1A] mb-3 sm:mb-6 drop-shadow-md">
                        Begin Your Sacred Journey
                      </h2>
                      <div className="flex flex-row justify-center">
                        <button
                          onClick={() => {
                            setCurrentTab('trips');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-3 py-1.5 sm:px-6 sm:py-2.5 md:px-8 md:py-3 rounded-lg sm:rounded-xl text-[10px] sm:text-sm md:text-base font-heading font-extrabold border sm:border-2 border-[#C79A3B] shadow-lg sm:shadow-xl transition-all hover:scale-105 uppercase tracking-wide whitespace-nowrap w-fit"
                        >
                          Book My Trip
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                      <span className="bg-[#A6231A] text-white text-[10px] font-bold px-3 py-1 rounded uppercase tracking-wider">
                        Ancient Dravidian Shrines
                      </span>
                      <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-[#5C1A1A]">
                        Sacred Temple Destinations
                      </h2>
                      <p className="text-xs text-[#6E655D]">
                        Learn about ancient history, pooja timings, gopuram architecture, and dress code for South India's holiest shrines.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {temples.slice(0, 4).map((temple) => (
                        <div
                          key={temple.id}
                          className="bg-white rounded-2xl border border-[#C79A3B]/40 p-5 space-y-3 shadow-sm hover:shadow-md hover:border-[#C79A3B] transition-all cursor-pointer group"
                          onClick={() => setSelectedTempleDetail(temple)}
                        >
                          <div className="h-40 rounded-xl overflow-hidden relative">
                            <img src={temple.bannerImage || './trip-shape-1.jpg'} alt={temple.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute bottom-3 left-3 text-white space-y-0.5">
                              <span className="text-[10px] text-[#C79A3B] font-bold uppercase">{temple.state}</span>
                              <h3 className="font-heading font-bold text-lg text-white">{temple.name}</h3>
                            </div>
                          </div>

                          <p className="text-xs text-[#6E655D] line-clamp-2">{temple.history}</p>

                          <div className="flex justify-between items-center text-xs pt-1 border-t border-[#C79A3B]/20">
                            <span className="text-[#C79A3B] font-bold mt-2">★ {temple.rating} / 5.0 Rating</span>
                            <span className="text-[#A6231A] font-bold group-hover:text-[#5C1A1A] flex items-center space-x-1 mt-2">
                              <span>View History & Pooja Schedule</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="text-center pt-6">
                      <button
                        onClick={() => {
                          setCurrentTab('temples');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="sacred-btn bg-white hover:bg-[#FBF4E7] text-[#5C1A1A] px-8 py-3 rounded-xl text-sm font-heading font-extrabold border-2 border-[#C79A3B] shadow-sm transition-all hover:scale-105 uppercase tracking-wide inline-flex items-center space-x-2"
                      >
                        <span>View All Sacred Temples</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </section>

                {/* Devotee Testimonials */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                  <div className="text-center space-y-1">
                    <span className="text-xs font-bold text-[#A6231A] uppercase tracking-wider">Devotee Blessings</span>
                    <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#5C1A1A]">Devotee Experiences & Reviews</h2>
                  </div>

                  <div className="relative max-w-4xl mx-auto px-4 md:px-12">
                    <div className="overflow-hidden rounded-3xl">
                      <div 
                        className="flex transition-transform duration-700 ease-in-out" 
                        style={{ transform: `translateX(-${testimonialIndex * 100}%)` }}
                      >
                        {TESTIMONIALS.map((review, idx) => (
                          <div key={idx} className="w-full shrink-0 px-2 py-4">
                            <div className="sacred-card flex flex-col justify-center items-center text-center bg-white p-8 md:p-12 rounded-3xl border-2 border-[#C79A3B]/40 space-y-6 shadow-lg relative min-h-[300px]">
                              <p className="text-[#3B2A22] font-extrabold text-lg md:text-xl leading-relaxed drop-shadow-sm px-2 italic">"{review.comment}"</p>
                              <div className="pt-4 border-t-2 border-[#C79A3B]/30 w-16 mx-auto"></div>
                              <div>
                                <strong className="block text-[#A6231A] font-heading font-extrabold text-xl md:text-2xl drop-shadow-sm">{review.name}</strong>
                                <span className="text-xs md:text-sm text-[#5C1A1A] font-bold mt-2 block uppercase tracking-wider">{review.trip} <br className="md:hidden" /> <span className="hidden md:inline">•</span> {review.location}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Navigation Buttons */}
                    <button 
                      onClick={() => setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                      className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white text-[#5C1A1A] p-2 rounded-full shadow-lg border border-[#C79A3B]/30 hover:bg-[#FBF4E7] transition-all z-10"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={() => setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                      className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-white text-[#5C1A1A] p-2 rounded-full shadow-lg border border-[#C79A3B]/30 hover:bg-[#FBF4E7] transition-all z-10"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>

                    {/* Dots */}
                    <div className="flex justify-center space-x-2 mt-6">
                      {TESTIMONIALS.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setTestimonialIndex(idx)}
                          className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${testimonialIndex === idx ? 'bg-[#A6231A] w-6' : 'bg-[#C79A3B]/50 hover:bg-[#C79A3B]'}`}
                        />
                      ))}
                    </div>
                  </div>
                </section>

                {/* FAQ Accordion Section */}
                <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                  <div className="text-center space-y-1">
                    <span className="text-xs font-bold text-[#A6231A] uppercase tracking-wider">Devotee Assistance</span>
                    <h2 className="font-heading font-extrabold text-2xl text-[#5C1A1A]">Frequently Asked Questions</h2>
                  </div>

                  <div className="space-y-3">
                    {faqs.map((faq, idx) => (
                      <div key={idx} className="bg-white rounded-xl border border-[#C79A3B]/30 overflow-hidden shadow-sm">
                        <button
                          onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                          className="w-full p-4 text-left font-bold text-xs sm:text-sm text-[#3B2A22] flex justify-between items-center hover:bg-[#FBF4E7]/50"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown className={`w-4 h-4 text-[#A6231A] transition-transform ${openFaqIndex === idx ? 'rotate-180' : ''}`} />
                        </button>
                        {openFaqIndex === idx && (
                          <div className="p-4 pt-0 text-xs text-[#6E655D] leading-relaxed border-t border-gray-100">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

              </div>
            )}

            {/* TEMPLES DIRECTORY TAB */}
            {currentTab === 'temples' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                <div className="text-center space-y-2 mb-6">
                  <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#5C1A1A] drop-shadow-sm flex items-center justify-center gap-3">
                    <Sparkles className="w-8 h-8 text-[#C79A3B]" />
                    <span>Sacred Temples Directory</span>
                  </h1>
                  <p className="text-sm font-bold text-[#5C1A1A]">Explore ancient South Indian shrines, gopuram architecture, and pooja schedules.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {temples
                    .filter(t => !globalSearchQuery || (t.city || '').toLowerCase().includes(globalSearchQuery.toLowerCase()) || (t.state || '').toLowerCase().includes(globalSearchQuery.toLowerCase()) || (t.name || '').toLowerCase().includes(globalSearchQuery.toLowerCase()))
                    .map((temple) => (
                    <div key={temple.id} className="bg-white rounded-xl border border-[#C79A3B]/30 overflow-hidden p-5 space-y-3 shadow-sm hover:shadow-md transition-shadow">
                      <div className="aspect-square rounded-lg overflow-hidden relative">
                        <img src={temple.bannerImage || './trip-shape-2.jpg'} alt={temple.name} className="w-full h-full object-cover" />
                      </div>
                      <h2 className="font-heading font-bold text-lg text-[#5C1A1A]">{temple.name}</h2>
                      <p className="text-xs text-[#6E655D]">{temple.history}</p>
                      <button
                        onClick={() => setSelectedTempleDetail(temple)}
                        className="sacred-btn bg-[#A6231A] text-white px-4 py-2 rounded-lg text-xs font-bold"
                      >
                        View Full Temple History
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SACRED DHARISANAM TIMINGS & VIP PASS TAB */}
            {currentTab === 'dharisanam' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
                {/* Page Header */}
                <div className="text-center max-w-3xl mx-auto space-y-3">
                  <span className="bg-[#A6231A] text-white text-[11px] font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#C79A3B]/40 shadow-sm inline-flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#C79A3B]" />
                    <span>Divine Queue & Seva Timings</span>
                  </span>

                  <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#5C1A1A]">
                    Sacred Temple Dharisanam Timings & VIP Passes
                  </h1>

                  <p className="text-xs sm:text-sm text-[#6E655D] leading-relaxed font-medium">
                    Official daily queue schedules, Suprabhata Seva hours, Special VIP Darshanam slots, and temple dress code guidelines for South India's divine shrines.
                  </p>
                </div>

                {/* Temple Dharisanam Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {temples.map((temple) => (
                    <div key={temple.id} className="bg-white rounded-3xl border-2 border-[#C79A3B]/40 shadow-lg overflow-hidden flex flex-col justify-between hover:border-[#C79A3B] transition-all">
                      
                      {/* Card Banner Image */}
                      <div className="h-48 relative overflow-hidden">
                        <img src={temple.bannerImage} alt={temple.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white space-y-0.5">
                          <span className="text-[10px] text-[#C79A3B] font-bold uppercase tracking-wider">{temple.city}, {temple.state}</span>
                          <h3 className="font-heading font-extrabold text-xl text-white">{temple.name}</h3>
                        </div>
                        <span className="absolute top-4 right-4 bg-[#5C1A1A] text-[#C79A3B] font-extrabold text-xs px-3 py-1 rounded-full border border-[#C79A3B]/50 shadow-md">
                          ★ {temple.rating} / 5.0
                        </span>
                      </div>

                      {/* Darshanam Slots Table */}
                      <div className="p-5 space-y-4 text-xs">
                        <div className="space-y-2">
                          <h4 className="font-heading font-bold text-sm text-[#5C1A1A] flex items-center space-x-1.5 border-b border-[#C79A3B]/20 pb-2">
                            <Clock className="w-4 h-4 text-[#A6231A]" />
                            <span>Daily Darshanam & Pooja Timings</span>
                          </h4>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                            {temple.poojaTimings.map((pt, idx) => (
                              <div key={idx} className="bg-[#FBF4E7] p-2.5 rounded-xl border border-[#C79A3B]/30 flex flex-col justify-center">
                                <span className="font-bold text-[#5C1A1A] text-[11px]">{pt.name}</span>
                                <span className="text-[11px] text-[#A6231A] font-extrabold mt-0.5">{pt.time}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Dress Code Note */}
                        <div className="bg-[#5C1A1A]/5 border border-[#C79A3B]/30 rounded-xl p-3 flex items-start space-x-2 text-[11px] text-[#5C1A1A]">
                          <ShieldCheck className="w-4 h-4 text-[#A6231A] shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold block">Temple Dress Code:</span>
                            <span className="text-[#6E655D]">{temple.dressCode}</span>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="p-4 bg-[#FBF4E7]/50 border-t border-[#C79A3B]/20 flex flex-col sm:flex-row gap-2">
                        <button
                          onClick={() => {
                            setSelectedTempleDetail(temple);
                          }}
                          className="flex-1 sacred-btn bg-white hover:bg-[#FBF4E7] text-[#5C1A1A] py-2.5 rounded-xl font-extrabold text-xs border border-[#C79A3B]/40 shadow-sm flex items-center justify-center space-x-1"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-[#A6231A]" />
                          <span>Full Schedule & History</span>
                        </button>

                        <button
                          onClick={() => {
                            const targetTrip = trips.find(t => t.templeName.toLowerCase().includes(temple.name.split(' ')[0].toLowerCase())) || trips[0];
                            startBookingFlow(targetTrip?.id);
                          }}
                          className="flex-1 sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white py-2.5 rounded-xl font-extrabold text-xs border border-[#C79A3B] shadow-md flex items-center justify-center space-x-1"
                        >
                          <Ticket className="w-3.5 h-3.5 text-[#C79A3B]" />
                          <span>Book VIP Darshanam Trip</span>
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TRIPS & MULTI-STEP BOOKING PAGE */}
            {currentTab === 'trips' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                <Step1ChooseTrip
                  trips={trips}
                  onProceedWithCart={handleProceedWithCart}
                  onViewDetails={(trip) => {
                    setSelectedPackageTripForDetails(trip);
                  }}
                  initialSearchTerm={globalSearchQuery}
                />
              </div>
            )}

            {/* POOJA SHOP TAB */}
            {currentTab === 'pooja-sets' && (
                <PoojaShop 
                  poojaSets={poojaSets} 
                  openBookingFlow={startBookingFlow} 
                  onCheckout={handlePaymentComplete}
                />
            )}

            {/* MY BOOKINGS TAB */}
            {currentTab === 'my-bookings' && (
              <MyBookings
                bookings={bookings}
                onCancelBooking={handleCancelBooking}
                onTrackBus={(b) => setTrackingBooking(b)}
                openBookingFlow={startBookingFlow}
              />
            )}

            {/* ABOUT US TAB */}
            {currentTab === 'about' && (
              <AboutUs openBookingFlow={startBookingFlow} />
            )}

            {/* CONTACT US TAB */}
            {currentTab === 'contact' && (
              <ContactUs />
            )}
          </>

      </main>

      {/* Footer */}
      {!isAdmin && (
        <Footer setCurrentTab={setCurrentTab} openBookingFlow={startBookingFlow} />
      )}

      {/* MULTI-STEP BOOKING WIZARD MODAL */}
      {bookingFlowOpen && (
        <div 
          ref={modalScrollRef}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm overflow-y-auto p-3 sm:p-6 animate-fadeIn"
        >
          <div className="bg-[#FBF4E7] w-full max-w-5xl mx-auto rounded-2xl border-2 border-[#C79A3B] shadow-2xl my-8 flex flex-col text-[#3B2A22]">
            
            {/* Modal Header & Progress Indicator */}
            <div className="bg-[#5C1A1A] text-white p-4 sm:p-5 border-b border-[#C79A3B]/40 relative rounded-t-2xl">
              {bookingStep > 1 && (
                <button
                  onClick={() => setBookingStep((bookingStep - 1) as 1 | 2 | 3 | 4)}
                  className="absolute top-4 left-4 text-white/80 hover:text-white p-1 rounded-full bg-white/10 flex items-center pr-3"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span className="text-xs font-bold ml-1">Back</span>
                </button>
              )}

              <button
                onClick={() => setBookingFlowOpen(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-full bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="max-w-2xl mx-auto space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#C79A3B]">
                  <span>Step {bookingStep} of 4</span>
                  <span className="text-white">
                    {bookingStep === 1 && 'Trip Details'}
                    {bookingStep === 2 && 'Seats & Passengers'}
                    {bookingStep === 3 && 'Pooja Sets'}
                    {bookingStep === 4 && 'Review & Payment'}
                  </span>
                </div>

                {/* Animated Progress Bar */}
                <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#C79A3B] to-[#A6231A] h-full transition-all duration-500"
                    style={{ width: `${(bookingStep / 4) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Step Component Viewport */}
            <div className="p-4 sm:p-6 flex-1">
              {bookingStep === 1 && selectedTrip && (
                <Step2TripDetails
                  trip={selectedTrip}
                  travelDate={travelDate}
                  setTravelDate={setTravelDate}
                  selectedPickup={selectedPickup}
                  setSelectedPickup={setSelectedPickup}
                  selectedDrop={selectedDrop}
                  setSelectedDrop={setSelectedDrop}
                  onContinue={() => setBookingStep(2)}
                  onBack={() => { setBookingFlowOpen(false); setCurrentTab('trips'); }}
                />
              )}

              {bookingStep === 2 && selectedTrip && (
                <Step3SeatsPassengers
                  trip={selectedTrip}
                  passengers={passengers}
                  setPassengers={setPassengers}
                  seatCount={seatCount}
                  setSeatCount={setSeatCount}
                  savedPassengers={user.savedPassengers}
                  onContinue={() => setBookingStep(3)}
                  onBack={() => setBookingStep(1)}
                />
              )}

              {bookingStep === 3 && (
                <Step4PoojaSets
                  poojaSets={poojaSets}
                  selectedPoojaSets={selectedPoojaSets}
                  setSelectedPoojaSets={setSelectedPoojaSets}
                  onContinue={() => setBookingStep(4)}
                  onBack={() => setBookingStep(2)}
                />
              )}

              {bookingStep === 4 && selectedTrip && (
                <Step5ReviewPayment
                  trip={selectedTrip}
                  travelDate={travelDate}
                  pickupPoint={selectedPickup}
                  passengers={passengers}
                  selectedPoojaSets={selectedPoojaSets}
                  pricing={calculatePricing()}
                  onPaymentComplete={handlePaymentComplete}
                  onBack={() => setBookingStep(3)}
                />
              )}
            </div>

          </div>
        </div>
      )}

      {/* BOOKING SUCCESS MODAL */}
      {confirmedBooking && (
        <BookingSuccessModal
          booking={confirmedBooking}
          onClose={() => setConfirmedBooking(null)}
          onTrackBus={(b) => setTrackingBooking(b)}
          onViewMyBookings={() => setCurrentTab('my-bookings')}
        />
      )}

      {/* TEMPLE DETAILS MODAL */}
      {selectedTempleDetail && (
        <TempleDetailsModal
          temple={selectedTempleDetail}
          trip={trips[0]}
          onClose={() => setSelectedTempleDetail(null)}
          onBookTrip={() => {
            setSelectedTempleDetail(null);
            startBookingFlow();
          }}
        />
      )}

      {/* USER PROFILE MODAL */}
      {userProfileOpen && user && (
        <UserProfileModal
          user={user}
          setUser={(updatedUserOrFn) => {
            const updated = typeof updatedUserOrFn === 'function' ? updatedUserOrFn(user) : updatedUserOrFn;
            setUser(updated);
            localStorage.setItem('swaxthika_current_user', JSON.stringify(updated));
          }}
          onClose={() => setUserProfileOpen(false)}
        />
      )}

      {/* LIVE BUS TRACKER MODAL */}
      {trackingBooking && (
        <BusTrackerModal
          booking={trackingBooking}
          onClose={() => setTrackingBooking(null)}
        />
      )}

      {/* CUSTOMER AUTH & ONBOARDING MODAL */}
      <CustomerAuthModal
        isOpen={customerAuthOpen}
        onClose={() => setCustomerAuthOpen(false)}
        currentUser={user}
        onLoginSuccess={(loggedUser) => {
          setUser(loggedUser);
          localStorage.setItem('swaxthika_current_user', JSON.stringify(loggedUser));
          if (loggedUser.savedPassengers?.length) {
            setPassengers(loggedUser.savedPassengers);
          }
        }}
        onLogout={() => {
          setUser(null);
          localStorage.removeItem('swaxthika_current_user');
          setPassengers([]);
          setSelectedPoojaSets([]);
        }}
      />

      {/* OPERATIONS CONSOLE LOGIN GATE & PROTECTION */}
      <AdminLoginModal
        isOpen={adminAuthOpen}
        onClose={() => {
          setAdminAuthOpen(false);
          if (!localStorage.getItem('swaxthika_admin_authenticated')) {
            window.history.pushState({}, '', '/');
            setIsAdmin(false);
          }
        }}
        isDedicatedPage={window.location.pathname.includes('/console') || window.location.pathname.includes('/admin')}
        onAdminLoginSuccess={() => {
          localStorage.setItem('swaxthika_admin_authenticated', 'true');
          setIsAdmin(true);
          setCurrentTab('admin');
          setAdminAuthOpen(false);
          window.location.href = '/admin';
        }}
      />

      {/* CUSTOM CIRCUIT PACKAGE BUILDER MODAL */}
      <CustomPackageBuilderModal
        isOpen={showCustomPackageModal}
        onClose={() => setShowCustomPackageModal(false)}
        temples={temples}
        onBookCustomPackage={(customTrip) => {
          setTrips(prev => [customTrip, ...prev]);
          setSelectedTrip(customTrip);
          setSelectedPickup(customTrip.pickupPoints[0] || '');
          setSelectedDrop(customTrip.dropPoints[0] || '');
          setSelectedPoojaSets([]);
          setBookingFlowOpen(true);
        }}
      />
      {/* PACKAGE CIRCUIT DETAILS MODAL */}
      {selectedPackageTripForDetails && (
        <PackageCircuitDetailsModal
          trip={selectedPackageTripForDetails}
          allTemples={temples}
          onClose={() => setSelectedPackageTripForDetails(null)}
          onBookPackage={(trip) => {
            setSelectedPackageTripForDetails(null);
            handleProceedWithCart(trip);
          }}
        />
      )}

    </div>
  );
}
