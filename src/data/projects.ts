import careerFitScreenshot from '../assets/projects/CareerFit AI — Portfolio showcase.png'
import veterinaryScreenshot from '../assets/projects/Compro Veterinary Portfolio Showcase.png'
import sleepScreenshot from '../assets/projects/Don’t Forget Sleep App Showcase.png'
import placeLogScreenshot from '../assets/projects/PlaceLog Travel Journal Showcase.png'
import siftScreenshot from '../assets/projects/SIFT AI-Powered Hiring Dashboard.png'
import apdScreenshot from '../assets/projects/Simovis Next.js Frontend Dashboard Poster.png'
import careerFitWebp1120 from '../assets/projects/career-fit-ai-1120.webp'
import careerFitWebp720 from '../assets/projects/career-fit-ai-720.webp'
import veterinaryWebp1120 from '../assets/projects/fanina-company-profile-1120.webp'
import veterinaryWebp720 from '../assets/projects/fanina-company-profile-720.webp'
import sleepWebp1120 from '../assets/projects/dont-forget-sleep-1120.webp'
import sleepWebp720 from '../assets/projects/dont-forget-sleep-720.webp'
import placeLogWebp1120 from '../assets/projects/placelog-1120.webp'
import placeLogWebp720 from '../assets/projects/placelog-720.webp'
import siftWebp1120 from '../assets/projects/sift-1120.webp'
import siftWebp720 from '../assets/projects/sift-720.webp'
import apdWebp1120 from '../assets/projects/apd-detection-1120.webp'
import apdWebp720 from '../assets/projects/apd-detection-720.webp'
import energyWiseScreenshot from '../assets/projects/energyWise.png'

export interface CaseStudySection { title: string; body: string }
export type ProjectMoment = 'clear-morning' | 'golden-hour' | 'soft-afternoon' | 'moonlit-night' | 'twilight' | 'first-light'
export type ProjectDiscipline = 'web' | 'mobile' | 'data-ai'
export interface ProjectContribution { title: string; body: string }
export interface Project {
  slug: string; title: string; category: string; role: string; summary: string
  period?: string; scope?: string
  discipline: ProjectDiscipline
  moment: ProjectMoment; momentLabel: string; contributions: ProjectContribution[]
  technologies: string[]; featured?: boolean
  accent: 'signal' | 'ink' | 'paper' | 'grid' | 'beam' | 'orbit'
  screenshot?: {
    src: string
    alt: string
    webp?: { small: string; large: string }
  }
  sections?: CaseStudySection[]; githubUrl?: string; liveUrl?: string
}

