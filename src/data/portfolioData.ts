import bizShareImg from '../assets/BizShare.webp'
import careGiverImg from '../assets/CareGiver.webp'
import foundItImg from '../assets/FoundIt.webp'
import type { SectionDefinition, SectionId } from '../types/portfolio'
import { PROFILE } from './profile'

export interface SkillCategory {
  category: string
  items: string[]
}

export interface EducationEntry {
  qualification: string
  institution: string
  period: string
  status: string
  highlights: string[]
}

export interface ProjectImage {
  src: string
  alt: string
  caption?: string
}

export interface ProjectEntry {
  id: string
  name: string
  subtitle: string
  platform: 'mobile' | 'web' | 'desktop'
  context?: string
  featured?: boolean
  status?: 'completed' | 'upcoming'
  sequence?: string
  region?: string
  mapPosition?: { x: number; y: number }
  description: string
  problem: string
  solution: string
  images: ProjectImage[]
  technologies: string[]
  features: string[]
  githubUrl?: string
  liveUrl?: string
}

export interface ExperienceEntry {
  title: string
  context: string
  period: string
  summary: string
  highlights: string[]
  technologies: string[]
}

export interface ReferenceEntry {
  name: string
  role: string
  organization: string
  email: string
  phone: string
}

export const HOME_DATA = {
  greeting: 'Hello, I am',
  role: PROFILE.role,
  intro:
    'Software Engineering student building full-stack web and mobile applications with Java, Spring Boot, React, TypeScript, and Node.js.',
  rotatingIntros: [
    'Software Engineering student building full-stack web and mobile applications with Java, Spring Boot, React, TypeScript, and Node.js.',
    'Pursuing a Higher Diploma in Software Engineering at IJSE and a Bachelor of Information Technology at the University of Moratuwa.',
    'Experienced in designing RESTful APIs, database architectures, JWT authentication, and role-based access control.',
    'Building practical, reliable software across web, mobile, and AI-assisted systems with clean code and modern UI.',
  ],
  summary:
    'Currently pursuing a Higher Diploma in Software Engineering at IJSE and a Bachelor of Information Technology at the University of Moratuwa, with practical experience in RESTful APIs, database design, JWT authentication, and role-based access control.',
} as const

export const ABOUT_DATA = {
  heading: 'About Me',
  intro:
    'I am a dedicated Software Engineering student at IJSE with a passion for software development and technology. I enjoy learning new technologies, solving problems, and building practical applications. I am continuously improving my skills in both frontend and backend development while working on personal and academic projects. My goal is to become a skilled software engineer and create useful, reliable software solutions.',

  languages: [
    { name: 'Sinhala', level: 'Fluent' },
    { name: 'English', level: 'Basic proficiency' },
  ],
} as const

