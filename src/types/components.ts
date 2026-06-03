export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  href?: string
}

export interface CardProps {
  variant?: 'default' | 'elevated' | 'bordered'
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export interface ContainerProps {
  as?: 'section' | 'div' | 'article'
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
}

export interface HeadingProps {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
  weight?: 'normal' | 'medium' | 'bold'
}

export interface SectionProps {
  id?: string
  variant?: 'default' | 'dark' | 'light'
  spacing?: 'sm' | 'md' | 'lg'
}

export interface ImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  loading?: 'lazy' | 'eager'
  objectFit?: 'cover' | 'contain' | 'fill'
}

export interface InputProps {
  id: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'url'
  placeholder?: string
  required?: boolean
  error?: string
  modelValue: string
}

export interface TextareaProps {
  id: string
  label: string
  placeholder?: string
  required?: boolean
  error?: string
  rows?: number
  modelValue: string
}

export interface TagProps {
  variant?: 'default' | 'outline'
  size?: 'sm' | 'md'
}
