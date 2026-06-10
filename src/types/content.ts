export interface Skill {
  name: string
  category: SkillCategory
  level: SkillLevel
}

export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'tools'
  | 'testing'
  | 'architecture'

export type SkillLevel = 'expert' | 'advanced' | 'intermediate'

export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  challenges: string[]
  solutions: string[]
  results: string[]
  image?: string
  liveUrl?: string
  sourceUrl?: string
  isHidden?: boolean
}

export interface Experience {
  company: string
  role: string
  duration: string
  location?: string
  responsibilities: string[]
  achievements: string[]
  logo?: string
}

export interface Education {
  institution: string
  degree: string
  year: string
  coursework?: string[]
}

export interface Certification {
  name: string
  issuer: string
  date: string
  credentialUrl?: string
}

export interface CaseStudyItem {
  feature: string
  businessProblem: string
  technicalSolution: string
  architectureDecision: string
  performanceConsideration: string
  businessImpact: string
}

export interface CaseStudyCategory {
  id: string
  title: string
  description?: string
  items: CaseStudyItem[]
}

export interface SocialLink {
  platform: string
  url: string
  label: string
}

export interface SiteConfig {
  name: string
  title: string
  subtitle: string
  location: string
  email: string
  phone?: string
  socials: SocialLink[]
  skills: Skill[]
  projects: Project[]
  experiences: Experience[]
  education: Education[]
  certifications: Certification[]
  caseStudies: CaseStudyCategory[]
}
