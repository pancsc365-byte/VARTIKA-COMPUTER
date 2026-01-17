import { AdminCredentials, Course } from './types';

export const ADMIN_CREDS: AdminCredentials = {
  user: 'Bhanuadmin',
  pass: 'Bhanuadmin@1994'
};

export const COURSES_LIST: Course[] = [
  {
    id: 1,
    title: 'ADCA',
    duration: '12 Months',
    description: 'Advance Diploma in Computer Application. Complete office automation and programming.',
    icon: '💻',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    title: 'DCA',
    duration: '6 Months',
    description: 'Diploma in Computer Application. Fundamental computer skills for beginners.',
    icon: '⌨️',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    title: 'TALLY PRIME',
    duration: '3 Months',
    description: 'Complete Accounting with GST. Professional accounting software training.',
    icon: '📊',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 4,
    title: 'WEB DESIGN',
    duration: '6 Months',
    description: 'HTML, CSS, JavaScript, React. Build modern responsive websites.',
    icon: '🎨',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 5,
    title: 'C / C++',
    duration: '3 Months',
    description: 'Programming logic and foundation. Essential for computer science students.',
    icon: '⚙️',
    color: 'from-indigo-500 to-violet-500'
  },
  {
    id: 6,
    title: 'DTP',
    duration: '3 Months',
    description: 'Desktop Publishing. Photoshop, CorelDraw, PageMaker.',
    icon: '🖨️',
    color: 'from-yellow-400 to-orange-500'
  }
];

export const CONTACT_INFO = {
  mobile: '9709280515',
  email: 'vartikacomputereducation@gmail.com',
  facebook: 'https://www.facebook.com/profile.php?id=61570930778788',
  address: 'Suiya Bazar, Near UCO Bank, BANKA-813106 (BIHAR)'
};

export const FACTS = [
  { label: 'Students Trained', value: '5000+' },
  { label: 'Years Experience', value: '10+' },
  { label: 'Courses', value: '20+' },
  { label: 'Expert Trainers', value: '15+' }
];

export const TESTIMONIALS = [
  { name: 'Rahul Kumar', course: 'ADCA', text: 'Best institute in Banka! The teachers are very supportive.' },
  { name: 'Priya Singh', course: 'Web Design', text: 'I learned coding from scratch here. Now I can build websites.' },
  { name: 'Amit Roy', course: 'Tally', text: 'Great environment for learning accounting. Highly recommended.' }
];