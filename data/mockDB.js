let users = [
  { id: 'u1', name: 'John Doe', email: 'john@example.com', password: 'password123', phone: '1234567890', isAdmin: false },
  { id: 'admin', name: 'Admin User', email: 'admin@admin.com', password: 'admin123', phone: '0000000000', isAdmin: true }
];

let trains = [
   {
    id: 't1',
    trainNumber: '12001',
    name: 'Shatabdi Express',
    source: 'New Delhi',
    destination: 'Lucknow',
    departureTime: '06:00',
    arrivalTime: '12:30',
    duration: '6h 30m',
    classes: [
      { id: 'c1', name: 'Sleeper (SL)', fare: 400, seatsAvailable: 100 },
      { id: 'c2', name: '3AC (3A)', fare: 1100, seatsAvailable: 50 },
      { id: 'c3', name: '2AC (2A)', fare: 1800, seatsAvailable: 20 }
    ]
  },
  {
    id: 't2',
    trainNumber: '12419',
    name: 'Gomti Express',
    source: 'New Delhi',
    destination: 'Lucknow',
    departureTime: '14:15',
    arrivalTime: '21:30',
    duration: '7h 15m',
    classes: [
      { id: 'c1', name: 'Sleeper (SL)', fare: 350, seatsAvailable: 200 },
      { id: 'c2', name: '3AC (3A)', fare: 950, seatsAvailable: 80 }
    ]
  },
    {
    id: 't3',
    trainNumber: '12004',
    name: 'Deccan Queen',
    source: 'Mumbai',
    destination: 'Pune',
    departureTime: '17:10',
    arrivalTime: '20:25',
    duration: '3h 15m',
    classes: [
      { id: 'c1', name: 'Chair Car (CC)', fare: 150, seatsAvailable: 300 },
      { id: 'c2', name: 'AC Chair Car (ACC)', fare: 550, seatsAvailable: 60 }
    ]
  }
];

let bookings = [
    {
      id: 'PNR12345',
      userId: 'u1',
      trainId: 't1',
      trainName: 'Shatabdi Express',
      trainNumber: '12001',
      source: 'New Delhi',
      destination: 'Lucknow',
      journeyDate: '2025-12-20',
      selectedClass: '3AC (3A)',
      totalFare: 1100,
      paymentMethod: 'Credit Card',
      status: 'Confirmed',
      passengers: [ { name: 'John Doe', age: 35, gender: 'Male', berth: 'L' } ]
    }
];

export { users, trains, bookings };