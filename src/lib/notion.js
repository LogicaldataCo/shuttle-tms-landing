import { Client } from '@notionhq/client';

// Initialize Notion client
export const notion = new Client({
  auth: import.meta.env.VITE_NOTION_TOKEN,
});

// Database IDs from your Travelink TMS
export const DATABASES = {
  SHIFTS: '2be71f4d-c74c-81af-9568-000be0109307',
  VEHICLES: '2be71f4d-c74c-81c2-b925-fe3843e1c869',
  DRIVERS: '2be71f4d-c74c-8180-aaa0-d38c6892cb1e',
  APPLICATIONS: '2be71f4d-c74c-81bb-8548-000b23922cbc',
  TOURISM_VEHICLES: '2be71f4d-c74c-81d5-91ff-000bd0fe3a74',
};

// Pricing configuration based on your Shifts database formula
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

// Calculate price based on your Notion formula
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

// Fetch shifts from Notion
export async function getShifts(filter = {}) {
  try {
    const response = await notion.databases.query({
      database_id: DATABASES.SHIFTS,
      filter: filter.status ? {
        property: 'Status',
        select: {
          equals: filter.status,
        },
      } : undefined,
      sorts: [
        {
          property: 'Pickup Time',
          direction: 'ascending',
        },
      ],
    });
    return response.results;
  } catch (error) {
    console.error('Error fetching shifts:', error);
    return [];
  }
}

// Fetch available vehicles
export async function getVehicles(status = 'Available') {
  try {
    const response = await notion.databases.query({
      database_id: DATABASES.VEHICLES,
      filter: {
        property: 'Status',
        select: {
          equals: status,
        },
      },
    });
    return response.results;
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    return [];
  }
}

// Fetch available drivers
export async function getDrivers(status = 'Available') {
  try {
    const response = await notion.databases.query({
      database_id: DATABASES.DRIVERS,
      filter: {
        property: 'Status',
        select: {
          equals: status,
        },
      },
    });
    return response.results;
  } catch (error) {
    console.error('Error fetching drivers:', error);
    return [];
  }
}

// Create a new booking (shift)
export async function createBooking(bookingData) {
  try {
    const response = await notion.pages.create({
      parent: {
        database_id: DATABASES.SHIFTS,
      },
      properties: {
        'Trip Description': {
          title: [
            {
              text: {
                content: bookingData.tripDescription,
              },
            },
          ],
        },
        'Customer Name': {
          rich_text: [
            {
              text: {
                content: bookingData.customerName,
              },
            },
          ],
        },
        'Customer Email': {
          email: bookingData.customerEmail,
        },
        'Customer Phone': {
          phone_number: bookingData.customerPhone,
        },
        'Pickup Location': {
          rich_text: [
            {
              text: {
                content: bookingData.pickupLocation,
              },
            },
          ],
        },
        'Drop-off Location': {
          rich_text: [
            {
              text: {
                content: bookingData.dropoffLocation,
              },
            },
          ],
        },
        'Pickup Time': {
          date: {
            start: bookingData.pickupTime,
          },
        },
        'Group Size': {
          number: parseInt(bookingData.groupSize),
        },
        'Tour Type': {
          select: {
            name: bookingData.tourType,
          },
        },
        'Priority': {
          select: {
            name: bookingData.priority || 'Standard',
          },
        },
        'Guide Required': {
          checkbox: bookingData.guideRequired || false,
        },
        'Status': {
          select: {
            name: 'New Request',
          },
        },
        'Fare Amount': {
          number: bookingData.price,
        },
      },
    });
    return response;
  } catch (error) {
    console.error('Error creating booking:', error);
    throw error;
  }
}

// Get available time slots for a date
export async function getAvailableSlots(date) {
  try {
    // Get all shifts for the date
    const shifts = await notion.databases.query({
      database_id: DATABASES.SHIFTS,
      filter: {
        and: [
          {
            property: 'Pickup Time',
            date: {
              on_or_after: date,
            },
          },
          {
            property: 'Pickup Time',
            date: {
              before: new Date(new Date(date).setDate(new Date(date).getDate() + 1)).toISOString().split('T')[0],
            },
          },
          {
            property: 'Status',
            select: {
              does_not_equal: 'Cancelled',
            },
          },
        ],
      },
    });

    // Extract booked times
    const bookedTimes = shifts.results.map(shift => {
      const pickupTime = shift.properties['Pickup Time']?.date?.start;
      return pickupTime ? new Date(pickupTime).getHours() : null;
    }).filter(Boolean);

    // Generate all possible slots (9 AM to 8 PM)
    const allSlots = [];
    for (let hour = 9; hour <= 20; hour++) {
      allSlots.push({
        time: `${hour.toString().padStart(2, '0')}:00`,
        available: !bookedTimes.includes(hour),
      });
    }

    return allSlots;
  } catch (error) {
    console.error('Error getting available slots:', error);
    return [];
  }
}

export default notion;
