// Fictional people and categories only — nothing here belongs to a real OCAI or IdiaOne system.

const adminAccount = {
  name: 'Awards Team',
  email: 'admin@ocai.example.com',
  password: 'Admin@2026',
  role: 'admin',
};

const DEMO_USER_PASSWORD = 'Member@2026';

const demoUsers = [
  { name: 'Ayesha Khan', email: 'ayesha@ocai.example.com' },
  { name: 'Daniel Okafor', email: 'daniel@ocai.example.com' },
  { name: 'Mariam Siddiqui', email: 'mariam@ocai.example.com' },
  { name: 'Lucas Romero', email: 'lucas@ocai.example.com' },
  { name: 'Priya Nair', email: 'priya@ocai.example.com' },
];

const awards = [
  {
    title: 'Young Innovator of the Year',
    description:
      'Celebrates a young person whose invention, app or community project solves a real problem in a new way.',
    eligibilityCriteria:
      'Open to nominees aged 8–25. The project must have been built or launched between January 2025 and June 2026, with evidence of real users or testing.',
    isActive: true,
  },
  {
    title: 'Community Champion',
    description:
      'For the person who shows up for their neighbourhood week after week — organising, volunteering and bringing people together.',
    eligibilityCriteria:
      'At least 12 months of sustained voluntary work with a registered charity, school or community group. Paid staff roles are not eligible.',
    isActive: true,
  },
  {
    title: 'Creative Arts Excellence',
    description:
      'Recognises outstanding work in visual art, music, film, writing or performance that moved an audience.',
    eligibilityCriteria:
      'Work must have been publicly exhibited, published or performed in 2025–2026. Include a link to the work in the social profile field.',
    isActive: true,
  },
  {
    title: 'Sustainability Leader',
    description:
      'Honours an individual driving measurable environmental change — less waste, cleaner energy or greener habits.',
    eligibilityCriteria:
      'Nominees must show a measurable outcome (for example tonnes of waste diverted or trees planted) from an initiative they personally led.',
    isActive: true,
  },
  {
    title: 'Sports Achievement',
    description:
      'For athletes whose dedication and results this season set a new standard at club, regional or national level.',
    eligibilityCriteria:
      'Competitive results achieved between September 2025 and August 2026 at an officially sanctioned event. Amateur and para-athletes are welcome.',
    isActive: true,
  },
  {
    title: 'Educator of the Year',
    description:
      'Celebrates a teacher, tutor or mentor whose work changed how their students learn and see themselves.',
    eligibilityCriteria:
      'Nominees must have taught or mentored for at least two years. Nominations from current or former students are especially encouraged.',
    isActive: true,
  },
  {
    title: 'Digital Media Creator',
    description:
      'For creators whose online content informs or inspires. Paused while the judging panel reviews the criteria.',
    eligibilityCriteria:
      'A public channel with consistent original content published over the past 12 months.',
    isActive: false,
  },
];

