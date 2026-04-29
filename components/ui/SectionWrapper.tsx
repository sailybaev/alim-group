import { cn } from '@/lib/utils'

interface SectionWrapperProps {
  children: React.ReactNode
  id?: string
  className?: string
  containerClassName?: string
}

export function SectionWrapper({ children, id, className, containerClassName }: SectionWrapperProps) {
  return (
    <section id={id} className={cn('section-py', className)}>
      <div className={cn('container mx-auto container-pad max-w-container', containerClassName)}>
        {children}
      </div>
    </section>
  )
}
