"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaUser, FaEnvelope, FaCheckCircle, FaClock, FaQuoteLeft, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';

// Define types
type WorkshopSlot = {
  id: string;
  date: string;
  time: string;
  status: 'available' | 'booked';
  instructor: string;
};

type BookingForm = {
  name: string;
  email: string;
};

export default function Home() {
  // Dummy workshop slots data
  const [workshopSlots, setWorkshopSlots] = useState<WorkshopSlot[]>([
    { id: '1', date: '2024-12-01', time: '10:00 AM', status: 'available', instructor: 'Sarah Johnson' },
    { id: '2', date: '2024-12-01', time: '2:00 PM', status: 'available', instructor: 'Sarah Johnson' },
    { id: '3', date: '2024-12-02', time: '10:00 AM', status: 'booked', instructor: 'Sarah Johnson' },
    { id: '4', date: '2024-12-03', time: '10:00 AM', status: 'available', instructor: 'Michael Chen' },
    { id: '5', date: '2024-12-05', time: '2:00 PM', status: 'available', instructor: 'Michael Chen' },
    { id: '6', date: '2024-12-07', time: '10:00 AM', status: 'available', instructor: 'Emma Rodriguez' },
  ]);

  const [selectedSlot, setSelectedSlot] = useState<WorkshopSlot | null>(null);
  const [bookingForm, setBookingForm] = useState<BookingForm>({ name: '', email: '' });
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string }>({});

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const errors: { name?: string; email?: string } = {};
    if (!bookingForm.name.trim()) errors.name = 'Name is required';
    if (!bookingForm.email.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingForm.email)) errors.email = 'Invalid email format';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle booking submission
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    // Set loading state
    setBookingStatus('loading');
    
    // Simulate booking process
    setTimeout(() => {
      // Simulate success
      setBookingStatus('success');
      
      // Update slot status to booked
      if (selectedSlot) {
        setWorkshopSlots(prev => 
          prev.map(slot => 
            slot.id === selectedSlot.id ? { ...slot, status: 'booked' } : slot
          )
        );
        
        // Reset form
        setBookingForm({ name: '', email: '' });
      }
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setSelectedSlot(null);
        setBookingStatus('idle');
      }, 5000);
    }, 2000);
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-emerald-50 to-purple-50 font-sans">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center px-4 py-16 md:py-24 bg-gradient-to-br from-indigo-900 via-indigo-800 to-emerald-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Transform Your <span className="text-emerald-400">Skills</span> with Expert-Led Workshops
            </h1>
            <p className="text-xl md:text-2xl text-indigo-100 mb-10 max-w-2xl mx-auto">
              Join our exclusive workshops led by industry experts and gain practical knowledge that advances your career.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-full text-lg shadow-lg"
                onClick={() => document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Book Your Spot
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white/10 text-white font-semibold rounded-full text-lg"
                onClick={() => document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About/Details Section */}
      <section id="about-section" className="py-20 bg-transparent relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-5xl mx-auto p-6 rounded-3xl bg-white/80 backdrop-blur-sm shadow-xl border border-white/50"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 relative">
                  What You&apos;ll Learn in Our Workshops
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Our workshops are designed to provide hands-on experience and real-world applications. You&apos;ll learn from industry experts who&apos;ve successfully implemented these concepts in top companies.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start group">
                    <div className="relative flex-shrink-0 mr-3">
                      <div className="absolute -top-1 -left-1 w-6 h-6 bg-emerald-400 rounded-full opacity-30 group-hover:animate-ping"></div>
                      <FaCheckCircle className="text-emerald-500 text-xl mt-1 relative z-10" />
                    </div>
                    <span className="text-gray-700 group-hover:text-gray-900 transition-colors">Practical skills you can apply immediately</span>
                  </li>
                  <li className="flex items-start group">
                    <div className="relative flex-shrink-0 mr-3">
                      <div className="absolute -top-1 -left-1 w-6 h-6 bg-emerald-400 rounded-full opacity-30 group-hover:animate-ping"></div>
                      <FaCheckCircle className="text-emerald-500 text-xl mt-1 relative z-10" />
                    </div>
                    <span className="text-gray-700 group-hover:text-gray-900 transition-colors">Access to our expert instructors</span>
                  </li>
                  <li className="flex items-start group">
                    <div className="relative flex-shrink-0 mr-3">
                      <div className="absolute -top-1 -left-1 w-6 h-6 bg-emerald-400 rounded-full opacity-30 group-hover:animate-ping"></div>
                      <FaCheckCircle className="text-emerald-500 text-xl mt-1 relative z-10" />
                    </div>
                    <span className="text-gray-700 group-hover:text-gray-900 transition-colors">Resource materials and follow-up support</span>
                  </li>
                  <li className="flex items-start group">
                    <div className="relative flex-shrink-0 mr-3">
                      <div className="absolute -top-1 -left-1 w-6 h-6 bg-emerald-400 rounded-full opacity-30 group-hover:animate-ping"></div>
                      <FaCheckCircle className="text-emerald-500 text-xl mt-1 relative z-10" />
                    </div>
                    <span className="text-gray-700 group-hover:text-gray-900 transition-colors">Networking opportunities with professionals</span>
                  </li>
                </ul>
              </div>
              <div className="order-first md:order-last">
                <div className="relative overflow-hidden rounded-3xl shadow-lg">
                  <div className="aspect-video bg-gradient-to-br from-indigo-200 to-emerald-200 rounded-3xl overflow-hidden">
                    <img 
                      src="/workshop-about.jpg" 
                      alt="Workshop session with participants learning new skills"
                      className="w-full h-full object-cover"
                      width={600}
                      height={400}
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking-section" className="py-20 bg-transparent relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-4000"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-6xl mx-auto p-6 rounded-3xl bg-white/80 backdrop-blur-sm shadow-xl border border-white/50"
          >
            <div className="text-center mb-16 relative">
              <div className="relative">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-emerald-400 rounded-full opacity-10 blur-xl -z-10"></div>
                <div className="absolute top-8 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-emerald-300 rounded-full opacity-30 -z-10 animate-pulse"></div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 relative z-10">
                Upcoming Workshop Sessions
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Select a convenient time slot and book your spot in our expert-led workshops.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {workshopSlots.map((slot) => (
                <motion.div
                  key={slot.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: parseInt(slot.id) * 0.1 }}
                  className={`p-6 rounded-2xl shadow-lg ${
                    slot.status === 'booked' 
                      ? 'bg-gray-200 cursor-not-allowed' 
                      : 'bg-white hover:shadow-xl cursor-pointer border-2 border-indigo-100 hover:border-indigo-300'
                  } transition-all duration-300`}
                  onClick={() => {
                    if (slot.status === 'available') {
                      setSelectedSlot(slot);
                      setBookingStatus('idle');
                    }
                  }}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center text-gray-700 mb-2">
                        <FaCalendarAlt className="mr-2" />
                        <span className="font-semibold">{slot.date}</span>
                      </div>
                      <div className="flex items-center text-gray-700">
                        <FaClock className="mr-2" />
                        <span>{slot.time}</span>
                      </div>
                      <div className="mt-3 text-sm text-gray-600">
                        <span className="font-medium">Instructor:</span> {slot.instructor}
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      slot.status === 'booked' 
                        ? 'bg-red-100 text-red-800' 
                        : selectedSlot?.id === slot.id 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : 'bg-green-100 text-green-800'
                    }`}>
                      {slot.status === 'booked' ? 'Booked' : selectedSlot?.id === slot.id ? 'Selected' : 'Available'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {selectedSlot && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-12 bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto"
              >
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">
                    Booking Details
                  </h3>
                  <p className="text-gray-600 mt-2">
                    For workshop on <span className="font-semibold">{selectedSlot.date}</span> at <span className="font-semibold">{selectedSlot.time}</span>
                  </p>
                </div>

                {bookingStatus === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-10"
                  >
                    <FaCheckCircle className="text-6xl text-emerald-500 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      Booking Successful!
                    </h3>
                    <p className="text-gray-600 text-lg">
                      Thank you for booking. We&apos;ve sent a confirmation to your email.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleBookingSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="name" className="block text-gray-700 mb-2 font-medium">
                          Your Name
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={bookingForm.name}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-lg border ${
                              formErrors.name ? 'border-red-500' : 'border-gray-300'
                            } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent`}
                            placeholder="Enter your name"
                          />
                          <FaUser className="absolute right-3 top-3.5 text-gray-400" />
                        </div>
                        {formErrors.name && (
                          <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-gray-700 mb-2 font-medium">
                          Email Address
                        </label>
                        <div className="relative">
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={bookingForm.email}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-lg border ${
                              formErrors.email ? 'border-red-500' : 'border-gray-300'
                            } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent`}
                            placeholder="Enter your email"
                          />
                          <FaEnvelope className="absolute right-3 top-3.5 text-gray-400" />
                        </div>
                        {formErrors.email && (
                          <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-center gap-4 mt-6">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSlot(null);
                          setBookingStatus('idle');
                        }}
                        className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={bookingStatus === 'loading'}
                        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg disabled:opacity-70 flex items-center"
                      >
                        {bookingStatus === 'loading' ? (
                          <>
                            <span>Processing...</span>
                          </>
                        ) : (
                          'Confirm Booking'
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-transparent relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-10 left-10 w-96 h-96 bg-amber-400 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-rose-400 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto p-6 rounded-3xl bg-white/80 backdrop-blur-sm shadow-xl border border-white/50"
          >
            <div className="relative">
              <div className="relative">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-amber-400 rounded-full opacity-10 blur-xl -z-10"></div>
                <div className="absolute top-8 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-amber-300 rounded-full opacity-30 -z-10 animate-pulse"></div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-16 relative z-10">
                What Our Participants Say
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-indigo-50 rounded-2xl p-8 shadow-md">
                <FaQuoteLeft className="text-indigo-400 text-3xl mb-4" />
                <p className="text-gray-700 text-lg mb-6">
                  The workshop completely transformed my approach to project management. Practical strategies that I could implement the next day at my job.
                </p>
                <div className="flex items-center">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                  <div className="ml-4">
                    <p className="font-semibold text-gray-800">Alex Johnson</p>
                    <p className="text-gray-600">Product Manager</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-emerald-50 rounded-2xl p-8 shadow-md">
                <FaQuoteLeft className="text-emerald-400 text-3xl mb-4" />
                <p className="text-gray-700 text-lg mb-6">
                  The instructor was incredibly knowledgeable and patient. The concepts were explained so clearly that even complex topics felt accessible.
                </p>
                <div className="flex items-center">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                  <div className="ml-4">
                    <p className="font-semibold text-gray-800">Maria Rodriguez</p>
                    <p className="text-gray-600">UX Designer</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-transparent relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-1/3 w-96 h-96 bg-violet-400 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-fuchsia-400 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto p-6 rounded-3xl bg-white/80 backdrop-blur-sm shadow-xl border border-white/50"
          >
            <div className="relative">
              <div className="relative">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-violet-400 rounded-full opacity-10 blur-xl -z-10"></div>
                <div className="absolute top-8 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-violet-300 rounded-full opacity-30 -z-10 animate-pulse"></div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-16 relative z-10">
                Frequently Asked Questions
              </h2>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-bold text-lg text-gray-800 mb-2">What is included in the workshop?</h3>
                <p className="text-gray-600">
                  Each workshop includes hands-on exercises, resource materials, access to our online community, and a certificate of completion.
                </p>
              </div>
              
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-bold text-lg text-gray-800 mb-2">How long are the workshops?</h3>
                <p className="text-gray-600">
                  Most workshops are 4 hours long, divided into sessions with breaks. This ensures you stay engaged while learning effectively.
                </p>
              </div>
              
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-bold text-lg text-gray-800 mb-2">Do I need any prerequisites?</h3>
                <p className="text-gray-600">
                  Workshops are designed for various skill levels. Specific prerequisites, if any, are noted on each workshop description page.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-slate-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-stone-600 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 right-1/2 w-96 h-96 bg-gray-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <h3 className="text-xl font-bold mb-4">SkillSphere Hub</h3>
              <p className="text-gray-400">
                Empowering professionals with practical skills and knowledge for career growth.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Contact</h4>
              <p className="text-gray-400 mb-2">contact@skillspherehub.com</p>
              <p className="text-gray-400">+1 (123) 456-7890</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition">Workshops</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Instructors</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Resources</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">About Us</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition">
                  <FaInstagram className="text-2xl" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  <FaTwitter className="text-2xl" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  <FaLinkedin className="text-2xl" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
            <p>© {new Date().getFullYear()} SkillSphere Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
