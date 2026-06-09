import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Users,
  Car,
  Phone,
  Mail,
  CheckCircle,
  DollarSign,
  ChevronRight,
  AlertCircle,
  Info,
  Star,
  Shield,
  Clock3,
  Coffee
} from 'lucide-react';
import { calculatePrice, createBooking } from '../../lib/notionApi';

const PRIORITY_LEVELS = [
  { value: 'Standard', label: 'Standard', color: 'gray', priceMultiplier: 1, icon: Coffee },
  { value: 'High', label: 'High', color: 'blue', priceMultiplier: 1.1, icon: Clock3 },
  { value: 'VIP', label: 'VIP', color: 'purple', priceMultiplier: 1.2, icon: Star },
  { value: 'Emergency', label: 'Emergency', color: 'red', priceMultiplier: 1.3, icon: Shield }
];

const SERVICE_TYPES = {
  'Airport Transfer': 45,
  'City Tour': 150,
  'Wine Tour': 1200,
  'Mountain Tour': 800,
  'Adventure Tour': 600,
  'Historical Tour': 1200
};

const validationSchema = yup.object({
  customerName: yup.string().required('Full name is required'),
  customerEmail: yup.string().email('Invalid email format').required('Email is required'),
  customerPhone: yup.string()
    .matches(/^[+]?[1-9][\d\s\-()]{8,}$/, 'Invalid phone number format')
    .required('Phone number is required'),
  pickupLocation: yup.string().required('Pickup location is required'),
  dropoffLocation: yup.string().required('Drop-off location is required'),
  serviceType: yup.string().required('Service type is required'),
  priority: yup.string().required('Priority is required'),
  groupSize: yup.number().min(1).max(8).required('Group size is required'),
  guideRequired: yup.boolean(),
  notes: yup.string().max(500, 'Notes must be less than 500 characters')
});

