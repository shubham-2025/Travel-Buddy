/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { PackageListing, GuideListing } from './components/ListingPages';
import { PackageDetail, GuideProfile } from './components/DetailViews';
import { BookingFlow } from './components/BookingFlow';
import { Dashboards } from './components/Dashboards';
import { User, Booking, TravelPackage, Guide } from './types';
import { MOCK_GUIDES, MOCK_PACKAGES } from './constants';

type AppView = 'home' | 'packages' | 'guides' | 'dashboard' | 'admin' | 'package_detail' | 'guide_profile' | 'booking';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(null);
  const [bookingTarget, setBookingTarget] = useState<{type: 'guide' | 'package', item: Guide | TravelPackage} | null>(null);

  const [user] = useState<User>(() => {
    const saved = localStorage.getItem('tf_user');
    return saved ? JSON.parse(saved) : { id: 'u1', name: 'James Wilson', email: 'james.w@traveler.com', role: 'traveler' };
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('tf_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('tf_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('tf_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const handleCreateBooking = (details: any) => {
    if (!bookingTarget) return;

    const newBooking: Booking = {
      id: `b${Date.now()}`,
      userId: user.id,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      type: bookingTarget.type,
      date: details.date || new Date().toISOString(),
      totalPrice: bookingTarget.type === 'guide' ? (bookingTarget.item as Guide).dailyRate : (bookingTarget.item as TravelPackage).price,
      guideId: bookingTarget.type === 'guide' ? bookingTarget.item.id : undefined,
      packageId: bookingTarget.type === 'package' ? bookingTarget.item.id : undefined,
      travelerDetails: {
        nationality: details.nationality,
        pickupLocation: details.pickupLocation,
        arrivalTime: details.arrivalTime,
        emergencyContact: details.emergencyContact
      }
    };

    setBookings([newBooking, ...bookings]);
    navigateTo('dashboard');
  };

  const navigateTo = (newView: AppView) => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-natural-base flex flex-col font-sans selection:bg-natural-accent/10 selection:text-natural-accent">
      <Navbar 
        currentView={view} 
        setView={navigateTo} 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div key="home" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Home 
                onExplorePackages={() => navigateTo('packages')}
                onBookGuide={() => navigateTo('guides')}
                featuredPackages={MOCK_PACKAGES.slice(0, 3)}
                onSelectPackage={(pkg) => { setSelectedPackage(pkg); navigateTo('package_detail'); }}
              />
            </motion.div>
          )}

          {view === 'packages' && (
            <motion.div key="packages" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <PackageListing 
                packages={MOCK_PACKAGES}
                onSelectPackage={(pkg) => { setSelectedPackage(pkg); navigateTo('package_detail'); }}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            </motion.div>
          )}

          {view === 'guides' && (
            <motion.div key="guides" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <GuideListing 
                guides={MOCK_GUIDES}
                onSelectGuide={(g) => { setSelectedGuide(g); navigateTo('guide_profile'); }}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            </motion.div>
          )}

          {view === 'package_detail' && selectedPackage && (
            <motion.div key="p_detail" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <PackageDetail 
                item={selectedPackage}
                onBook={() => { setBookingTarget({ type: 'package', item: selectedPackage }); navigateTo('booking'); }}
                onCustomize={() => alert('Customization feature coming soon!')}
              />
            </motion.div>
          )}

          {view === 'guide_profile' && selectedGuide && (
            <motion.div key="g_profile" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <GuideProfile 
                guide={selectedGuide}
                onBook={() => { setBookingTarget({ type: 'guide', item: selectedGuide }); navigateTo('booking'); }}
              />
            </motion.div>
          )}

          {view === 'booking' && bookingTarget && (
            <motion.div key="booking" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <BookingFlow 
                type={bookingTarget.type}
                item={bookingTarget.item}
                onConfirm={handleCreateBooking}
                onCancel={() => navigateTo('dashboard')}
              />
            </motion.div>
          )}

          {view === 'dashboard' && (
            <motion.div key="dashboard" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Dashboards 
                role="traveler"
                user={user}
                bookings={bookings}
              />
            </motion.div>
          )}

          {view === 'admin' && (
            <motion.div key="admin" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Dashboards 
                role="admin"
                user={user}
                bookings={bookings}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
