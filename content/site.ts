/**
 * Site-wide copy and links. Edit this file to change text on the Home and
 * About pages and in the footer. No layout code lives here.
 *
 * Anything that starts with "[Placeholder" is content still to be written.
 * It is rendered visibly marked on the page so it cannot be missed.
 *
 * Note: no email address is published anywhere on the site, by design.
 */

const intro =
  'Interested in enterprise technology leadership, hands-on software development, technical content, business strategy, value investing, and allocating capital for growth.';

export const site = {
  name: 'Upendra Rajan',
  url: 'https://upenr.vercel.app',
  description:
    'Upendra Rajan: interested in enterprise technology leadership, hands-on software development, technical content, business strategy, value investing, and allocating capital for growth.',
  intro,

  nav: [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    { href: '/writing', label: 'Writing' },
    { href: '/about', label: 'About' },
  ],

  links: {
    linkedin: 'https://www.linkedin.com/in/upenr',
    github: 'https://github.com/upenr',
    // Existing newsletter link, shown on the Writing page.
    substack: 'https://upenr.substack.com',
  },

  whatIDo: [
    {
      title: 'Technology leadership',
      text: 'I work across enterprise compute, storage, networking, operating systems, virtualization, cloud, DevOps and AI. I combine hands-on engineering and software development with global technical program leadership, so I can understand problems at a technical level, build solutions when needed, and drive adoption at scale.',
    },
    {
      title: 'Building software',
      text: 'I design and build AI-powered applications, cloud-based solutions, and automation tools. My approach combines technical problem-solving, minimal design, and an entrepreneurial mindset.',
    },
    {
      title: 'Investing and business',
      text: 'I follow the principles of value investing, drawing inspiration from Warren Buffett and other value investors. I enjoy studying businesses, understanding what makes them exceptional, and finding long-term compounders.',
    },
  ],

  about: {
    title: 'About Me',
    photo: {
      src: '/static/images/upen.jpg',
      width: 800,
      height: 800,
      alt: 'Portrait of Upendra Rajan, wearing glasses and a checked shirt, with library bookshelves behind him.',
    },
    lead: "I'm Upendra Rajan.",
    intro: [
      "I'm a computer engineer and technology leader at IBM, responsible for global technical programs and a portfolio of enterprise services generating millions of dollars in revenue.",
      'I bring technical curiosity, sound business judgment, and a strong sense of ownership to everything I do. Outside of technology, I read and listen extensively about value investing, with a particular interest in efficient capital allocation and growing businesses that can compound value over the long term.',
    ],
    work: {
      title: 'My Work',
      role: 'Senior Technical Program Manager | IBM Infrastructure',
      paragraphs: [
        'I joined IBM Infrastructure and worked on several products across enterprise compute, storage, networking, operating systems, virtualization, cloud, and automation.',
        "I've helped build and expand a global technical portfolio covering more than 100 offerings, working with engineers, architects, product teams, and external partners to develop and deliver solutions for some of the largest enterprise clients worldwide. My responsibilities extend from technical development and program execution to investment planning, vendor management, and business operations.",
      ],
    },
    impact: {
      title: 'Leadership and Impact',
      items: [
        {
          title: 'Global Program Leadership',
          text: 'Lead internationally distributed technical teams, coordinating engineering, product management, and business stakeholders to deliver complex programs across enterprise infrastructure.',
        },
        {
          title: 'Technology and Product Expertise',
          text: 'Work across processor architecture, Linux, AIX, IBM i, enterprise storage, virtualization, private cloud, DevOps automation, and AI implementation, combining technical knowledge with practical implementation experience.',
        },
        {
          title: 'Business and Operational Management',
          text: 'Manage portfolio priorities, infrastructure investments, resource planning, and vendor relationships, working with senior leadership to make informed decisions and improve operational efficiency.',
        },
        {
          title: 'Customer Adoption and Growth',
          text: 'Expanded global technical offerings, increased platform engagement, and maintained consistently high customer satisfaction.',
        },
        {
          title: 'Technical Communication',
          text: 'Presented at more than 30 international conferences and workshops, sharing technical demonstrations and practical knowledge with engineers, enterprise customers, and executives.',
        },
        {
          title: 'AI and Automation',
          text: 'Own AI-assisted workflows for technical content development and quality review, and have used them across content development, publishing, and delivery, introducing automation to improve consistency and efficiency across the portfolio.',
        },
      ],
      closing:
        'My work has allowed me to collaborate with talented professionals around the world, solve challenging technical problems, and contribute to programs serving some of the largest enterprise clients globally.',
    },
  },
};

export const isPlaceholder = (text: string) => text.startsWith('[Placeholder');
