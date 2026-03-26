# Hotel Management Web App

A complete hotel management system built with React, Vite, Tailwind CSS, and Context API.

## Features

### Authentication
- Sign Up with role selection (Guest/Staff)
- Login with email validation
- Protected routes
- Persistent sessions using localStorage

### Role-Based Access

#### Staff Features
- View all rooms
- Create new rooms
- Update room status (Available/Booked/Maintenance)
- View all bookings
- Create bookings for guests

#### Guest Features
- Search and filter rooms by type and price
- View only available rooms
- Book rooms
- View personal bookings
- Cancel bookings

### Room Management
- Room types: Single, Double, Suite
- Room status tracking
- Price management
- Real-time availability

### Booking System
- Date validation
- Automatic room status updates
- Booking confirmation
- Cancellation support

## Tech Stack

- React 18 with Vite
- React Router v6
- Tailwind CSS
- Context API for state management
- localStorage for data persistence

## Installation

1. Navigate to the project directory:
```bash
cd hotel-management-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   ├── RoomCard.jsx
│   ├── BookingTable.jsx
│   └── Toast.jsx
├── context/            # Context API providers
│   ├── AuthContext.jsx
│   ├── RoomContext.jsx
│   └── BookingContext.jsx
├── pages/              # Page components
│   ├── SignUp.jsx
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Rooms.jsx
│   └── Bookings.jsx
├── utils/              # Utility functions
│   ├── storage.js
│   └── validation.js
├── data/               # Initial data
│   └── initialData.js
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Usage

### First Time Setup

1. Sign up as a Staff member to manage rooms and bookings
2. Sign up as a Guest to book rooms
3. Initial rooms are pre-loaded in the system

### Staff Workflow

1. Login with Staff credentials
2. Navigate to Rooms to add/manage rooms
3. Update room status as needed
4. View all bookings in the Bookings page
5. Create bookings for guests

### Guest Workflow

1. Login with Guest credentials
2. Browse available rooms
3. Use filters to find suitable rooms
4. Click "Book Now" on desired room
5. Select check-in and check-out dates
6. View and manage bookings

## Features Implemented

✅ Complete authentication system
✅ Role-based dashboards
✅ Room CRUD operations (Staff)
✅ Room search and filtering (Guest)
✅ Booking creation and cancellation
✅ Real-time status updates
✅ Responsive design
✅ Toast notifications
✅ Form validation
✅ Empty states
✅ Loading states
✅ Auto-generated IDs
✅ localStorage persistence

## Data Storage

All data is stored in localStorage:
- `users` - User accounts
- `currentUser` - Active session
- `rooms` - Room inventory
- `bookings` - Booking records

## Validation Rules

- Email must be valid format
- Password must be at least 8 characters
- All form fields are required
- Check-in date cannot be in the past
- Check-out date must be after check-in date

## License

MIT
