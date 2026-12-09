// Fictional studio configuration for portfolio and learning purposes.
// Email, phone, domain, and social profiles remain neutral placeholders until deployment.
export const site = {
  name: 'ATELIER NOIR',
  shortName: 'Atelier Noir',
  industry: 'Architecture and Interior Design',
  tagline: 'Spaces that tell stories',
  url: import.meta.env.VITE_SITE_URL || 'https://example.com',
  city: 'Kozhikode, Kerala, India',
  email: 'hello@example.com',
  phone: '+00 000 000 0000',
  address: 'Kozhikode, Kerala, India (Fictional demo studio)',
  hours: 'Monday to Friday, 9:30 to 18:00 IST (Demo schedule)',
  // Intentionally empty: add verified studio social links only when ready for live launch.
  socials: [],
}

export const navLinks = [
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]
