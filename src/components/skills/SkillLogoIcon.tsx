import {
  Boxes,
  Database,
  KeyRound,
  Layers,
  Network,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react'

export interface SkillLogoIconProps {
  skill: string
  className?: string
}

/**
 * Renders the real brand/technology logo SVG for each skill & tool,
 * styled with currentColor so it adapts seamlessly to the active theme.
 */
export function SkillLogoIcon({ skill, className = 'size-4.5' }: SkillLogoIconProps) {
  switch (skill) {
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M8.85 17.5s-.92.53.65.71c1.9.22 2.87.19 4.96-.21 0 0 .55.34 1.32.64-4.7 2.01-10.63-.12-6.93-1.14Zm-.57-2.62s-1.03.76.54.92c2.03.21 3.63.23 6.4-.31 0 0 .38.39.99.6-5.68 1.66-12.01.13-7.93-1.21Zm4.97-4.43c1.16 1.33-.3 2.53-.3 2.53s2.95-1.52 1.6-3.43c-1.27-1.78-2.24-2.67 3.02-5.73 0 0-8.26 2.06-4.32 6.63Zm5.71 9.09s.68.56-.75.99c-2.71.82-11.27 1.07-13.65.03-.85-.37.75-.89 1.25-.99.53-.11.83-.09.83-.09-.95-.67-6.17 1.32-2.65 1.89 9.61 1.56 17.52-.7 14.97-1.83ZM9.29 12.14s-4.37 1.04-1.55 1.41c1.19.16 3.57.12 5.79-.06 1.81-.15 3.63-.48 3.63-.48s-.64.27-1.1.59c-4.44 1.17-13.02.63-10.55-.57 2.09-1.01 3.78-.89 3.78-.89Zm7.85 4.35c4.51-2.34 2.43-4.6.97-4.29-.36.07-.52.14-.52.14s.13-.21.39-.3c2.88-1.01 5.1 2.99-.93 4.58 0-.01.07-.07.09-.13ZM14.43 2s2.5 2.5-2.37 6.35c-3.9 3.08-.89 4.84 0 6.84-2.28-2.06-3.95-3.87-2.83-5.56 1.65-2.48 6.22-3.68 5.2-7.63ZM9.73 21.84c4.33.28 10.97-.15 11.13-2.21 0 0-.3.78-3.58 1.4-3.69.69-8.25.61-10.95.17 0 0 .55.46 3.4.64Z" />
        </svg>
      )

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M3 3h18v18H3V3Zm10.7 14.3c0 1.35-.79 1.96-1.94 1.96-.98 0-1.55-.5-1.84-1.1l-1.55.94c.44.93 1.47 1.92 3.47 1.92 2.09 0 3.51-1.1 3.51-3.44v-6.12h-1.65v5.84Zm5.95 1.96c1.92 0 3.21-.96 3.21-2.62 0-1.54-.89-2.21-2.47-2.89l-.46-.2c-.8-.34-1.15-.57-1.15-1.12 0-.45.35-.8.9-.8.54 0 .88.23 1.2.8l1.45-.93c-.61-1.08-1.47-1.48-2.65-1.48-1.66 0-2.72 1.06-2.72 2.45 0 1.48.87 2.19 2.19 2.75l.46.2c.85.37 1.35.6 1.35 1.24 0 .53-.49.91-1.26.91-.86 0-1.42-.41-1.81-1.08l-1.51.87c.54 1.07 1.59 1.9 3.27 1.9Z" />
        </svg>
      )

    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M3 3h18v18H3V3Zm10.71 9.54v1.58h-2.55v6.88H9.42v-6.88H6.87v-1.58h6.84Zm4.07 8.62c1.82 0 3.04-.92 3.04-2.45 0-1.45-.84-2.1-2.36-2.75l-.44-.19c-.76-.33-1.09-.54-1.09-1.07 0-.43.33-.76.85-.76.51 0 .84.22 1.14.76l1.38-.88c-.58-1.03-1.4-1.41-2.52-1.41-1.58 0-2.58 1-2.58 2.33 0 1.41.83 2.08 2.08 2.61l.44.19c.81.35 1.28.57 1.28 1.18 0 .51-.47.87-1.2.87-.82 0-1.35-.39-1.72-1.03l-1.44.83c.51 1.02 1.51 1.72 3.14 1.72Z" />
        </svg>
      )

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M11.91 2c-2.97 0-2.79 1.29-2.79 1.29v1.34h2.84v.4H7.99S6 4.8 6 7.83c0 3.02 1.74 2.91 1.74 2.91h1.04V9.34s-.06-1.74 1.71-1.74h2.94s1.66.03 1.66-1.6V3.56S15.34 2 11.91 2Zm-1.64 1.21a.56.56 0 1 1 0 1.12.56.56 0 0 1 0-1.12ZM12.09 22c2.97 0 2.79-1.29 2.79-1.29v-1.34h-2.84v-.4h3.97s1.99.23 1.99-2.8c0-3.02-1.74-2.91-1.74-2.91h-1.04v1.4s.06 1.74-1.71 1.74h-2.94s-1.66-.03-1.66 1.6v2.44S8.66 22 12.09 22Zm1.64-1.21a.56.56 0 1 1 0-1.12.56.56 0 0 1 0 1.12Z" />
        </svg>
      )

    case 'SQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden className={className}>
          <ellipse cx="12" cy="5.5" rx="7" ry="2.8" />
          <path d="M5 5.5v13c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-13" />
          <path d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" />
        </svg>
      )

    case 'React':
    case 'React Native':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden className={className}>
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      )

    case 'Expo':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M12 4.2c.55 0 .93.33 1.38 1.07l7.32 12.4c.42.7.26 1.48-.38 1.85a1.35 1.35 0 0 1-1.85-.48L12 8.2 5.53 19.04a1.35 1.35 0 0 1-1.85.48c-.64-.37-.8-1.15-.38-1.85l7.32-12.4C11.07 4.53 11.45 4.2 12 4.2Z" />
        </svg>
      )

    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3Zm3.2 4.2.2 2.2h7.1l-.2 2.3H7.6l.2 2.1h6.3l-.3 2.8-1.8.5-1.8-.5-.1-1.3H7.9l.2 3 3.9 1.1 3.9-1.1.5-5.7H9.9l-.2-1.8h6.9l.2-2.2H7.2Z" />
        </svg>
      )

    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3Zm3.3 4.2.2 2.1h7l-.2 2.2H9.6l.2 2h4.3l-.25 2.7-1.85.55-1.85-.55-.1-1.2H7.9l.2 2.9 3.9 1.1 3.9-1.1.75-8.6H7.3Z" />
        </svg>
      )

    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
        </svg>
      )

    case 'Spring Boot':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M20.2 4.6a14.4 14.4 0 0 1-2.5 2.6A9.5 9.5 0 0 0 4.7 15.8a8.8 8.8 0 0 0 1.4 1.6c1.9-3.6 5.6-6.2 9.9-6.6-3.7 1.1-6.9 3.7-8.6 7.3a9.5 9.5 0 0 0 13.8-8.5c0-1.8-.3-3.5-1-5Z" />
        </svg>
      )

    case 'Spring Security':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M12 2.5 4.5 5.8v5.5c0 4.7 3.2 9 7.5 10.2 4.3-1.2 7.5-5.5 7.5-10.2V5.8L12 2.5Zm0 5.1a2.6 2.6 0 0 1 2.6 2.6v1.1h.7v4.5H8.7v-4.5h.7v-1.1A2.6 2.6 0 0 1 12 7.6Zm-1.2 2.6v1.1h2.4v-1.1a1.2 1.2 0 1 0-2.4 0Z" />
        </svg>
      )

    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M12 2.2 3.5 7.1v9.8L12 21.8l8.5-4.9V7.1L12 2.2Zm3.9 13.6c-.8.45-1.75.66-2.78.66-1.95 0-3.16-.95-3.16-2.48 0-.4.28-.67.67-.67h.55c.35 0 .56.2.63.52.14.66.6.96 1.37.96.76 0 1.24-.32 1.24-.82 0-.47-.32-.74-1.36-.95l-.9-.19c-1.55-.33-2.25-1.08-2.25-2.25 0-1.45 1.15-2.4 2.95-2.4 1.68 0 2.8.83 2.94 2.13.03.33-.22.6-.55.6h-.58c-.32 0-.55-.2-.63-.5-.13-.52-.54-.78-1.22-.78-.68 0-1.13.31-1.13.78 0 .45.32.7 1.3.9l.9.19c1.6.34 2.33 1.07 2.33 2.29 0 .92-.4 1.65-1.22 2.01Z" />
        </svg>
      )

    case 'Express.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
          <path d="M3.5 14.5c0-3.2 2.1-5.5 4.8-5.5 2.5 0 4.2 1.9 4.2 4.6H3.5m0 .9c.4 2.2 2.2 3.5 4.6 3.5 1.5 0 2.8-.5 3.7-1.4" />
          <path d="m14.5 9.2 6 8.6m0-8.6-6 8.6" />
        </svg>
      )

    case 'REST APIs':
      return <Network aria-hidden className={className} />

    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
          <path d="M4 17c1.8-4.5 5-7.5 9.2-8.2 1.8-.3 3.4-.1 4.8.7-.9 1.3-1.4 2.7-1.4 4.3 0 1.4.4 2.7 1.2 3.7-1.8.2-3.4-.3-4.8-1.4-2.1 1-4.8 1.3-9 .9Z" />
          <circle cx="14.5" cy="11.2" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      )

    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M12.3 2.3c-.2-.25-.4-.25-.6 0C9.4 5.1 7.2 8.2 7.2 12.1c0 3.7 2.1 6.5 4.3 7.7l.2 2.2h.6l.2-2.2c2.2-1.2 4.3-4 4.3-7.7 0-3.9-2.2-7-4.5-9.8Zm-.3 15.2V6.6c1.5 2.1 2.4 4.4 2.4 6.8 0 2-.8 3.4-2.4 4.1Z" />
        </svg>
      )

    case 'Firebase Firestore':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M5.5 18.2 7.4 4.6c.1-.7 1-.9 1.4-.3l2.6 4.8 2.4-2.4c.5-.5 1.3-.2 1.5.4l3.2 11.1-6.5 3.7-6.5-3.7Z" />
        </svg>
      )

    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
        </svg>
      )

    case 'IntelliJ IDEA':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M3 3h18v18H3V3Zm3.2 3.2v1.6h1.4v5.4H6.2v1.6h4.4v-1.6H9.2V7.8h1.4V6.2H6.2Zm6.2 0v1.6h1.5v4.3c0 .7-.3 1.1-.9 1.1-.4 0-.8-.2-1.1-.5l-1 1.2c.5.5 1.2.9 2.2.9 1.5 0 2.5-.9 2.5-2.6V7.8h1.2V6.2h-4.4Zm-6.2 11.4v1.4h7v-1.4h-7Z" />
        </svg>
      )

    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="m17.7 2.5-9.1 8.3-4.3-3.3-1.8.9v7.2l1.8.9 4.3-3.3 9.1 8.3 3.8-1.8V4.3l-3.8-1.8Zm0 4.5v10l-5.7-5 5.7-5Z" />
        </svg>
      )

    case 'Postman':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M9.5 14.5 16 8m0 0h-4.2m4.2 0v4.2" />
        </svg>
      )

    case 'Object-Oriented Programming (OOP)':
      return <Boxes aria-hidden className={className} />
    case 'CRUD Operations':
      return <RefreshCw aria-hidden className={className} />
    case 'JWT Authentication':
      return <KeyRound aria-hidden className={className} />
    case 'Role-Based Access Control (RBAC)':
      return <ShieldCheck aria-hidden className={className} />
    case 'Database Architecture':
      return <Database aria-hidden className={className} />
    default:
      return <Layers aria-hidden className={className} />
  }
}
