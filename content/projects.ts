/**
 * Projects shown on /projects. Add, remove or reorder entries here.
 *
 * tagline:     one line under the name.
 * year/status: shown next to the name, e.g. year '2018', status 'deprecated'.
 * builtWith:   short list of technologies, as one string.
 * impact:      optional line on what the work achieved.
 * links:       external URLs, or internal paths such as '/blog/<slug>'.
 * image:       put the file in /public and give its real pixel size.
 *
 * Text that starts with "[Placeholder" is rendered visibly marked.
 */

export type Project = {
  name: string;
  tagline?: string;
  year?: string;
  status?: string;
  description: string;
  builtWith?: string;
  impact?: string;
  links?: { label: string; href: string }[];
  image?: { src: string; width: number; height: number; alt: string };
};

export const projects: Project[] = [
  {
    name: 'CourseManage.org',
    tagline: 'AI-Powered Course Creation and Portfolio Management',
    description:
      'I conceived, architected, and developed CourseManage.org from the ground up, building a full-stack AI-powered platform that transforms ideas and documents into structured learning experiences. It integrates multiple AI providers through a unified backend, asynchronous processing, authentication, and payment infrastructure, bringing together software engineering, AI integration, and product development.',
    builtWith:
      'Next.js, Python, Quart, PostgreSQL, Redis, OpenAI, Gemini, IBM Watsonx and many more.',
    links: [
      { label: 'Explore CourseManage.org', href: 'https://www.coursemanage.org' },
    ],
  },
  {
    name: 'Enterprise Technology Education',
    tagline: 'Sharing technical knowledge that has launched careers.',
    description:
      "I write advanced technical courses and lead global teams responsible for their development and delivery. From enterprise computing, operating systems, data replication/migration to distributed storage, I've focused on making specialized knowledge practical and accessible.",
    impact:
      'Helping launch and advance thousands of careers in system administration, IT operations, and software development.',
    links: [
      {
        label: 'My Coursera Courses',
        href: 'https://www.coursera.org/instructor/upenr',
      },
      {
        label: 'Enterprise Technology Training',
        href: 'https://www.ibm.com/training/systems',
      },
    ],
  },
  {
    name: 'IBM Cloud Access Automation',
    tagline: 'Automating cloud access, identity management, and operational workflows.',
    description:
      'I designed and developed a cloud-native application in a very short amount of time that automates temporary access to IBM Cloud infrastructure, replacing manual user provisioning with API-driven workflows. Built with Python and Flask, the application integrates IBM Cloud IAM for access management, automates account expiration and cleanup, and captures user feedback in a cloud-hosted NoSQL database.',
    builtWith:
      'Python, Flask, REST APIs, IBM Cloud IAM, IBM Cloud Code Engine, Cloudant (NoSQL).',
    links: [
      {
        label: 'Read more',
        href: 'https://community.ibm.com/community/user/blogs/upendra-rajan/2025/10/23/powervs-training',
      },
    ],
  },
  {
    name: 'Stock Returns Finder',
    status: 'deprecated',
    year: '2020',
    description:
      'A free Android app that shows Return on Capital Employed, Return on Equity and Return on Assets for any company in the world. I used to calculate these ratios by hand for several companies, and wanted to automate it. Paid services cost money and often miss companies listed on foreign exchanges.',
    builtWith: 'Android, Java, JSON parsing, Yahoo Finance data.',
    links: [{ label: 'Read the blog post', href: '/blog/stock-returns-finder' }],
    image: {
      src: '/static/images/roceapp/image002.jpg',
      width: 540,
      height: 1080,
      alt: 'Navigation drawer of the Value Finder Android app, listing Home, View previous result, Find stock ticker, Manual calculator and Share App Link.',
    },
  },
  {
    name: 'Twitter Personality Insights',
    status: 'deprecated',
    year: '2018',
    description:
      'An Android app that takes a Twitter ID, reads what that person has written, and returns personality insights from IBM Watson. Research links the words people use to their personality traits, and Twitter was an easy source of written text, so I built an experiment around it.',
    builtWith: 'Android, Twitter4J, IBM Watson Personality Insights.',
    links: [
      {
        label: 'Read the blog post',
        href: '/blog/twitter-ibm-watson-ai-personality-insights',
      },
    ],
    image: {
      src: '/static/images/Personalityapp/phone/device-2017-12-30-193226.png',
      width: 1440,
      height: 2560,
      alt: 'The Analyzed Tweets screen of the Personality Insights Android app, showing a list of tweets.',
    },
  },
];
