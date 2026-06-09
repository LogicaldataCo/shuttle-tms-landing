// API Wrapper for Notion integration
// This provides a layer of abstraction so we can switch between mock data and real API calls
// Later, this will call your backend API which connects to Notion

// Database IDs (for future real API calls)
export const DATABASES = {
  SHIFTS: '2be71f4d-c74c-81af-9568-000be0109307',
  VEHICLES: '2be71f4d-c74c-81c2-b925-fe3843e1c869',
  DRIVERS: '2be71f4d-c74c-8180-aaa0-d38c6892cb1e',
  APPLICATIONS: '2be71f4d-c74c-81bb-8548-000b23922cbc',
  TOURISM_VEHICLES: '2be71f4d-c74c-81d5-91ff-000bd0fe3a74',
};

// Pricing configuration (matches Notion formula)
export const PRICING = {
  'Airport Transfer': {
    basePrice: 45,
    perExtraPerson: 15,
    vipAddon: 20,
    emergencyAddon: 50,
    guideAddon: 25,
  },
  'City Tour': {
    basePrice: 150,
    perExtraPerson: 50,
    vipAddon: 50,
    emergencyAddon: 100,
    guideAddon: 75,
  },
  'Wine Tour': {
    basePrice: 1200,
    perExtraPerson: 100,
    vipAddon: 200,
    emergencyAddon: 400,
    guideAddon: 150,
  },
  'Mountain Tour': {
    basePrice: 800,
    perExtraPerson: 75,
    vipAddon: 150,
    emergencyAddon: 300,
    guideAddon: 125,
  },
  'Adventure Tour': {
    basePrice: 600,
    perExtraPerson: 60,
    vipAddon: 120,
    emergencyAddon: 240,
    guideAddon: 100,
  },
  'Historical Tour': {
    basePrice: 1200,
    perExtraPerson: 100,
    vipAddon: 200,
    emergencyAddon: 400,
    guideAddon: 150,
  },
};

// Calculate price based on Notion formula
export function calculatePrice(tourType, groupSize, priority, guideRequired) {
  const pricing = PRICING[tourType];
  if (!pricing) return 0;

  let price = pricing.basePrice;
  
  // Add per extra person (after first 4 for Airport, after first for others)
  if (tourType === 'Airport Transfer' && groupSize > 4) {
    price += (groupSize - 4) * pricing.perExtraPerson;
  } else if (groupSize > 1) {
    price += (groupSize - 1) * pricing.perExtraPerson;
  }

  // Add priority fees
  if (priority === 'VIP') {
    price += pricing.vipAddon;
  } else if (priority === 'Emergency') {
    price += pricing.emergencyAddon;
  }

  // Add guide fee
  if (guideRequired) {
    price += pricing.guideAddon;
  }

  return price;
}

// Mock data for development
const MOCK_SHIFTS = [
  {
    id: '1',
    properties: {
      'Pickup Time': {
        date: {
          start: new Date().toISOString(),
        },
      },
      'Status': {
        select: {
          name: 'Confirmed',
        },
      },
    },
  },
];

const MOCK_VEHICLES = [
  { id: '1', properties: { 'Status': { select: { name: 'Available' } }, 'Name': { title: [{ text: { content: 'Toyota Camry' } }] } } },
  { id: '2', properties: { 'Status': { select: { name: 'Available' } }, 'Name': { title: [{ text: { content: 'Mercedes E-Class' } }] } } },
];

const MOCK_DRIVERS = [
  { id: '1', properties: { 'Status': { select: { name: 'Available' } }, 'Name': { title: [{ text: { content: 'John Doe' } }] } } },
  { id: '2', properties: { 'Status': { select: { name: 'Available' } }, 'Name': { title: [{ text: { content: 'Jane Smith' } }] } } },
];

// Fetch shifts (mock)
export async function getShifts() {
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_SHIFTS;
  } catch (error) {
    console.error('Error fetching shifts:', error);
    return [];
  }
}

// Fetch available vehicles (mock)
export async function getVehicles() {
  try {
    await new Promise(resolve => setTimeout(resolve, 300));
    return MOCK_VEHICLES;
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    return [];
  }
}

// Fetch available drivers (mock)
export async function getDrivers() {
  try {
    await new Promise(resolve => setTimeout(resolve, 300));
    return MOCK_DRIVERS;
  } catch (error) {
    console.error('Error fetching drivers:', error);
    return [];
  }
}

// Create a new booking (mock)
export async function createBooking(bookingData) {
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return mock response
    return {
      id: `mock-booking-${Date.now()}`,
      properties: {
        ...bookingData,
        'Status': { select: { name: 'New Request' } },
        'Created At': { date: { start: new Date().toISOString() } },
      },
    };
  } catch (error) {
    console.error('Error creating booking:', error);
    throw error;
  }
}

// Get available time slots for a date (mock)
export async function getAvailableSlots() {
  try {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    // Generate mock available slots
    const slots = [];
    for (let hour = 9; hour <= 20; hour++) {
      // Randomly mark some slots as booked (30% chance)
      const isBooked = Math.random() > 0.7;
      slots.push({
        time: `${hour.toString().padStart(2, '0')}:00`,
        available: !isBooked,
      });
    }
    
    return slots;
  } catch (error) {
    console.error('Error getting available slots:', error);
    return [];
  }
}

// Helper to check if time slot is available
export function isSlotAvailable() {
  // In real implementation, this would check Notion
  return Math.random() > 0.3;
}

// This wrapper is designed to be easily replaced with real API calls
export const notionApi = {
  getShifts,
  getVehicles,
  getDrivers,
  createBooking,
  getAvailableSlots,
  calculatePrice,
};

export default notionApi;