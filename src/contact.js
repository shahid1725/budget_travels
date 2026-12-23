export const PHONE_DISPLAY = '+91 98958 99400';
export const PHONE = '919895899400';
export const EMAIL = 'budgetonline.services@gmail.com';
export const INSTAGRAM = 'https://www.instagram.com/budget_travels_online/';
export const INSTA_HANDLE = '@budget_travels_online';

export const waLink = (text = 'Hi Budget Travels! I would like to make a booking.') =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject = 'Booking Enquiry', body = '') =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
