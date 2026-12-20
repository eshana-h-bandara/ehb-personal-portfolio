import { Briefcase, FolderKanban, GraduationCap, House, Mail, User, Wrench } from 'lucide-react'
import type { SectionDefinition } from '../types/portfolio'

/** Order here is the order of navigation. */
export const SECTIONS: readonly SectionDefinition[] = [
  { id: 'home', label: 'Home', title: 'Home', icon: House },
  { id: 'about', label: 'About', title: 'About Me', icon: User },
  { id: 'skills', label: 'Skills', title: 'Technical Skills', icon: Wrench },
  { id: 'education', label: 'Education', title: 'Education', icon: GraduationCap },
  { id: 'projects', label: 'Projects', title: 'Projects', icon: FolderKanban },
  { id: 'experience', label: 'Experience', title: 'Experience', icon: Briefcase },
  { id: 'contact', label: 'Contact', title: 'Contact', icon: Mail },
]
