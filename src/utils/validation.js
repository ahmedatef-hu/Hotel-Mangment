// Validation utility functions

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  // At least 8 characters, one uppercase, one lowercase, one number, one special character
  const minLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  return {
    isValid: minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar,
    minLength,
    hasUpperCase,
    hasLowerCase,
    hasNumber,
    hasSpecialChar
  };
};

export const validateName = (name) => {
  if (!name || name.trim().length === 0) {
    return { isValid: false, message: 'This field is required' };
  }
  
  if (name.trim().length < 3) {
    return { isValid: false, message: 'Must be at least 3 characters' };
  }
  
  if (!/^[A-Z]/.test(name)) {
    return { isValid: false, message: 'Must start with an uppercase letter' };
  }
  
  if (/\d/.test(name)) {
    return { isValid: false, message: 'Numbers are not allowed' };
  }
  
  return { isValid: true, message: '' };
};

export const validateRoomNumber = (roomNumber, existingRooms = [], currentRoomId = null) => {
  if (!roomNumber || roomNumber.trim().length === 0) {
    return { isValid: false, message: 'Room number is required' };
  }
  
  if (!/^\d+$/.test(roomNumber)) {
    return { isValid: false, message: 'Room number must be numeric' };
  }
  
  // Check uniqueness
  const isDuplicate = existingRooms.some(room => 
    room.roomNumber === roomNumber && room.id !== currentRoomId
  );
  
  if (isDuplicate) {
    return { isValid: false, message: 'Room number already exists' };
  }
  
  return { isValid: true, message: '' };
};

export const validatePrice = (price) => {
  if (!price || price === '') {
    return { isValid: false, message: 'Price is required' };
  }
  
  const numPrice = Number(price);
  
  if (isNaN(numPrice)) {
    return { isValid: false, message: 'Price must be a number' };
  }
  
  if (numPrice <= 0) {
    return { isValid: false, message: 'Price must be greater than 0' };
  }
  
  return { isValid: true, message: '' };
};

export const validateCheckInDate = (checkInDate) => {
  if (!checkInDate) {
    return { isValid: false, message: 'Check-in date is required' };
  }
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkIn = new Date(checkInDate);
  
  if (checkIn < today) {
    return { isValid: false, message: 'Check-in date must be today or in the future' };
  }
  
  return { isValid: true, message: '' };
};

export const validateCheckOutDate = (checkInDate, checkOutDate) => {
  if (!checkOutDate) {
    return { isValid: false, message: 'Check-out date is required' };
  }
  
  if (!checkInDate) {
    return { isValid: false, message: 'Please select check-in date first' };
  }
  
  const checkIn = new Date(checkInDate);
  const checkOut = new Date(checkOutDate);
  
  if (checkOut <= checkIn) {
    return { isValid: false, message: 'Check-out date must be after check-in date' };
  }
  
  return { isValid: true, message: '' };
};

export const validateSignUpForm = (formData) => {
  const errors = {};
  
  // First Name validation
  const firstNameValidation = validateName(formData.firstName);
  if (!firstNameValidation.isValid) {
    errors.firstName = firstNameValidation.message;
  }
  
  // Last Name validation
  const lastNameValidation = validateName(formData.lastName);
  if (!lastNameValidation.isValid) {
    errors.lastName = lastNameValidation.message;
  }
  
  // Email validation
  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Invalid email format';
  }
  
  // Password validation
  if (!formData.password) {
    errors.password = 'Password is required';
  } else {
    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.isValid) {
      const missing = [];
      if (!passwordValidation.minLength) missing.push('8 characters');
      if (!passwordValidation.hasUpperCase) missing.push('uppercase letter');
      if (!passwordValidation.hasLowerCase) missing.push('lowercase letter');
      if (!passwordValidation.hasNumber) missing.push('number');
      if (!passwordValidation.hasSpecialChar) missing.push('special character');
      errors.password = `Password must contain: ${missing.join(', ')}`;
    }
  }
  
  // Role validation
  if (!formData.role) {
    errors.role = 'Role is required';
  }
  
  return errors;
};

export const validateLoginForm = (formData) => {
  const errors = {};
  
  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Invalid email format';
  }
  
  if (!formData.password) {
    errors.password = 'Password is required';
  }
  
  return errors;
};
