import { create } from 'zustand';
import { users, items, bookings, communities, messages } from '../data/mockData';

interface User {
  id: string;
  phone: string;
  name: string;
  email: string;
  bio: string;
  avatar: string;
  communityId: string;
  rating: number;
  reviewCount: number;
  verifications: {
    phone: boolean;
    aadhaar: boolean;
    community: boolean;
  };
}

interface Item {
  id: string;
  title: string;
  description: string;
  category: string;
  ownerId: string;
  pricePerDay: number;
  approximateValue: number;
  securityDeposit: number;
  images: string[];
  rating: number;
  reviewCount: number;
  status: string;
  unavailableDates: string[];
}

interface Booking {
  id: string;
  itemId: string;
  renterId: string;
  ownerId: string;
  startDate: string;
  endDate: string;
  status: string;
  totalAmount: number;
  rentalFee: number;
  serviceFee: number;
  securityDeposit: number;
  pickupConfirmed: boolean;
  returnConfirmed: boolean;
  renterReview?: {
    rating: number;
    comment: string;
  };
}

interface Message {
  id: string;
  bookingId: string;
  senderId: string;
  receiverId: string;
  message: string;
  timestamp: string;
  read: boolean;
}

interface AppState {
  currentUser: User | null;
  users: User[];
  items: Item[];
  bookings: Booking[];
  communities: typeof communities;
  messages: Message[];
  verificationStep: number;
  isAuthenticated: boolean;

  login: (phone: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  addItem: (item: Omit<Item, 'id' | 'rating' | 'reviewCount' | 'status'>) => void;
  updateItem: (itemId: string, updates: Partial<Item>) => void;
  createBooking: (booking: Omit<Booking, 'id' | 'status' | 'pickupConfirmed' | 'returnConfirmed'>) => void;
  updateBooking: (bookingId: string, updates: Partial<Booking>) => void;
  sendMessage: (message: Omit<Message, 'id' | 'timestamp' | 'read'>) => void;
  setVerificationStep: (step: number) => void;
}

export const useStore = create<AppState>((set, get) => ({
  currentUser: null,
  users: users,
  items: items,
  bookings: bookings,
  communities: communities,
  messages: messages,
  verificationStep: 0,
  isAuthenticated: false,

  login: (phone: string) => {
    const user = users.find(u => u.phone === phone);
    if (user) {
      set({ currentUser: user, isAuthenticated: true });
    } else {
      const newUser: User = {
        id: `user-${Date.now()}`,
        phone,
        name: '',
        email: '',
        bio: '',
        avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=200',
        communityId: '',
        rating: 0,
        reviewCount: 0,
        verifications: {
          phone: true,
          aadhaar: false,
          community: false
        }
      };
      set(state => ({
        currentUser: newUser,
        users: [...state.users, newUser],
        isAuthenticated: true,
        verificationStep: 1
      }));
    }
  },

  logout: () => {
    set({ currentUser: null, isAuthenticated: false, verificationStep: 0 });
  },

  updateUser: (updates: Partial<User>) => {
    const currentUser = get().currentUser;
    if (!currentUser) return;

    const updatedUser = { ...currentUser, ...updates };
    set(state => ({
      currentUser: updatedUser,
      users: state.users.map(u => u.id === currentUser.id ? updatedUser : u)
    }));
  },

  addItem: (item) => {
    const currentUser = get().currentUser;
    if (!currentUser) return;

    const newItem: Item = {
      ...item,
      id: `item-${Date.now()}`,
      rating: 0,
      reviewCount: 0,
      status: 'active'
    };

    set(state => ({
      items: [...state.items, newItem]
    }));
  },

  updateItem: (itemId: string, updates: Partial<Item>) => {
    set(state => ({
      items: state.items.map(item =>
        item.id === itemId ? { ...item, ...updates } : item
      )
    }));
  },

  createBooking: (booking) => {
    const newBooking: Booking = {
      ...booking,
      id: `booking-${Date.now()}`,
      status: 'pending',
      pickupConfirmed: false,
      returnConfirmed: false
    };

    set(state => ({
      bookings: [...state.bookings, newBooking]
    }));
  },

  updateBooking: (bookingId: string, updates: Partial<Booking>) => {
    set(state => ({
      bookings: state.bookings.map(booking =>
        booking.id === bookingId ? { ...booking, ...updates } : booking
      )
    }));
  },

  sendMessage: (message) => {
    const newMessage: Message = {
      ...message,
      id: `msg-${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false
    };

    set(state => ({
      messages: [...state.messages, newMessage]
    }));
  },

  setVerificationStep: (step: number) => {
    set({ verificationStep: step });
  }
}));
