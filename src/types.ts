/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'traveler' | 'guide' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  nationality?: string;
  profilePicture?: string;
  role: UserRole;
}

export interface Review {
  id: string;
  userId?: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Guide {
  id: string;
  name: string;
  bio: string;
  photo: string;
  city: string;
  languages: string[];
  experienceYears: number;
  hourlyRate: number;
  dailyRate: number;
  rating: number;
  reviewsCount: number;
  availability?: string[]; // ['2026-04-29', '2026-04-30', ...]
  reviews?: Review[];
  verified?: boolean;
}

export interface ItineraryItem {
  day: number;
  title: string;
  description: string;
  activities?: string[];
}

export interface TravelPackage {
  id: string;
  title: string;
  description: string;
  city: string;
  durationDays: number;
  price: number;
  image: string;
  itinerary: ItineraryItem[];
  includes: string[];
  highlights: string[];
  route?: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface TravelerDetails {
  nationality: string;
  pickupLocation: string;
  arrivalTime: string;
  emergencyContact: string;
}

export interface Booking {
  id: string;
  userId: string;
  guideId?: string;
  packageId?: string;
  type: 'guide' | 'package';
  date: string;
  duration?: number; // hours or days depending on context
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
  travelerDetails?: TravelerDetails;
  guideLanguage?: string;
  foodPreference?: string;
}

export interface Group {
  id: string;
  creatorId: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  maxMembers: number;
  members: string[]; // user IDs
  status: 'active' | 'completed';
}