export const projects: Project[] = [
  {
    slug: 'apd-detection', title: 'APD Detection', category: 'Web Application / Frontend Development',
    discipline: 'web',
    role: 'Frontend Developer · Collaborative Project', accent: 'signal', featured: true,
    period: 'Sep–Nov 2026', scope: 'Frontend ownership · 8-person team',
    moment: 'clear-morning', momentLabel: 'Clear Morning',
    summary: 'Simovis is a personal protective equipment (PPE) monitoring dashboard that brings CCTV feeds, site management, and violation evidence into one interface.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'FastAPI'],
    contributions: [
      { title: 'Frontend ownership', body: 'Built the full Next.js frontend, including authentication and dashboard flows, while collaborating with the development team.' },
      { title: 'Operational interfaces', body: 'Developed user and location management alongside CCTV monitoring views.' },
      { title: 'API integration', body: 'Connected frontend workflows to FastAPI endpoints and presented violation evidence clearly.' },
    ],
    screenshot: { src: apdScreenshot, alt: 'APD Detection monitoring dashboard interface showcase', webp: { small: apdWebp720, large: apdWebp1120 } },
    sections: [
      { title: 'The challenge', body: 'The dashboard needed to support day-to-day monitoring and make past violation evidence easy to review alongside user and site data.' },
      { title: 'How I kept the interface consistent', body: 'I built reusable React components and shared layouts across management and monitoring screens, then connected the workflows to the team’s FastAPI backend.' },
    ],
  },
  {
    slug: 'placelog', title: 'PlaceLog', category: 'Full-Stack Web Application', role: 'Full-Stack Developer', accent: 'ink', featured: true,
    githubUrl: 'https://github.com/gantarimentari/uts-pl-24-545756-SV-25752',
    period: 'Oct 2026', scope: 'Individual academic project',
    discipline: 'web',
    moment: 'golden-hour', momentLabel: 'Golden Hour',
    summary: 'A full-stack place logging application focused on reliable API integration, maintainable CRUD flows, testing, and delivery automation.',
    technologies: ['Vue', 'TypeScript', 'Laravel', 'MySQL', 'Docker', 'GitHub Actions'],
    contributions: [
      { title: 'Built', body: 'Created a Vue and TypeScript interface with a Laravel REST API, Sanctum authentication, and MySQL-backed CRUD workflows.' },
      { title: 'Tested', body: 'Validated successful, invalid, and unauthorized API behavior through Postman and Laravel feature tests.' },
      { title: 'Delivered', body: 'Containerized the app with Docker Compose and Nginx, configured GitHub Actions CI/CD, and added health checks and structured logs.' },
    ],
    screenshot: { src: placeLogScreenshot, alt: 'PlaceLog travel journal application interface showcase', webp: { small: placeLogWebp720, large: placeLogWebp1120 } },
    sections: [
      { title: 'The challenge', body: 'I wanted to take a place journal through the full delivery cycle, from authenticated place management to API validation and a repeatable deployment setup.' },
      { title: 'How I validated it', body: 'I used Postman to exercise the API and Laravel feature tests to check authentication, place creation and updates, and HTTP responses for invalid or unauthorized requests.' },
    ],
  },
  {
    slug: 'fanina-company-profile', title: 'Company Profile drh. Fanina', category: 'Frontend / Business Website', role: 'Frontend Developer · Automated UI Testing', accent: 'paper',
    period: 'Aug 2025–Jun 2026', scope: 'Frontend pages, UI testing, and deployment',
    discipline: 'web',
    liveUrl: 'https://compro-drhfanina-pad1.vercel.app/',
    moment: 'soft-afternoon', momentLabel: 'Soft Afternoon',
    summary: 'A responsive company profile website developed for a veterinary business, with automated UI testing covering key authentication and profile workflows.',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Java', 'Selenium'],
    contributions: [
      { title: 'Responsive frontend', body: 'Implemented the clinic website as a responsive interface using reusable React components.' },
      { title: 'Backend integration', body: 'Connected the Next.js frontend to a Laravel backend and implemented form validation for authentication and profile workflows.' },
      { title: 'Automated testing', body: 'Used Java and Selenium to test positive and negative login scenarios, empty fields, and profile interactions.' },
    ],
    screenshot: { src: veterinaryScreenshot, alt: 'Veterinary company profile website interface showcase', webp: { small: veterinaryWebp720, large: veterinaryWebp1120 } },
    sections: [
      { title: 'Working with the clinic and designers', body: 'I implemented the frontend pages and collaborated with designers and stakeholders to keep the responsive implementation consistent through deployment.' },
      { title: 'How I validated it', body: 'Selenium assertions compared expected and actual behavior for successful and failed login, empty inputs, and profile viewing and editing.' },
    ],
  },
  {
    slug: 'dont-forget-sleep', title: "Don't Forget Sleep", category: 'Mobile Application',
    githubUrl: 'https://github.com/kentarotaro/DontForgetSleep',
    discipline: 'mobile',
    role: 'Flutter Developer · Collaborative Project', accent: 'grid',
    period: 'Jun 2026', scope: 'GDG on Campus UGM hackathon project',
    moment: 'moonlit-night', momentLabel: 'Moonlit Night',
    summary: 'A Flutter sleep-tracking application designed to help users record their sleep and maintain more intentional rest routines.',
    technologies: ['Flutter', 'Dart'],
    contributions: [
      { title: 'Mobile interface', body: 'Contributed to the Flutter user interface and navigation across the application.' },
      { title: 'Sleep routines', body: 'Built screens for sleep schedules, duration tracking, reminders, and statistics.' },
      { title: 'Application integration', body: 'Implemented authentication and connected application features to backend services.' },
    ],
    screenshot: { src: sleepScreenshot, alt: "Don't Forget Sleep application interface showcase", webp: { small: sleepWebp720, large: sleepWebp1120 } },
  },
  {
    slug: 'career-fit-ai', title: 'Career Fit AI', category: 'AI-Related Application', role: 'Frontend Developer · UI/UX Designer', accent: 'beam',
    discipline: 'data-ai',
    moment: 'twilight', momentLabel: 'Twilight',
    summary: 'An AI-assisted CV screening and job-matching platform developed for GEMASTIK 2026 by a selected UGM contingent. I contributed to the frontend development and UI/UX design.',
    technologies: [],
    contributions: [
      { title: 'Interface design', body: 'Designed the user interface for the CV-screening and career-exploration experience.' },
      { title: 'Frontend contribution', body: 'Developed the frontend collaboratively after the team was selected through UGM’s contingent process for GEMASTIK 2026.' },
    ],
    screenshot: { src: careerFitScreenshot, alt: 'Career Fit AI application interface showcase', webp: { small: careerFitWebp720, large: careerFitWebp1120 } },
    sections: [
      { title: 'Competition context', body: 'The team developed Career Fit AI for GEMASTIK 2026 after being selected through UGM’s contingent process.' },
    ],
  },
  {
    slug: 'sift', title: 'SIFT', category: 'AI-Related Application', role: 'Frontend Developer · Collaborative Project', accent: 'orbit',
    githubUrl: 'https://github.com/gantarimentari/gdgoc-team5',
    discipline: 'data-ai',
    moment: 'first-light', momentLabel: 'First Light',
    summary: 'An AI-powered recruitment platform developed with the GDGoC UGM project team. I contributed to the frontend using Next.js and Tailwind CSS.',
    technologies: ['Next.js', 'Tailwind CSS'],
    contributions: [
      { title: 'Frontend implementation', body: 'Contributed responsive interface work using Next.js and Tailwind CSS.' },
      { title: 'Team delivery', body: 'Worked within the GDGoC UGM project team to translate shared product decisions into frontend screens.' },
    ],
    screenshot: { src: siftScreenshot, alt: 'SIFT AI-powered hiring dashboard interface showcase', webp: { small: siftWebp720, large: siftWebp1120 } },
    sections: [
      { title: 'Project context', body: 'SIFT was developed as a collaborative project in the Google Developer Groups on Campus UGM community.' },
    ],
  },
  {
    slug: 'energywise', title: 'EnergyWise', category: 'Energy Consumption Prediction / Data Science',
    githubUrl: 'https://github.com/gantarimentari/energy-consumption-prediction',
    discipline: 'data-ai',
    role: 'Data Science / Machine Learning', accent: 'orbit',
    period: 'Dec 2026', scope: 'Academic project',
    moment: 'first-light', momentLabel: 'First Light',
    summary: 'A household energy prediction app that uses a Random Forest Regressor to estimate appliance consumption in Wh per 10-minute interval from lighting, indoor conditions, weather, and observation time.',
    technologies: ['Python', 'Random Forest Regressor', 'Streamlit'],
    contributions: [
      { title: 'Data exploration', body: 'Explored the UCI Appliances Energy Prediction dataset and examined data quality, outliers, and feature correlations.' },
      { title: 'Feature preparation', body: 'Prepared time-based hour and day-of-week features, tested Boruta feature selection, and excluded the random rv1 and rv2 columns. The final model uses 27 features without Boruta selection.' },
      { title: 'Modeling and delivery', body: 'Tuned a Random Forest Regressor and integrated the trained model into a Streamlit application.' },
    ],
    sections: [
      { title: 'Test results', body: 'On the documented historical test split, the model reached a mean absolute error of 32.65 Wh, an RMSE of 68.38 Wh, and an R² of 0.5461.' },
    ],
    screenshot: { src: energyWiseScreenshot, alt: 'EnergyWise household energy prediction application' },
  },
]

export const getProject = (slug?: string) => projects.find((project) => project.slug === slug)
