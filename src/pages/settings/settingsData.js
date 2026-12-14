import {
  faUser,
  faEnvelope,
  faCalendar,
  faTrophy,
  faShoppingCart,
  faQuestionCircle,
  faCreditCard,
  faHeart,
  faTicketAlt,
} from '@fortawesome/free-solid-svg-icons';

export const SETTINGS_SECTIONS = [
  { id: 'account', title: 'Account' },
  { id: 'nameVerification', title: 'Name Verification' },
  { id: 'password', title: 'Password' },
  { id: 'twoFactor', title: 'Two Factor Authentication' },
  { id: 'connectedDevices', title: 'Connected devices' },
  { id: 'organization', title: 'Organization account' },
  { id: 'deleteAccount', title: 'Delete account' },
  { id: 'learnerData', title: 'Learner Data Report' },
];

export const SIDEBAR_ITEMS = [
  { id: 'account', label: 'Account', icon: faUser, path: '/settings' },
  { id: 'communication', label: 'Communication Preferences', icon: faEnvelope, path: '/communication-preferences' },
  { id: 'calendar', label: 'Calendar Sync', icon: faCalendar, path: '/calendar-sync' },
  { id: 'accomplishments', label: 'My Accomplishments', icon: faTrophy, path: '/my-accomplishments' },
  { id: 'purchases', label: 'My Purchases', icon: faShoppingCart, path: '/my-purchases' },
  { id: 'payment', label: 'Payment', icon: faCreditCard, path: '/payment' },
  { id: 'thankInstructor', label: 'Thank Instructor', icon: faHeart, path: '/thank-instructor/1' },
  { id: 'ticketRequest', label: 'Ticket Request', icon: faTicketAlt, path: '/ticket-request' },
  { id: 'help', label: 'Help Center', icon: faQuestionCircle, path: '/help-center' },
];

export const TIME_ZONES = [
  { value: 'UTC-12:00', label: '(UTC-12:00) International Date Line West' },
  { value: 'UTC-11:00', label: '(UTC-11:00) Coordinated Universal Time-11' },
  { value: 'UTC-10:00', label: '(UTC-10:00) Hawaii' },
  { value: 'UTC-09:00', label: '(UTC-09:00) Alaska' },
  { value: 'UTC-08:00', label: '(UTC-08:00) Pacific Time (US & Canada)' },
  { value: 'UTC-07:00', label: '(UTC-07:00) Mountain Time (US & Canada)' },
  { value: 'UTC-06:00', label: '(UTC-06:00) Central Time (US & Canada)' },
  { value: 'UTC-05:00', label: '(UTC-05:00) Eastern Time (US & Canada)' },
  { value: 'UTC-04:00', label: '(UTC-04:00) Atlantic Time (Canada)' },
  { value: 'UTC+00:00', label: '(UTC+00:00) London, Dublin, Lisbon' },
  { value: 'UTC+01:00', label: '(UTC+01:00) Berlin, Paris, Rome' },
  { value: 'UTC+02:00', label: '(UTC+02:00) Cairo, Athens, Istanbul' },
  { value: 'UTC+03:00', label: '(UTC+03:00) Moscow, Kuwait, Riyadh' },
  { value: 'UTC+04:00', label: '(UTC+04:00) Dubai, Baku' },
  { value: 'UTC+05:00', label: '(UTC+05:00) Karachi, Tashkent' },
  { value: 'UTC+05:30', label: '(UTC+05:30) Chennai, Kolkata, Mumbai, New Delhi' },
  { value: 'UTC+06:00', label: '(UTC+06:00) Dhaka, Almaty' },
  { value: 'UTC+07:00', label: '(UTC+07:00) Bangkok, Hanoi, Jakarta' },
  { value: 'UTC+08:00', label: '(UTC+08:00) Beijing, Singapore, Hong Kong' },
  { value: 'UTC+09:00', label: '(UTC+09:00) Tokyo, Seoul' },
  { value: 'UTC+10:00', label: '(UTC+10:00) Sydney, Melbourne' },
  { value: 'UTC+12:00', label: '(UTC+12:00) Auckland, Fiji' },
];

export const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'it', label: 'Italian' },
  { value: 'pt', label: 'Portuguese' },
  { value: 'ru', label: 'Russian' },
  { value: 'zh', label: 'Chinese' },
  { value: 'ja', label: 'Japanese' },
  { value: 'ko', label: 'Korean' },
  { value: 'ar', label: 'Arabic' },
  { value: 'hi', label: 'Hindi' },
];

export const CONNECTED_DEVICES = [
  { id: 'windows-chrome', name: 'Windows PC - Chrome', lastActive: 'Today at 2:30 PM' },
  { id: 'iphone-safari', name: 'iPhone - Safari', lastActive: 'Yesterday at 10:15 AM' },
];
