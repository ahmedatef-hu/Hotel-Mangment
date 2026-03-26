# Hotel Management System - Case Study

## Project Overview
A comprehensive web-based hotel management system for managing rooms, bookings, and user accounts with role-based access control (Guest and Staff).

---

## 1. Authentication System

### 1.1 Sign Up Page
A registration page for new users to create accounts in the hotel management system.

#### Fields:

**"First Name" field (mandatory)**
- Allow the user to enter their first name
- Validations:
  - Must not be empty
  - Minimum 3 characters
  - Must start with an uppercase letter
  - No numbers allowed
  - Real-time validation on blur
  - Show green checkmark when valid
  - Show error message in red when invalid

**"Last Name" field (mandatory)**
- Allow the user to enter their last name
- Validations:
  - Must not be empty
  - Minimum 3 characters
  - Must start with an uppercase letter
  - No numbers allowed
  - Real-time validation on blur
  - Show green checkmark when valid
  - Show error message in red when invalid

**"Email" field (mandatory)**
- Allow the user to enter their email address
- Validations:
  - Must not be empty
  - Must be a valid email format (contains @ and domain)
  - Check if email already exists in the system
  - Real-time validation on blur
  - Show green checkmark when valid
  - Show error message "Email already registered" if duplicate

**"Password" field (mandatory)**
- Allow the user to create a secure password
- Validations:
  - Minimum 8 characters
  - Must contain at least one uppercase letter (A-Z)
  - Must contain at least one lowercase letter (a-z)
  - Must contain at least one number (0-9)
  - Must contain at least one special character (!@#$%^&*(),.?":{}|<>)
  - Maximum 100 characters
  - Real-time validation on blur
  - Display password strength indicator:
    - Weak (red): 0-2 requirements met
    - Medium (yellow): 3-4 requirements met
    - Strong (green): All 5 requirements met
  - Show visual progress bar for password strength
  - Show detailed error message listing missing requirements

**"Role" field (mandatory)**
- Allow the user to select their role
- Options:
  - Guest (default)
  - Staff
- Validation: Must select a role

**"Sign Up" button**
- By clicking "Sign Up", validate all fields
- If validation passes:
  - Create new user account
  - Store user data in localStorage
  - Show success toast message "Account created successfully! Please login."
  - Redirect to login page after 1.5 seconds
- If validation fails:
  - Show error messages for each invalid field
  - Show error toast with general message
  - Prevent form submission
  - Keep user on sign up page

**"Sign in here" link**
- If the user already has an account
- By clicking this link, redirect to login page

#### Acceptance Criteria:
- Sign Up page contains all required fields with proper labels
- All fields have red asterisk (*) indicating they are mandatory
- Real-time validation triggers on blur (when user leaves field)
- Validation continues in real-time after first blur
- Error messages appear below each field in red text
- Success indicators (green checkmarks) appear for valid fields
- Password strength indicator updates in real-time
- Form cannot be submitted if any validation fails
- Duplicate email check prevents multiple accounts with same email
- Success message appears and redirects to login after successful registration
- Page has gradient background (blue to purple)
- Form has white background with rounded corners and shadow
- Hotel icon displayed at top of form

---

### 1.2 Login Page
A login page to access user accounts in the hotel management system.

#### Fields:

**"Email" field (mandatory)**
- Allow the user to enter their registered email
- Validations:
  - Must not be empty
  - Must be valid email format
  - Real-time validation on blur
  - Show error message if invalid format

**"Password" field (mandatory)**
- Allow the user to enter their password
- Validations:
  - Must not be empty
  - Real-time validation on blur

**"Sign In" button**
- By clicking "Sign In", validate credentials
- If credentials match:
  - Store current user in localStorage
  - Show success toast "Login successful!"
  - Redirect to dashboard after 1 second
- If credentials don't match:
  - Show error message "Invalid email or password"
  - Show error toast
  - Keep user on login page
  - Don't reveal which field is incorrect (security)

**"Sign up here" link**
- If the user wants to create an account
- By clicking this link, redirect to sign up page

#### Acceptance Criteria:
- Login page contains email and password fields
- Both fields are marked as mandatory with labels
- Real-time validation on blur
- Error messages appear below fields in red
- Generic error message for failed login (don't specify which field is wrong)
- Success message appears before redirect
- Page has gradient background (blue to purple)
- Form has white background with rounded corners and shadow
- Hotel icon displayed at top of form
- No navigation bar visible on login page

---

## 2. Dashboard

### 2.1 Guest Dashboard
Main page for guests after login, displaying available rooms with search and filter capabilities.

#### Components:

**Hero Header**
- Gradient background (blue to purple)
- Welcome message: "Welcome back, [First Name]! 👋"
- Subtitle: "Find your perfect room and book your next stay"
- Hotel icon on the right side
- Responsive design (icon hidden on mobile)

**Statistics Cards**
- Available Rooms: Shows count of rooms with status "Available"
- My Bookings: Shows count of user's confirmed bookings
- View My Bookings: Clickable card that redirects to bookings page

**Search Bar**
- Large search input with magnifying glass icon
- Placeholder: "Search by room number or type (e.g., 101, Single, Suite)..."
- Real-time search as user types
- Searches in:
  - Room number (partial match)
  - Room type (partial match)
- Clear button appears when search has text
- Case-insensitive search

**Advanced Filters**
- Room Type dropdown:
  - All Types (default)
  - Single
  - Double
  - Suite
- Price Range dropdown:
  - All Prices (default)
  - $0 - $100
  - $100 - $200
  - $200 - $300
  - $300+
- Availability dropdown:
  - All Rooms (default)
  - Available Only

**Rooms Grid**
- Displays filtered rooms in responsive grid (1-3 columns)
- Shows count: "Found X room(s)"
- Each room card shows:
  - Room number
  - Room type
  - Price per night
  - Status badge (color-coded)
  - "Book Now" button (only for available rooms)
- Empty state if no rooms match filters:
  - Message: "No rooms found matching your criteria"
  - "Clear All Filters" button

**Book Now Action**
- Clicking "Book Now" redirects to bookings page
- Pre-selects the room in booking form
- Opens booking modal automatically

#### Acceptance Criteria:
- Dashboard loads immediately after successful login
- Hero header displays user's first name correctly
- Statistics show accurate real-time counts
- Search filters rooms instantly as user types
- All three filters work independently and together
- Filters persist until manually cleared
- Room cards display all information clearly
- Only available rooms show "Book Now" button
- Empty state appears when no results found
- "Clear All Filters" resets all filters to default
- Page is fully responsive on mobile and desktop
- Navigation bar visible with Dashboard, Bookings, user info, and Logout

---

### 2.2 Staff Dashboard
Main page for staff after login, displaying statistics and management options.

#### Components:

**Hero Header**
- Gradient background (indigo to blue)
- Welcome message: "Welcome back, [First Name]! 👨‍💼"
- Subtitle: "Staff Dashboard - Manage rooms and bookings"
- Briefcase icon on the right side
- Responsive design (icon hidden on mobile)

**Statistics Cards**
- Total Rooms: Shows count of all rooms in system
- Available Rooms: Shows count of rooms with status "Available"
- Total Bookings: Shows count of all confirmed bookings

**Quick Actions**
- Manage Rooms card:
  - Icon: Search/magnifying glass
  - Text: "Manage Rooms"
  - Subtitle: "Add and update rooms"
  - Links to Rooms page
- View Bookings card:
  - Icon: Clipboard
  - Text: "View Bookings"
  - Subtitle: "Manage all bookings"
  - Links to Bookings page

#### Acceptance Criteria:
- Dashboard loads immediately after staff login
- Hero header displays staff member's first name
- Statistics show accurate counts for all rooms and bookings
- Quick action cards are clickable and navigate correctly
- Different color scheme from guest dashboard (indigo vs blue)
- Navigation bar shows Dashboard, Rooms, Bookings, user info, and Logout
- Page is fully responsive

---

## 3. Room Management (Staff Only)

### 3.1 Rooms Page
A page for staff to view, search, filter, and manage all rooms in the hotel.

#### Components:

**Page Header**
- Title: "Manage Rooms"
- "+ Add Room" button (blue, top right)

**Search Bar**
- Large search input with magnifying glass icon
- Placeholder: "Search by room number or type (e.g., 101, Single, Suite)..."
- Real-time search functionality
- Clear button when text is entered

**Advanced Filters**
- Room Type dropdown (All Types, Single, Double, Suite)
- Price Range dropdown ($0-$100, $100-$200, $200-$300, $300+)
- Availability dropdown (All Rooms, Available Only)

**Rooms Grid**
- Displays all rooms in responsive grid
- Each room card shows:
  - Room number
  - Room type
  - Price per night
  - Status dropdown (Available, Booked, Maintenance)
  - Status can be changed directly from card
- Empty state if no rooms found

**Add Room Modal**
- Triggered by "+ Add Room" button
- Contains form with fields:

**"Room Number" field (mandatory)**
- Input type: text
- Validations:
  - Must not be empty
  - Must be numeric only
  - Must be unique (check against existing rooms)
  - Real-time validation on blur
  - Show error: "Room number is required" if empty
  - Show error: "Room number must be numeric" if contains non-digits
  - Show error: "Room number already exists" if duplicate
  - Show green checkmark when valid
- Placeholder: "101"
- Helper text: "Must be numeric and unique"

**"Room Type" field (mandatory)**
- Dropdown select
- Options:
  - Single (default)
  - Double
  - Suite
- No validation needed (always has value)

**"Price per Night" field (mandatory)**
- Input type: number
- Dollar sign ($) prefix displayed
- Validations:
  - Must not be empty
  - Must be numeric
  - Must be greater than 0
  - Real-time validation on blur
  - Show error: "Price is required" if empty
  - Show error: "Price must be a number" if invalid
  - Show error: "Price must be greater than 0" if ≤ 0
  - Show green checkmark when valid
- Placeholder: "100"
- Helper text: "Must be greater than 0"

**Modal Actions**
- "Add Room" button (blue):
  - Validates all fields
  - If valid: Creates room, shows success toast, closes modal, resets form
  - If invalid: Shows error messages, keeps modal open
- "Cancel" button (gray):
  - Closes modal without saving
  - Resets form fields

**Update Room Status**
- Each room card has status dropdown
- Options: Available, Booked, Maintenance
- Changes save immediately
- Shows success toast: "Room status updated!"
- Updates reflected in real-time

#### Acceptance Criteria:
- Only staff can access this page
- Guests are redirected if they try to access
- Search and filters work correctly
- Add Room modal opens when button clicked
- All validations work in real-time
- Room number uniqueness is enforced
- Price must be positive number
- Room is created with status "Available" by default
- Status can be updated from room card
- Success/error messages appear appropriately
- Modal closes and resets after successful creation
- Page is fully responsive

---

## 4. Booking Management

### 4.1 Bookings Page (Guest View)
A page for guests to view their bookings and create new ones.

#### Components:

**Page Header**
- Title: "My Bookings"
- "+ Create Booking" button (blue, top right)

**Bookings Table**
- Displays user's bookings only
- Columns:
  - Booking ID (truncated)
  - Room (number and type)
  - Check In (formatted date)
  - Check Out (formatted date)
  - Status (badge: green for Confirmed, red for Cancelled)
  - Actions (Cancel button for confirmed bookings)
- Empty state if no bookings:
  - Message: "No bookings found"

**Create Booking Modal**
- Triggered by "+ Create Booking" button or "Book Now" from dashboard
- Contains form with fields:

**"Select Room" field (mandatory)**
- Dropdown select
- Shows only available rooms
- Format: "Room [number] - [type] ($[price]/night)"
- Validations:
  - Must select a room
  - Show error: "Please select a room" if empty
  - Show green checkmark when selected
- Pre-selected if coming from "Book Now" button

**"Check-in Date" field (mandatory)**
- Input type: date
- Validations:
  - Must not be empty
  - Must be today or future date
  - Cannot be in the past
  - Real-time validation on blur
  - Show error: "Check-in date is required" if empty
  - Show error: "Check-in date must be today or in the future" if past
  - Show green checkmark when valid
  - Min attribute set to today's date
- Helper text: "Must be today or future date"

**"Check-out Date" field (mandatory)**
- Input type: date
- Validations:
  - Must not be empty
  - Must be after check-in date
  - Cannot be same as or before check-in
  - Real-time validation on blur
  - Show error: "Check-out date is required" if empty
  - Show error: "Please select check-in date first" if check-in empty
  - Show error: "Check-out date must be after check-in date" if invalid
  - Show green checkmark when valid
  - Min attribute set to check-in date (or today if check-in empty)
- Helper text: "Must be after check-in date"

**Modal Actions**
- "Create Booking" button (blue):
  - Validates all fields
  - If valid:
    - Creates booking with status "Confirmed"
    - Updates room status to "Booked"
    - Shows success toast: "Booking created successfully!"
    - Closes modal
    - Resets form
    - Refreshes bookings table
  - If invalid:
    - Shows error messages for each field
    - Shows error toast: "Please fix all errors"
    - Keeps modal open
- "Cancel" button (gray):
  - Closes modal without saving
  - Resets form fields

**Cancel Booking Action**
- "Cancel" button in Actions column
- Shows confirmation dialog: "Are you sure you want to cancel this booking?"
- If confirmed:
  - Updates booking status to "Cancelled"
  - Updates room status back to "Available"
  - Shows success toast: "Booking cancelled successfully!"
  - Refreshes table
- If declined: No action taken

#### Acceptance Criteria:
- Guest sees only their own bookings
- Table displays all booking information clearly
- Status badges are color-coded correctly
- Create Booking button opens modal
- All date validations work correctly
- Check-out date cannot be before check-in
- Past dates cannot be selected for check-in
- Room dropdown shows only available rooms
- Booking creation updates room status automatically
- Cancellation updates both booking and room status
- Confirmation dialog appears before cancellation
- Success/error messages appear appropriately
- Real-time validation on all fields
- Green checkmarks for valid fields
- Page is fully responsive

---

### 4.2 Bookings Page (Staff View)
A page for staff to view all bookings and create bookings for guests.

#### Components:

**Page Header**
- Title: "All Bookings"
- "+ Create Booking" button (blue, top right)

**Bookings Table**
- Displays ALL bookings in the system
- Same columns as guest view
- Shows bookings from all users
- Staff can cancel any booking

**Create Booking Modal**
- Same as guest view
- Staff can create bookings for any guest
- All validations apply

#### Acceptance Criteria:
- Staff sees all bookings from all users
- Staff can create bookings
- Staff can cancel any booking
- All validations work same as guest view
- Navigation shows Rooms link (not visible to guests)

---

## 5. Navigation & Layout

### 5.1 Navigation Bar
Top navigation bar visible on all pages except login and sign up.

#### Components:

**Logo**
- Text: "🏨 Hotel Manager"
- Clickable, redirects to dashboard
- Left side of navbar

**Navigation Links (Right side)**
- Dashboard (visible to all)
- Rooms (visible to staff only)
- Bookings (visible to all)

**User Info Section**
- Displays:
  - Full name (First Last)
  - Role (Guest or Staff) in smaller text
- Separated by vertical line

**Logout Button**
- Blue background
- Text: "Logout"
- On click:
  - Removes current user from localStorage
  - Redirects to login page
  - Shows no confirmation dialog

#### Acceptance Criteria:
- Navbar visible on all protected pages
- Navbar hidden on login and sign up pages
- Logo redirects to dashboard
- Rooms link only visible to staff
- User info displays correctly
- Logout clears session and redirects
- Navbar is responsive on mobile
- Links highlight on hover

---

## 6. Data Persistence

### 6.1 LocalStorage Structure

**"users" key**
- Array of user objects
- Each user contains:
  - id (unique, auto-generated)
  - firstName
  - lastName
  - email (unique)
  - password (plain text - in production should be hashed)
  - role (Guest or Staff)

**"currentUser" key**
- Single user object
- Represents logged-in user
- Cleared on logout

**"rooms" key**
- Array of room objects
- Each room contains:
  - id (unique, auto-generated)
  - roomNumber (unique)
  - type (Single/Double/Suite)
  - price (number)
  - status (Available/Booked/Maintenance)
- Initial data loaded on first visit

**"bookings" key**
- Array of booking objects
- Each booking contains:
  - id (unique, auto-generated)
  - userId (references user)
  - roomId (references room)
  - checkInDate (ISO date string)
  - checkOutDate (ISO date string)
  - status (Confirmed/Cancelled)
  - createdAt (ISO timestamp)

#### Acceptance Criteria:
- Data persists across page refreshes
- Initial rooms loaded on first visit
- User session persists until logout
- All CRUD operations update localStorage
- Data structure is consistent

---

## 7. UI/UX Requirements

### 7.1 Design System

**Colors**
- Primary Blue: #2563eb (buttons, links)
- Purple: #9333ea (gradients)
- Green: #16a34a (success states)
- Red: #dc2626 (errors)
- Yellow: #ca8a04 (warnings)
- Gray shades for text and backgrounds

**Typography**
- Font: System fonts (Apple, Segoe UI, Roboto)
- Headings: Bold, larger sizes
- Body: Regular weight
- Labels: Medium weight, smaller size

**Spacing**
- Consistent padding and margins
- Grid gaps: 1.5rem (24px)
- Form field spacing: 1rem (16px)

**Components**
- Rounded corners: 0.5rem (8px) to 1rem (16px)
- Shadows: Subtle to prominent based on elevation
- Transitions: 150-300ms for smooth interactions

**Responsive Breakpoints**
- Mobile: < 768px (1 column)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (3 columns)

#### Acceptance Criteria:
- Consistent color usage throughout
- Readable typography with proper hierarchy
- Adequate spacing between elements
- Smooth transitions and animations
- Fully responsive on all screen sizes
- Touch-friendly on mobile devices

---

### 7.2 Toast Notifications

**Success Toast**
- Green background
- White text
- Checkmark or success icon
- Auto-dismiss after 3 seconds
- Examples:
  - "Account created successfully!"
  - "Login successful!"
  - "Room added successfully!"
  - "Booking created successfully!"

**Error Toast**
- Red background
- White text
- Error icon
- Auto-dismiss after 3 seconds
- Examples:
  - "Invalid email or password"
  - "Please fix all errors"
  - "Email already registered"

**Position**
- Top right corner
- Fixed position
- Z-index above all content
- Slide-in animation

**Close Button**
- X button on right
- Clicking closes toast immediately
- Hover effect

#### Acceptance Criteria:
- Toasts appear for all major actions
- Correct color for success/error
- Auto-dismiss after 3 seconds
- Manual close button works
- Multiple toasts stack vertically
- Smooth animations

---

## 8. Security Considerations

### 8.1 Authentication
- Passwords stored in plain text (for demo only)
- In production: Use bcrypt or similar hashing
- Session stored in localStorage
- No token expiration (for demo)
- In production: Use JWT with expiration

### 8.2 Authorization
- Route protection via ProtectedRoute component
- Redirects to login if not authenticated
- Role-based access control for staff features
- Guests cannot access Rooms management page

### 8.3 Input Validation
- Client-side validation only (for demo)
- In production: Add server-side validation
- Prevent XSS with React's built-in escaping
- Sanitize user inputs

### 8.4 Data Privacy
- Users can only see their own bookings (guests)
- Staff can see all data
- No sensitive data exposed in URLs
- In production: Use HTTPS

---

## 9. Technical Stack

**Frontend Framework**
- React 19.2.4
- Vite 8.0.1 (build tool)

**Routing**
- React Router DOM 7.13.2

**Styling**
- Tailwind CSS 3.4.1
- PostCSS 8.4.35
- Autoprefixer 10.4.18

**State Management**
- React Context API
- Three contexts:
  - AuthContext (authentication)
  - RoomContext (room management)
  - BookingContext (booking management)

**Data Storage**
- LocalStorage (browser)
- No backend/database

**Development**
- ESLint for code quality
- Hot Module Replacement (HMR)

---

## 10. Future Enhancements

### 10.1 Features
- Payment integration
- Email notifications
- Room images and gallery
- Reviews and ratings
- Multi-language support
- Dark mode
- Advanced search (amenities, location)
- Booking history and receipts
- User profile management
- Password reset via email
- Two-factor authentication

### 10.2 Technical
- Backend API (Node.js/Express)
- Database (MongoDB/PostgreSQL)
- JWT authentication
- Password hashing
- File upload for room images
- Real-time updates (WebSocket)
- Unit and integration tests
- CI/CD pipeline
- Docker containerization
- Cloud deployment (AWS/Azure)

---

## 11. Testing Scenarios

### 11.1 Sign Up
- ✅ Valid data creates account
- ✅ Invalid first name shows error
- ✅ Invalid last name shows error
- ✅ Invalid email shows error
- ✅ Duplicate email shows error
- ✅ Weak password shows error
- ✅ Password strength indicator updates
- ✅ Success redirects to login

### 11.2 Login
- ✅ Valid credentials log in
- ✅ Invalid credentials show error
- ✅ Empty fields show errors
- ✅ Success redirects to dashboard

### 11.3 Room Management
- ✅ Staff can add room
- ✅ Duplicate room number prevented
- ✅ Invalid price prevented
- ✅ Room status updates
- ✅ Search filters rooms
- ✅ Price filter works

### 11.4 Booking
- ✅ Guest can create booking
- ✅ Past check-in date prevented
- ✅ Invalid check-out date prevented
- ✅ Room status updates on booking
- ✅ Booking can be cancelled
- ✅ Room status updates on cancellation

### 11.5 Navigation
- ✅ Protected routes redirect if not logged in
- ✅ Guests cannot access Rooms page
- ✅ Logout clears session
- ✅ Navbar shows correct links per role

---

## 12. Conclusion

This hotel management system provides a complete solution for managing hotel operations with a focus on user experience, data validation, and role-based access control. The system is built with modern web technologies and follows best practices for React development.

The detailed validations ensure data integrity, while the intuitive UI makes it easy for both guests and staff to perform their tasks efficiently. The use of localStorage makes it a perfect demo/prototype that can be easily extended with a backend API for production use.

**Key Achievements:**
- ✅ Complete authentication system with detailed validations
- ✅ Role-based dashboards (Guest vs Staff)
- ✅ Real-time search and filtering
- ✅ Comprehensive booking system
- ✅ Room management with status tracking
- ✅ Responsive design for all devices
- ✅ User-friendly error handling
- ✅ Clean, maintainable code structure

**Total Development Time:** Approximately 2-3 hours
**Lines of Code:** ~3000+ lines
**Components:** 10+ React components
**Pages:** 6 main pages
**Contexts:** 3 state management contexts