export const SKILLS_DATA = {
  heading: 'Technical Skills',
  intro:
    'Technologies, frameworks, databases, and core software engineering concepts applied across my academic and personal projects.',
  categories: [
    {
      category: 'Programming Languages',
      items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
    },
    {
      category: 'Frontend Development',
      items: ['React', 'React Native', 'Expo', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      category: 'Backend Development',
      items: ['Spring Boot', 'Spring Security', 'Node.js', 'Express.js', 'REST APIs'],
    },
    {
      category: 'Databases',
      items: ['MySQL', 'MongoDB', 'Firebase Firestore'],
    },
    {
      category: 'Tools & Technologies',
      items: ['GitHub', 'IntelliJ IDEA', 'VS Code', 'Postman'],
    },
    {
      category: 'Core Concepts',
      items: [
        'Object-Oriented Programming (OOP)',
        'CRUD Operations',
        'JWT Authentication',
        'Role-Based Access Control (RBAC)',
        'Database Architecture',
      ],
    },
  ] satisfies SkillCategory[],
}

export const EDUCATION_DATA = {
  heading: 'Education',
  intro:
    'Academic programmes currently shaping my foundation in software engineering, information technology, and communication.',
  entries: [
    {
      qualification: 'Higher Diploma in Software Engineering',
      institution: 'Institute of Java and Software Engineering (IJSE)',
      period: '2025 – Present (Expected 2027)',
      status: 'In Progress',
      highlights: [
        'Focused on enterprise Java, Spring Boot, OOP, database architecture, and full-stack software development.',
      ],
    },
    {
      qualification: 'Bachelor of Information Technology (BIT)',
      institution: 'University of Moratuwa',
      period: '2025 – Present (Expected 2028)',
      status: 'In Progress',
      highlights: [
        'Undergraduate degree programme covering computing fundamentals, software systems, and information technology.',
      ],
    },
    {
      qualification: 'Diploma in English',
      institution: 'British Way English Academy',
      period: '2020 – Present',
      status: 'Completed',
      highlights: ['Developing technical and professional English communication skills.'],
    },
  ] satisfies EducationEntry[],
}

export const PROJECTS_DATA: {
  heading: string
  intro: string
  entries: ProjectEntry[]
} = {
  heading: 'Projects',
  intro:
    'Practical full-stack web and mobile applications built to solve real-world problems with secure backends, clean databases, and modern user interfaces.',
  entries: [
    {
      id: 'bizshare',
      name: 'BizShare',
      subtitle: 'Mobile Business Marketplace',
      platform: 'mobile',
      context: 'Academic Project',
      featured: true,
      status: 'completed',
      sequence: 'I',
      region: 'Merchant Quarter',
      mapPosition: { x: 24, y: 30 },
      description:
        'A mobile marketplace application connecting customers with local businesses to discover products and services, manage business profiles, and communicate directly.',
      problem:
        'Local small businesses lacked a unified mobile platform to share promotions, verify credibility, and connect directly with nearby customers without complex e-commerce overhead.',
      solution:
        'Built a cross-platform React Native & Expo mobile app backed by Firebase Authentication and Cloud Firestore, featuring verified business profiles, promotional feed posts, favorites, and one-tap call/WhatsApp contact.',
      images: [
        {
          src: bizShareImg,
          alt: 'BizShare mobile app home feed showing verified business promotions',
          caption: 'Latest Business Posts & Feed',
        },
      ],
      technologies: ['React Native', 'Expo', 'TypeScript', 'Firebase'],
      features: [
        'Business profile management, business verification, and product/service listing operations.',
        'Firebase Authentication and Cloud Firestore integration for user authentication and data management.',
        'Business discovery, social posts, favorites, and listing reactions.',
        'Direct customer-to-business communication via phone calls and WhatsApp.',
      ],
    },
    {
      id: 'caregiver',
      name: 'CareGiver',
      subtitle: 'Healthcare Service Marketplace',
      platform: 'web',
      context: 'Full-Stack Web',
      status: 'completed',
      sequence: 'II',
      region: 'Sanctuary Citadel',
      mapPosition: { x: 56, y: 24 },
      description:
        'A full-stack healthcare marketplace application designed to connect patients with nurses, complete with administrative approval workflows and an AI-powered patient assistant.',
      problem:
        'Families seeking trustworthy in-home nursing care struggled with unverified providers, fragmented booking channels, and no centralized portal for credential checks or quick care guidance.',
      solution:
        'Engineered a Spring Boot & MySQL web portal secured with Spring Security JWT and RBAC, adding admin nurse-vetting approval flows, GPS/portal access, and an AI patient assistant powered by Ollama and Gemma 3.',
      images: [
        {
          src: careGiverImg,
          alt: 'CareGiver healthcare portal landing and sign-in interface',
          caption: 'Patient & Nurse Portal',
        },
      ],
      technologies: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'MySQL',
        'HTML',
        'CSS',
        'JavaScript',
        'jQuery',
      ],
      features: [
        'JWT-based authentication and role-based access control (RBAC) using Spring Security.',
        'REST APIs for patient and nurse registration integrated with a MySQL database.',
        'Nurse registration and administrative approval workflows.',
        'AI-powered patient assistant built using Ollama and Gemma 3.',
      ],
    },
    {
      id: 'foundit',
      name: 'Foundit',
      subtitle: 'Lost and Found System',
      platform: 'web',
      context: 'MERN + AI Web App',
      status: 'completed',
      sequence: 'III',
      region: 'Observatory Spire',
      mapPosition: { x: 74, y: 54 },
      description:
        'A web-based Lost and Found platform for reporting, browsing, and searching lost and found items with AI-powered item matching.',
      problem:
        'Lost and found notices across campuses and communities were scattered across chat groups, making it hard to search structured categories or match vague item descriptions.',
      solution:
        'Developed a React, TypeScript, Node.js, Express, and MongoDB platform with email OTP verification, category filtering, real-time chat, and Gemini API matching to pair lost and found reports.',
      images: [
        {
          src: foundItImg,
          alt: 'Foundit web application showing categorized lost and found item cards',
          caption: 'Lost & Found Item Directory',
        },
      ],
      technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
      features: [
        'AI-powered item matching using the Gemini API to identify potential matches from item descriptions.',
        'RESTful APIs built with Node.js and Express.js backed by MongoDB.',
        'User authentication, email OTP verification, and role-based access control.',
        'Frontend and backend service integration using Axios with Git and GitHub version control.',
      ],
      liveUrl: 'https://foundit-lost-and-found.vercel.app/',
    },
    {
      id: 'future-1',
      name: 'Uncharted Point',
      subtitle: 'Future Project',
      platform: 'web',
      status: 'upcoming',
      sequence: 'IV',
      region: 'Northern Frontier',
      mapPosition: { x: 32, y: 66 },
      description: '',
      problem: '',
      solution: '',
      images: [],
      technologies: [],
      features: [],
    },
    {
      id: 'future-2',
      name: 'Uncharted Point',
      subtitle: 'Future Project',
      platform: 'web',
      status: 'upcoming',
      sequence: 'V',
      region: 'Sunken Archive',
      mapPosition: { x: 54, y: 78 },
      description: '',
      problem: '',
      solution: '',
      images: [],
      technologies: [],
      features: [],
    },
    {
      id: 'future-3',
      name: 'Uncharted Point',
      subtitle: 'Future Project',
      platform: 'web',
      status: 'upcoming',
      sequence: 'VI',
      region: 'Eastern Bastion',
      mapPosition: { x: 82, y: 26 },
      description: '',
      problem: '',
      solution: '',
      images: [],
      technologies: [],
      features: [],
    },
  ],
}