const BookingForm = ({ 
  selectedDate, 
  selectedTime, 
  formData, 
  onBookingComplete 
}) => {
  const { register, handleSubmit, watch, formState: { isSubmitting, errors } } = useForm({
    defaultValues: formData,
    resolver: yupResolver(validationSchema)
  });

  const serviceType = watch('serviceType');
  const priority = watch('priority');
  const groupSize = watch('groupSize');
  const guideRequired = watch('guideRequired');

  const price = calculatePrice(serviceType, groupSize, priority, guideRequired);

  const onSubmit = async (data) => {
    try {
      const bookingData = {
        tripDescription: `${data.serviceType} - ${data.pickupLocation} to ${data.dropoffLocation}`,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        pickupLocation: data.pickupLocation,
        dropoffLocation: data.dropoffLocation,
        pickupTime: selectedDate && selectedTime ? 
          `${selectedDate}T${selectedTime}:00` : new Date().toISOString(),
        groupSize: data.groupSize,
        tourType: data.serviceType,
        priority: data.priority,
        guideRequired: data.guideRequired,
        languagePreferences: ['ka', 'en'],
        price: price
      };

      // Create booking in Notion
      const notionResponse = await createBooking(bookingData);
      
      console.log('Booking created:', notionResponse);
      onBookingComplete(notionResponse);
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Booking failed. Please try again later.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Price Summary */}
      <div className="bg-gradient-to-r from-gray-50 to-purple-50 rounded-xl p-6 space-y-4 border border-purple-100">
        <div className="flex items-center gap-2 mb-6">
          <DollarSign size={22} className="text-purple-600" />
          <h3 className="text-xl font-bold text-gray-900">Price Summary</h3>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Base Price</span>
            <span className="font-semibold text-gray-900">${SERVICE_TYPES[serviceType]}</span>
          </div>
          
          {priority !== 'Standard' && (
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">
                {PRIORITY_LEVELS.find(p => p.value === priority)?.label} Priority
              </span>
              <span className="font-semibold text-purple-600">
                +${Math.round(SERVICE_TYPES[serviceType] * 
                  (PRIORITY_LEVELS.find(p => p.value === priority)?.priceMultiplier - 1))}
              </span>
            </div>
          )}

          {guideRequired && (
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Professional Guide</span>
              <span className="font-semibold text-blue-600">
                +${SERVICE_TYPES[serviceType] * 0.05}
              </span>
            </div>
          )}

          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>Group Size</span>
            <span>{groupSize} {groupSize === 1 ? 'Person' : 'People'}</span>
          </div>
          
          <div className="pt-4 border-t border-purple-200 flex justify-between items-center">
            <span className="text-lg font-bold text-gray-900">Total Price</span>
            <span className="text-2xl font-bold text-purple-600">
              ${price}
            </span>
          </div>
        </div>
      </div>

      {/* Trip Details */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Car size={24} className="text-blue-600" />
          Trip Details
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center">
                <CalendarIcon size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{selectedDate}</p>
                <p className="text-xs text-gray-600">Pickup Date</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 text-white rounded-lg flex items-center justify-center">
                <Clock size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{selectedTime}</p>
                <p className="text-xs text-gray-600">Pickup Time</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-purple-50 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-600 text-white rounded-lg flex items-center justify-center">
              <MapPin size={18} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{formData.pickupLocation}</p>
              <p className="text-xs text-gray-600">Pickup Location</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-orange-50 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-600 text-white rounded-lg flex items-center justify-center">
              <MapPin size={18} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{formData.dropoffLocation}</p>
              <p className="text-xs text-gray-600">Drop-off Location</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-indigo-50 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 text-white rounded-lg flex items-center justify-center">
              <Car size={18} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{formData.serviceType}</p>
              <p className="text-xs text-gray-600">
                {formData.groupSize} {formData.groupSize === 1 ? 'Person' : 'People'} • {formData.priority}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Information */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Users size={24} className="text-green-600" />
          Customer Information
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
            <input
              type="text"
              {...register('customerName')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter your full name"
            />
            {errors.customerName && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.customerName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Email Address</label>
            <input
              type="email"
              {...register('customerEmail')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="your@email.com"
            />
            {errors.customerEmail && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.customerEmail.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Phone Number</label>
            <input
              type="tel"
              {...register('customerPhone')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="+995 555 000 000"
            />
            {errors.customerPhone && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.customerPhone.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Additional Options */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <CheckCircle size={24} className="text-yellow-600" />
          Additional Options
        </h3>

        <div className="space-y-3">
          <label className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg cursor-pointer transition-all border border-gray-200 hover:border-purple-300 hover:bg-purple-50">
            <input
              type="checkbox"
              {...register('guideRequired')}
              className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
            />
            <div className="flex-1">
              <span className="font-semibold text-gray-900">Professional Guide</span>
              <p className="text-sm text-gray-600">Local expert + 5% of base price</p>
            </div>
          </label>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-900 mb-3">Priority Level</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {PRIORITY_LEVELS.map((level) => {
                const Icon = level.icon;
                return (
                  <label
                    key={level.value}
                    className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      priority === level.value
                        ? `border-${level.color}-600 bg-${level.color}-50`
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      value={level.value}
                      {...register('priority')}
                      className="absolute opacity-0"
                    />
                    <div className="flex flex-col items-center gap-2">
                      <Icon 
                        size={24} 
                        className={priority === level.value ? `text-${level.color}-600` : 'text-gray-400'} 
                      />
                      <span className={`text-sm font-semibold ${
                        priority === level.value ? `text-${level.color}-600` : 'text-gray-600'
                      }`}>
                        {level.label}
                      </span>
                      {level.priceMultiplier > 1 && (
                        <span className={`text-xs font-medium ${
                          priority === level.value ? `text-${level.color}-500` : 'text-gray-400'
                        }`}>
                          +{((level.priceMultiplier - 1) * 100)}%
                        </span>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
            {errors.priority && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.priority.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Special Requirements */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Info size={24} className="text-gray-600" />
          Special Requirements (Optional)
        </h3>

        <textarea
          {...register('notes')}
          rows="4"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
          placeholder="Any special requests or notes..."
        />
        {errors.notes && (
          <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
            <AlertCircle size={14} />
            {errors.notes.message}
          </p>
        )}
      </div>

      {/* Terms & Conditions */}
      <div className="p-6 bg-blue-50 rounded-lg border border-blue-100">
        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" className="mt-1 w-5 h-5 rounded border-blue-300 text-blue-600 focus:ring-blue-500" required />
          <div className="flex-1">
            <p className="text-sm text-gray-700">
              I agree to the{' '}
              <a href="#" className="text-blue-600 font-semibold hover:underline">
                terms and conditions
              </a>{' '}
              and{' '}
              <a href="#" className="text-blue-600 font-semibold hover:underline">
                privacy policy
              </a>
            </p>
          </div>
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!selectedDate || !selectedTime || isSubmitting}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
      >
        {isSubmitting ? (
          <>
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            Processing...
          </>
        ) : (
          <>
            Confirm Booking - ${price}
            <ChevronRight size={24} />
          </>
        )}
      </button>

      <p className="text-center text-sm text-gray-500">
        Need help? Call us at <span className="font-semibold text-blue-600">+995 555-SHUTTLE</span>
      </p>
    </form>
  );
};

export default BookingForm;