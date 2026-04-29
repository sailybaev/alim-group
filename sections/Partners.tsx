import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { AnimatedReveal, StaggerContainer, StaggerItem } from '@/components/AnimatedReveal'

const partners = [
  'КазМунайГаз',
  'Тенгизшевройл',
  'КазТрансОйл',
  'Eurasian Resources',
  'ENRC',
  'Қазатомпром',
  'Kazenergy',
  'Северсталь',
]

const testimonials = [
  {
    text: 'ALIM GROUP — наш ключевой поставщик топлива на протяжении восьми лет. Ни одного срыва поставки. Рекомендуем как абсолютно надёжного партнёра.',
    author: 'Директор по закупкам',
    company: 'Горнодобывающая компания, Алматы',
  },
  {
    text: 'Оперативная реакция менеджеров и гибкие ценовые условия позволяют нам эффективно управлять бюджетом. Отличный сервис и стабильное качество продукта.',
    author: 'Руководитель АХО',
    company: 'Строительный холдинг, Нур-Султан',
  },
]

export default function Partners() {
  return (
    <SectionWrapper id="partners" className="bg-white">

      <div className="mb-12 md:mb-16">
        <AnimatedReveal delay={0.05}>
          <span className="text-xs font-sans font-semibold text-muted tracking-[0.18em] uppercase mb-4 block">
            Наши партнёры
          </span>
        </AnimatedReveal>
        <AnimatedReveal delay={0.12}>
          <h2 className="font-sans font-extrabold text-section text-primary max-w-lg">
            Нам доверяют лидеры отрасли
          </h2>
        </AnimatedReveal>
      </div>

      <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border mb-16 md:mb-24" staggerDelay={0.05}>
        {partners.map((name) => (
          <StaggerItem key={name}>
            <div className="bg-white h-20 flex items-center justify-center px-6 hover:bg-surface transition-colors duration-150 cursor-default">
              <span className="font-sans font-semibold text-sm text-muted hover:text-primary transition-colors text-center leading-tight">
                {name}
              </span>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {testimonials.map((t, i) => (
          <AnimatedReveal key={i} delay={i * 0.1}>
            <div className="border border-border p-8 md:p-10">
              <p className="text-primary text-base md:text-lg leading-relaxed font-sans mb-8">
                «{t.text}»
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-sans font-bold text-xs">{t.author[0]}</span>
                </div>
                <div>
                  <p className="font-sans font-semibold text-primary text-sm">{t.author}</p>
                  <p className="text-muted text-xs font-sans">{t.company}</p>
                </div>
              </div>
            </div>
          </AnimatedReveal>
        ))}
      </div>
    </SectionWrapper>
  )
}
