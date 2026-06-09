import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Calendar, MapPin, Users, Car, Phone, Mail, Clock, CheckCircle, X } from 'lucide-react';
import AvailabilityCalendar from '../../components/booking/AvailabilityCalendar';
import BookingForm from '../../components/booking/BookingForm';
import { useRouter } from '../../context/RouterContext';

const STEPS = [
  { id: 'date', title: 'Date & Time', icon: Calendar },
  { id: 'details', title: 'Trip Details', icon: MapPin },
  { id: 'customer', title: 'Customer Info', icon: Users },
  { id: 'summary', title: 'Review', icon: CheckCircle }
];

const BookingPage = () => {
  const { navigate } = useRouter();
  const [currentStep, setCurrentStep] = useState(() => {
    return localStorage.getItem('bookingStep') || 'date';
  });
  const [selectedSlot, setSelectedSlot] = useState(() => {
    const saved = localStorage.getItem('bookingSlot');
    return saved ? JSON.parse(saved) : { date: null, time: null };
  });
  const [bookingComplete, setBookingComplete] = useState(false);
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('bookingForm');
    return saved ? JSON.parse(saved) : {
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      pickupLocation: '',
      dropoffLocation: '',
      serviceType: 'Airport Transfer',
      priority: 'Standard',
      groupSize: 1,
      notes: '',
      guideRequired: false
    };
  });

  React.useEffect(() => {
    localStorage.setItem('bookingStep', currentStep);
  }, [currentStep]);

  React.useEffect(() => {
    localStorage.setItem('bookingSlot', JSON.stringify(selectedSlot));
  }, [selectedSlot]);

  React.useEffect(() => {
    localStorage.setItem('bookingForm', JSON.stringify(formData));
  }, [formData]);

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
  };

  const handleFormChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    const currentIndex = STEPS.findIndex(step => step.id === currentStep);
    if (currentIndex < STEPS.length - 1) {
      setCurrentStep(STEPS[currentIndex + 1].id);
    }
  };

  const handlePrev = () => {
    const currentIndex = STEPS.findIndex(step => step.id === currentStep);
    if (currentIndex > 0) {
      setCurrentStep(STEPS[currentIndex - 1].id);
    }
  };

  const handleBookingComplete = (bookingResponse) => {
    if (bookingResponse) {
      localStorage.setItem('lastBooking', JSON.stringify({
        id: bookingResponse.id,
        date: selectedSlot.date,
        time: selectedSlot.time,
        customerName: formData.customerName,
        reference: `BK${Date.now().toString().slice(-8)}`,
        created: new Date().toISOString()
      }));
    }
    setBookingComplete(true);
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 'date':
        return selectedSlot.date && selectedSlot.time;
      case 'details':
        return formData.pickupLocation && formData.dropoffLocation;
      case 'customer':
        return formData.customerName && formData.customerEmail && formData.customerPhone;
      case 'summary':
        return true;
      default:
        return false;
    }
  };

  if (bookingComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4"
      >
        <div className="max-w-2xl w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/50">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-0 w-80 h-80 bg-white rounded-full blur-3xl transform translate-x-1/3 translate-y-1/3"></div>
            </div>
            <div className="relative z-10">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center mx-auto mb-4 border border-white/30">
                <CheckCircle size={40} className="text-white" />
              </div>
              <h1 className="text-2xl font-bold mb-2">Booking Request Received!</h1>
              <p className="text-blue-100">
                Your request has been submitted. Our operations team will confirm within 30 minutes.
              </p>
            </div>
          </div>

          <div className="p-8 space-y-6">
            <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Clock size={20} className="text-blue-600" />
                What's Next?
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    1
                  </div>
                  <span className="text-gray-600 flex-1">
                    Our operations team reviews your booking request
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    2
                  </div>
                  <span className="text-gray-600 flex-1">
                    Driver and vehicle assignment based on availability
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    3
                  </div>
                  <span className="text-gray-600 flex-1">
                    You'll receive confirmation with driver details
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    4
                  </div>
                  <span className="text-gray-600 flex-1">
                    Driver contact information sent 2 hours before pickup
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-red-50/80 backdrop-blur-md rounded-2xl p-6 border border-red-100">
              <h4 className="text-lg font-semibold text-red-700 mb-2 flex items-center gap-2">
                <Phone size={20} />
                Emergency Contact
              </h4>
              <p className="text-red-600 font-semibold text-lg">
                +995 555-SHUTTLE
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={() => navigate('home')}
                className="flex-1 bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <ArrowLeft size={18} />
                Back to Home
              </button>
              <button
                onClick={() => {
                  localStorage.removeItem('bookingStep');
                  localStorage.removeItem('bookingSlot');
                  localStorage.removeItem('bookingForm');
                  setBookingComplete(false);
                  setCurrentStep('date');
                  setSelectedSlot({ date: null, time: null });
                  setFormData({
                    customerName: '',
                    customerEmail: '',
                    customerPhone: '',
                    pickupLocation: '',
                    dropoffLocation: '',
                    serviceType: 'Airport Transfer',
                    priority: 'Standard',
                    groupSize: 1,
                    notes: '',
                    guideRequired: false
                  });
                }}
                className="flex-1 bg-white text-gray-900 border-2 border-gray-900 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                New Booking
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50"
      >
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('home')}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all backdrop-blur-md"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back</span>
            </button>

            <h1 className="text-xl font-bold text-gray-900">
              Book Your Transfer
            </h1>

            <div className="w-10"></div>
          </div>
        </div>
      </motion.header>

      <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between gap-4">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = STEPS.findIndex(s => s.id === currentStep) > index;
              const isActive = step.id === currentStep;
              
              return (
                <div key={step.id} className="flex items-center gap-2">
                  <div className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                      isCompleted
                        ? 'bg-green-600 text-white'
                        : isActive
                        ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/20'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {isCompleted ? <CheckCircle size={18} /> : <Icon size={18} />}
                    </div>
                    <span className={`text-xs font-medium mt-2 ${
                      isActive ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  
                  {index < STEPS.length - 1 && (
                    <div className={`flex-1 h-1 transition-colors ${
                      isCompleted ? 'bg-green-600' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/50">
          <div className="p-8">
            <AnimatePresence mode="wait">
              {currentStep === 'date' && (
                <motion.div
                  key="date"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Select Date & Time
                    </h2>
                    <p className="text-gray-600">
                      Choose your preferred pickup date and time
                    </p>
                  </div>

                  <AvailabilityCalendar
                    onSelectSlot={handleSlotSelect}
                    selectedDate={selectedSlot.date}
                    selectedTime={selectedSlot.time}
                  />
                </motion.div>
              )}

              {currentStep === 'details' && (
                <motion.div
                  key="details"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Trip Details
                    </h2>
                    <p className="text-gray-600">
                      Provide pickup and drop-off locations
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <MapPin size={16} className="text-blue-600" />
                        Pickup Location
                      </label>
                      <input
                        type="text"
                        value={formData.pickupLocation}
                        onChange={(e) => handleFormChange('pickupLocation', e.target.value)}
                        placeholder="Enter pickup address"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white/60 backdrop-blur-md"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <MapPin size={16} className="text-green-600" />
                        Drop-off Location
                      </label>
                      <input
                        type="text"
                        value={formData.dropoffLocation}
                        onChange={(e) => handleFormChange('dropoffLocation', e.target.value)}
                        placeholder="Enter drop-off address"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white/60 backdrop-blur-md"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <Car size={16} className="text-purple-600" />
                        Service Type
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => handleFormChange('serviceType', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white/60 backdrop-blur-md"
                      >
                        <option value="Airport Transfer">Airport Transfer ($45)</option>
                        <option value="City Tour">City Tour ($150)</option>
                        <option value="Wine Tour">Wine Tour ($1200)</option>
                        <option value="Mountain Tour">Mountain Tour ($800)</option>
                        <option value="Adventure Tour">Adventure Tour ($600)</option>
                        <option value="Historical Tour">Historical Tour ($1200)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <Users size={16} className="text-orange-600" />
                        Group Size
                      </label>
                      <select
                        value={formData.groupSize}
                        onChange={(e) => handleFormChange('groupSize', parseInt(e.target.value))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white/60 backdrop-blur-md"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(size => (
                          <option key={size} value={size}>
                            {size} {size === 1 ? 'Person' : 'People'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 'customer' && (
                <motion.div
                  key="customer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Customer Information
                    </h2>
                    <p className="text-gray-600">
                      We'll never share your information with anyone else
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <Users size={16} className="text-blue-600" />
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={formData.customerName}
                        onChange={(e) => handleFormChange('customerName', e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white/60 backdrop-blur-md"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <Mail size={16} className="text-green-600" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.customerEmail}
                        onChange={(e) => handleFormChange('customerEmail', e.target.value)}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white/60 backdrop-blur-md"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <Phone size={16} className="text-purple-600" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.customerPhone}
                        onChange={(e) => handleFormChange('customerPhone', e.target.value)}
                        placeholder="+995 555 000 000"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white/60 backdrop-blur-md"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Special Requirements (Optional)
                      </label>
                      <textarea
                        value={formData.notes}
                        onChange={(e) => handleFormChange('notes', e.target.value)}
                        placeholder="Any special requests or notes..."
                        rows="3"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none bg-white/60 backdrop-blur-md"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 'summary' && (
                <motion.div
                  key="summary"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Review Your Booking
                    </h2>
                    <p className="text-gray-600">
                      Please review all information before confirming
                    </p>
                  </div>

                  <BookingForm
                    selectedDate={selectedSlot.date}
                    selectedTime={selectedSlot.time}
                    formData={formData}
                    onBookingComplete={handleBookingComplete}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="bg-gray-50/50 backdrop-blur-md px-8 py-6 border-t border-gray-200/50">
            <div className="flex items-center justify-between gap-4">
              {currentStep !== 'date' ? (
                <button
                  onClick={handlePrev}
                  className="px-6 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-xl font-medium transition-colors flex items-center gap-2 backdrop-blur-md"
                >
                  <ArrowLeft size={18} />
                  Back
                </button>
              ) : (
                <div></div>
              )}

              {currentStep !== 'summary' ? (
                <button
                  onClick={handleNext}
                  disabled={!isStepValid()}
                  className="px-8 py-3 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Next
                </button>
              ) : (
                <div></div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookingPage;