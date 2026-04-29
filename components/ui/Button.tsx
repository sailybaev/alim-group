import { cn } from '@/lib/utils'
import { ArrowRight } from 'lucide-react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'default' | 'lg'
  arrow?: boolean
  as?: 'button' | 'a'
  href?: string
}

export function Button({
  variant = 'primary',
  size = 'default',
  arrow = false,
  className,
  children,
  as: Tag = 'button',
  href,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center gap-2 font-sans font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'

  const variants = {
    primary: 'bg-primary text-white hover:bg-[#2a2a28] active:bg-[#3a3a38]',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-white active:bg-[#2a2a28]',
    ghost:   'text-secondary hover:text-primary',
  }

  const sizes = {
    sm:      'px-4 py-2 text-sm',
    default: 'px-5 py-2.5 text-sm',
    lg:      'px-7 py-3.5 text-base',
  }

  const classes = cn(base, variants[variant], sizes[size], className)

  const inner = (
    <>
      {children}
      {arrow && <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />}
    </>
  )

  if (Tag === 'a') {
    return <a href={href} className={cn(classes, 'group')}>{inner}</a>
  }

  return <button className={cn(classes, 'group')} {...props}>{inner}</button>
}
