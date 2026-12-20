// All content is taken from Muhammad Salman's resume. Nothing here is invented.
// Fields left empty (e.g. linkedin) are hidden in the UI until you fill them in.

export const profile = {
  name: 'Muhammad Salman',
  shortName: 'Sal',
  location: 'Karachi, Pakistan',
  email: 'm.salman25900@gmail.com',
  phone: '+92-315-240-3338',
  linkedin: '', // add your LinkedIn URL, e.g. https://www.linkedin.com/in/your-handle
  github: '', // add your GitHub URL if you want it shown
  resume: '/Muhammad_Salman_Resume.pdf',
  tagline: 'WordPress development, technical SEO and web solutions.',
  roles: [
    'WordPress Developer',
    'Team Lead Web Developer',
    'Technical SEO Specialist',
    'Web Solutions & CMS Expert',
    'Data Analytics Enthusiast',
  ],
  intro:
    'Web developer with 6+ years of experience building responsive websites and web applications. I specialise in custom WordPress themes, WooCommerce, front-end development and performance optimisation, and I currently lead web development at Data Rector.',
}

export const stats = [
  { value: '6+', label: 'Years of experience' },
  { value: '60%', label: 'Faster load times achieved' },
  { value: 'WordPress', label: 'Core specialisation' },
]

export const about = [
  'I started my career in 2018 building responsive websites with HTML5, CSS3 and JavaScript, then moved deep into WordPress: converting PSD and XD designs into custom themes, writing plugins, and building WooCommerce integrations.',
  'Along the way I moved from developer to team lead, supervising a team of three developers, coordinating project specifications and managing client relationships. Today I am Head of Web Development at Data Rector, where I lead initiatives and architect scalable solutions for enterprise-level projects.',
  'I also hold an MS in Data Science from NED University, which fuels my interest in analytics. I use Google Analytics and Power BI alongside SEO and speed optimisation to make sure the sites I build perform as well as they look.',
]

export const experience = [
  {
    title: 'Head of Web Development',
    company: 'Data Rector',
    period: 'Aug 2025 – Present',
    points: [
      'Lead web development initiatives and oversee team performance.',
      'Architect scalable solutions for enterprise-level projects.',
    ],
    tags: ['Team Leadership', 'Solution Architecture'],
  },
  {
    title: 'Senior Web Developer',
    company: 'Qordata Labs',
    period: 'Nov 2022 – Jul 2025',
    points: [
      'Developed and maintained WordPress websites and custom themes.',
      'Optimised website performance, improving load times by 60%.',
      'Implemented custom PHP solutions and WooCommerce integrations.',
    ],
    tags: ['WordPress', 'PHP', 'WooCommerce'],
    highlight: '60% faster load times',
  },
  {
    title: 'Web Development Team Lead',
    company: 'Centric Tech Inc.',
    period: 'Apr 2022 – Oct 2022',
    points: [
      'Supervised a team of 3 developers and improved project delivery by 25%.',
      'Managed client relationships and coordinated project specifications.',
    ],
    tags: ['Team Leadership', 'Client Management'],
    highlight: '25% better project delivery',
  },
  {
    title: 'Senior Web Developer',
    company: 'ABTACH LTD',
    period: 'Jan 2021 – Mar 2022',
    points: [
      'Converted PSD and XD designs into responsive WordPress themes.',
      'Developed custom plugins and performed SEO optimisation.',
    ],
    tags: ['WordPress', 'PSD / XD to WP', 'SEO'],
  },
  {
    title: 'Associate Executive Web Developer',
    company: 'ABTACH LTD',
    period: 'Jan 2020 – Dec 2020',
    points: ['Assisted senior developers in website creation and maintenance.'],
    tags: ['WordPress'],
  },
  {
    title: 'Assistant Executive Web Developer',
    company: 'ABTACH LTD',
    period: 'Jun 2019 – Dec 2019',
    points: ['Developed WordPress websites and supported team projects.'],
    tags: ['WordPress'],
  },
  {
    title: 'Web Developer',
    company: 'MindAqua',
    period: 'Sep 2018 – Jun 2019',
    points: [
      'Designed and developed responsive websites using HTML5, CSS3 and JavaScript.',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
]

export const skills = [
  {
    category: 'Frontend Development',
    items: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Bootstrap', 'Responsive Design'],
  },
  {
    category: 'WordPress & CMS',
    items: ['Custom Theme Development', 'WooCommerce', 'Elementor', 'WordPress Plugins'],
  },
  {
    category: 'Backend & Programming',
    items: ['PHP', 'MySQL', 'Custom Post Types'],
  },
  {
    category: 'SEO & Performance',
    items: ['SEO', 'Speed Optimization'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Adobe Photoshop', 'Figma', 'XD to WordPress Conversion'],
  },
  {
    category: 'Data Analytics',
    items: ['Power BI', 'Google Analytics', 'Data Science (MS)'],
  },
]

// Only the sites listed in the resume's portfolio section. Descriptions stay
// generic because the resume gives no details about each project.
export const projects = [
  { title: 'Veraqor', url: 'https://veraqor.io', domain: 'veraqor.io' },
  { title: 'Centric Tech', url: 'https://centrictech.com', domain: 'centrictech.com' },
  { title: 'Ocean Design Pro', url: 'https://oceandesignpro.com', domain: 'oceandesignpro.com' },
  { title: 'Xplooya', url: 'https://xplooya.com', domain: 'xplooya.com' },
  { title: 'Epoc Labs', url: 'https://epoclabs.com', domain: 'epoclabs.com' },
  { title: 'Digital Service Lab', url: 'https://digitalservicelab.online', domain: 'digitalservicelab.online' },
  { title: 'Crystal Stays', url: 'https://crystalstays.co.uk', domain: 'crystalstays.co.uk' },
  { title: 'Forever Next Year Club', url: 'https://forevernextyearclub.com', domain: 'forevernextyearclub.com' },
].map((p) => ({
  ...p,
  description: 'Live website from my portfolio.',
}))

export const education = [
  {
    degree: 'Master of Science in Data Science',
    school: 'NED University of Engineering and Technology',
    period: '2020 – 2022',
  },
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'Iqra University',
    period: '2014 – 2018',
  },
]

export const certifications = [
  { title: 'What is Data Science?', issuer: 'Coursera', date: 'July 2021' },
  { title: 'Tools for Data Science', issuer: 'Coursera', date: 'July 2021' },
]

export const languages = ['English (Professional)', 'Urdu (Native)']

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