// Each entry names its nominator and award by email/title; the seed script resolves them to ids.
const nominations = [
  {
    submittedBy: 'ayesha@ocai.example.com',
    award: 'Young Innovator of the Year',
    nominateFor: 'someone',
    nomineeName: 'Zara Ahmed',
    nomineeEmail: 'zara.ahmed@mail.example.com',
    nomineePhone: '+92 300 1234567',
    socialProfileUrl: 'https://www.linkedin.com/in/zara-ahmed-example',
    biography:
      'Zara built a low-cost water quality sensor with her school science club and shared the design with three nearby villages.',
    ageGroup: '8-17',
    guardianName: 'Farah Ahmed',
    guardianContact: '+92 300 7654321',
    status: 'Accepted',
    adminRemarks: 'Strong evidence of real-world use. Shortlisted for the final round.',
  },
  {
    submittedBy: 'ayesha@ocai.example.com',
    award: 'Community Champion',
    nominateFor: 'someone',
    nomineeName: 'Imran Qureshi',
    nomineeEmail: 'imran.q@mail.example.com',
    nomineePhone: '+92 321 5550101',
    socialProfileUrl: '',
    biography:
      'Imran has run a Saturday food bank from his garage for three years, feeding around 80 families each week.',
    ageGroup: '41+',
    status: 'Pending',
  },
  {
    submittedBy: 'daniel@ocai.example.com',
    award: 'Sports Achievement',
    nominateFor: 'self',
    nomineeName: 'Daniel Okafor',
    nomineeEmail: 'daniel@ocai.example.com',
    nomineePhone: '+44 7700 900123',
    socialProfileUrl: 'https://www.instagram.com/daniel.runs.example',
    biography:
      'I won the regional 10,000m title in March 2026 after returning from a knee injury, and now coach the junior squad at my club.',
    ageGroup: '26-40',
    status: 'Pending',
  },
  {
    submittedBy: 'daniel@ocai.example.com',
    award: 'Educator of the Year',
    nominateFor: 'someone',
    nomineeName: 'Grace Mensah',
    nomineeEmail: 'grace.mensah@mail.example.com',
    nomineePhone: '+44 7700 900456',
    socialProfileUrl: '',
    biography:
      'Ms Mensah started an after-school coding club that has taken twenty students from no experience to building their own games.',
    ageGroup: '41+',
    status: 'Accepted',
    adminRemarks: 'Wonderful letters of support from former students.',
  },
  {
    submittedBy: 'mariam@ocai.example.com',
    award: 'Creative Arts Excellence',
    nominateFor: 'self',
    nomineeName: 'Mariam Siddiqui',
    nomineeEmail: 'mariam@ocai.example.com',
    nomineePhone: '+92 333 4445566',
    socialProfileUrl: 'https://www.behance.net/mariam-example',
    biography:
      'My mural series on the history of the old city was shown at the Lahore Arts Week and is now part of a permanent public installation.',
    ageGroup: '18-25',
    status: 'Rejected',
    adminRemarks:
      'Lovely work, but the installation dates fall outside the eligibility window. Please apply again next year.',
  },
  {
    submittedBy: 'mariam@ocai.example.com',
    award: 'Sustainability Leader',
    nominateFor: 'someone',
    nomineeName: 'Hassan Raza',
    nomineeEmail: 'hassan.raza@mail.example.com',
    nomineePhone: '+92 345 1112233',
    socialProfileUrl: '',
    biography:
      'Hassan organised a city-wide plastic collection drive that diverted an estimated 4 tonnes of waste from landfill in six months.',
    ageGroup: '26-40',
    status: 'Pending',
  },
  {
    submittedBy: 'lucas@ocai.example.com',
    award: 'Sustainability Leader',
    nominateFor: 'someone',
    nomineeName: 'Sofia Martins',
    nomineeEmail: 'sofia.martins@mail.example.com',
    nomineePhone: '+351 912 345 678',
    socialProfileUrl: 'https://www.linkedin.com/in/sofia-martins-example',
    biography:
      'Sofia led the rooftop solar co-op in her building, cutting shared energy bills by a third and inspiring two neighbouring blocks to follow.',
    ageGroup: '26-40',
    status: 'Accepted',
    adminRemarks: 'Clear, measurable outcome. Well documented.',
  },
  {
    submittedBy: 'lucas@ocai.example.com',
    award: 'Young Innovator of the Year',
    nominateFor: 'someone',
    nomineeName: 'Tomás Romero',
    nomineeEmail: 'tomas.romero@mail.example.com',
    nomineePhone: '+351 913 222 111',
    socialProfileUrl: '',
    biography:
      'Tomás designed a simple app that reminds his grandparents to take their medication, now used by forty families at his school.',
    ageGroup: '8-17',
    guardianName: 'Lucas Romero',
    guardianContact: '+351 913 000 999',
    status: 'Pending',
  },
  {
    submittedBy: 'priya@ocai.example.com',
    award: 'Educator of the Year',
    nominateFor: 'someone',
    nomineeName: 'Ravi Menon',
    nomineeEmail: 'ravi.menon@mail.example.com',
    nomineePhone: '+91 98765 43210',
    socialProfileUrl: '',
    biography:
      'Mr Menon teaches maths in two languages and runs free weekend revision sessions that lifted his school pass rate noticeably.',
    ageGroup: '41+',
    status: 'Rejected',
    adminRemarks: 'Not decided this time — please add evidence of the results for next year.',
  },
];

module.exports = { adminAccount, DEMO_USER_PASSWORD, demoUsers, awards, nominations };
