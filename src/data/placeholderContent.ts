import type { SectionDefinition, SectionId } from '../types/portfolio'
import { PROFILE } from './profile'

export interface Card {
  title: string
  text: string
}

export interface SectionContent {
  heading?: string
  intro: string
  cards: Card[]
}

/** Temporary text. Replace it with your own details. */
export const CONTENT: Record<SectionId, SectionContent> = {
  home: {
    intro: 'Higher Diploma in Software Engineering student, looking for a software engineering internship.',
    cards: [],
  },
  about: {
    intro: 'A short introduction about you goes here: what you enjoy building and what you want to learn next.',
    cards: [
      { title: 'Focus', text: 'The area you care most about.' },
      { title: 'Goal', text: 'What you want from an internship.' },
    ],
  },
  skills: {
    intro: 'Your skills, grouped so a recruiter can scan them quickly.',
    cards: [
      { title: 'Languages', text: 'Add your languages.' },
      { title: 'Frameworks', text: 'Add your frameworks.' },
      { title: 'Tools', text: 'Add your tools.' },
    ],
  },
  education: {
    intro: 'Where you studied and what you covered.',
    cards: [
      { title: 'Higher Diploma in Software Engineering', text: 'Institute name and years.' },
      { title: 'Earlier qualification', text: 'School name and year.' },
    ],
  },
  projects: {
    intro: 'A few projects that show what you can do.',
    cards: [
      { title: 'Project one', text: 'What it does and your part in it.' },
      { title: 'Project two', text: 'What it does and your part in it.' },
      { title: 'Project three', text: 'What it does and your part in it.' },
    ],
  },
  experience: {
    intro: 'Work, volunteering and team activities.',
    cards: [{ title: 'Role title', text: 'Organisation, dates and what you did.' }],
  },
  contact: {
    heading: 'Get in touch',
    intro: 'The best ways to reach you.',
    cards: [
      { title: 'Email', text: 'your.email@example.com' },
      { title: 'Location', text: 'Your city, Sri Lanka' },
    ],
  },
}

/** The large heading shown on a section. */
export function headingOf(section: SectionDefinition): string {
  if (section.id === 'home') return PROFILE.name
  return CONTENT[section.id].heading ?? section.title
}
