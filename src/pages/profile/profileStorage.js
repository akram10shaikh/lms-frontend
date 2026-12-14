export const readStoredJson = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const writeStoredJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
};

export const readStoredString = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const writeStoredString = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
};

export const removeStoredKey = (key) => {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore storage errors.
  }
};

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const getRecentYears = (count = 40) => {
  const currentYear = new Date().getFullYear();
  return Array.from({ length: count }, (_, i) => currentYear - i);
};

export const WORK_PREFERENCE_ROLES = [
  'Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Scientist',
  'Product Manager',
  'UI/UX Designer',
  'DevOps Engineer',
  'Other',
];

export const INDUSTRIES = [
  'Technology',
  'Finance',
  'Healthcare',
  'Education',
  'E-commerce',
  'Media & Entertainment',
  'Consulting',
  'Other',
];

export const COMPANIES = ['Google', 'Microsoft', 'Amazon', 'Apple', 'Meta', 'Other'];

export const EXPERIENCE_ROLES = [
  'Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Scientist',
  'Product Manager',
  'Designer',
  'Intern',
  'Other',
];

export const INSTITUTIONS = [
  'Universidad Tecnológica de Santiago',
  'Harvard University',
  'MIT',
  'Stanford University',
  'Oxford University',
  'Other',
];

export const DEGREES = [
  "Bachelor's degree in Computer Science",
  "Bachelor's degree in Engineering",
  "Master's degree in Computer Science",
  "Master's degree in Business Administration",
  'Ph.D.',
  "Associate's degree",
  'High School Diploma',
  'Other',
];

export const LINK_PLATFORMS = [
  { value: 'LinkedIn', label: 'Linked In' },
  { value: 'GitHub', label: 'GitHub' },
  { value: 'Portfolio', label: 'Portfolio' },
  { value: 'Twitter', label: 'Twitter' },
  { value: 'Other', label: 'Other' },
];