export const EXPERIENCE_DATA = {
  heading: 'Experience',
  intro:
    'Practical software engineering experience gained through academic and personal full-stack and mobile development projects.',
  entries: [
    {
      title: 'Mobile Marketplace Development (BizShare)',
      context: 'Academic Project · Mobile Development',
      period: 'Academic Project',
      summary:
        'Designed and built a cross-platform mobile marketplace connecting local businesses and customers using React Native, Expo, TypeScript, and Firebase.',
      highlights: [
        'Implemented business verification, profile management, and product/service listing CRUD workflows.',
        'Configured Firebase Authentication and Cloud Firestore data models for social posts, favorites, and reactions.',
      ],
      technologies: ['React Native', 'Expo', 'TypeScript', 'Firebase'],
    },
    {
      title: 'Full-Stack Java & Spring Boot Engineering (CareGiver)',
      context: 'Project Development · Backend & Security',
      period: 'Project Experience',
      summary:
        'Engineered a healthcare service marketplace with Spring Boot, Spring Security, MySQL, and an Ollama/Gemma 3 patient assistant.',
      highlights: [
        'Built stateless JWT authentication and role-based access control for patients, nurses, and administrators.',
        'Developed RESTful endpoints for registration, verification, and administrative approval flows.',
      ],
      technologies: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'Ollama'],
    },
    {
      title: 'MERN + TypeScript & AI Integration (Foundit)',
      context: 'Project Development · Full-Stack Web',
      period: 'Project Experience',
      summary:
        'Developed a Lost and Found web platform using React, TypeScript, Node.js, Express.js, MongoDB, and the Gemini API.',
      highlights: [
        'Implemented email OTP verification, RBAC, and REST APIs consumed via Axios.',
        'Integrated Gemini API matching to compare lost and found item descriptions.',
      ],
      technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API'],
    },
  ] satisfies ExperienceEntry[],
  reference: {
    name: 'Kavindu Samarasinghe',
    role: 'Director',
    organization: 'Intrix Digital Pvt Ltd',
    email: 'kavindu@intrixdigital.com',
    phone: '0767221831',
  } satisfies ReferenceEntry,
}

export const CONTACT_DATA = {
  heading: 'Get in Touch',
}

export const SECTION_CARD_COUNTS: Record<SectionId, number> = {
  home: 0,
  about: 0,
  skills: SKILLS_DATA.categories.length,
  education: EDUCATION_DATA.entries.length,
  projects: PROJECTS_DATA.entries.length,
  experience: EXPERIENCE_DATA.entries.length,
  contact: 2,
}

export function headingOf(section: SectionDefinition): string {
  switch (section.id) {
    case 'home':
      return PROFILE.name
    case 'about':
      return ABOUT_DATA.heading
    case 'skills':
      return SKILLS_DATA.heading
    case 'education':
      return EDUCATION_DATA.heading
    case 'projects':
      return PROJECTS_DATA.heading
    case 'experience':
      return EXPERIENCE_DATA.heading
    case 'contact':
      return CONTACT_DATA.heading
  }
}
