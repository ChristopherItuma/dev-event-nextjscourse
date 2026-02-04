export type Event = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: Event[] = [
  {
    title: 'React Summit 2026',
    image: '/images/event1.png',
    slug: 'react-summit-2026',
    location: 'Amsterdam, Netherlands',
    date: 'May 12-14, 2026',
    time: '09:00 AM - 05:00 PM'
  },
  {
    title: 'Next.js Conf',
    image: '/images/event2.png',
    slug: 'nextjs-conf-2026',
    location: 'Online / San Francisco, CA',
    date: 'June 2, 2026',
    time: '10:00 AM - 04:00 PM PT'
  },
  {
    title: 'Google I/O 2026',
    image: '/images/event3.png',
    slug: 'google-io-2026',
    location: 'Mountain View, CA, USA',
    date: 'May 19-21, 2026',
    time: '08:30 AM - 06:00 PM PT'
  },
  {
    title: 'Microsoft Build',
    image: '/images/event4.png',
    slug: 'microsoft-build-2026',
    location: 'Seattle, WA, USA',
    date: 'May 27-29, 2026',
    time: '09:00 AM - 05:30 PM PT'
  },
  {
    title: 'JSConf EU',
    image: '/images/event5.png',
    slug: 'jsconf-eu-2026',
    location: 'Lisbon, Portugal',
    date: 'October 7-9, 2026',
    time: '09:30 AM - 05:00 PM'
  },
  {
    title: 'HackMIT',
    image: '/images/event6.png',
    slug: 'hackmit-2026',
    location: 'Cambridge, MA, USA',
    date: 'September 12-13, 2026',
    time: '06:00 PM - 11:59 PM'
  },
  {
    title: 'DevFest Global',
    image: '/images/event-full.png',
    slug: 'devfest-global-2026',
    location: 'Multiple Cities / Online',
    date: 'November 2026 (various dates)',
    time: 'Varies by city'
  }
];
