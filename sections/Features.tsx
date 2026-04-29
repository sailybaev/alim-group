import { ShieldCheck, Truck, Globe2, Users, Handshake, Headphones } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { AnimatedReveal, StaggerContainer, StaggerItem } from '@/components/AnimatedReveal'

const features = [
  {
    icon: ShieldCheck,
    title: 'Гарантия качества',
    description: 'Все нефтепродукты проходят обязательный контроль качества и соответствуют государственным стандартам Республики Казахстан.',
  },
  {
    icon: Truck,
    title: 'Надёжная доставка',
    description: 'Собственный автопарк специализированной техники обеспечивает точные и безопасные поставки в любую точку страны.',
  },
  {
    icon: Globe2,
    title: 'Широкая география',
    description: 'Охватываем более 50 регионов. Налаженная логистическая сеть гарантирует оперативность независимо от удалённости объекта.',
  },
  {
    icon: Users,
    title: 'Опытная команда',
    description: 'Более 150 специалистов с многолетним опытом в нефтяной отрасли. Знаем специфику каждой отрасли изнутри.',
  },
  {
    icon: Handshake,
    title: 'Гибкие условия',
    description: 'Индивидуальный подход: отсрочка платежа, объёмные скидки, долгосрочные контракты с фиксированными ценами.',
  },
  {
    icon: Headphones,
    title: 'Поддержка 24/7',
    description: 'Менеджер доступен в любое время суток. Оперативно решаем нестандартные ситуации и корректируем условия поставки.',
  },
]

export default function Features() {
  return (
    <SectionWrapper id="features" className="bg-white">
      <div className="mb-12 md:mb-16">
        <AnimatedReveal delay={0.05}>
          <span className="text-xs font-sans font-semibold text-muted tracking-[0.18em] uppercase mb-4 block">
            Наши преимущества
          </span>
        </AnimatedReveal>
        <AnimatedReveal delay={0.12}>
          <h2 className="font-sans font-extrabold text-section text-primary max-w-lg">
            Почему выбирают ALIM GROUP
          </h2>
        </AnimatedReveal>
      </div>

      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border" staggerDelay={0.06}>
        {features.map((f) => (
          <StaggerItem key={f.title} className="flex">
            <div className="bg-white p-8 md:p-10 group hover:bg-surface transition-colors duration-200 flex flex-col w-full">
              <f.icon
                size={24}
                className="text-primary mb-5 flex-shrink-0"
                strokeWidth={1.75}
              />
              <h3 className="font-sans font-bold text-primary text-base mb-3">{f.title}</h3>
              <p className="text-secondary text-sm leading-relaxed font-sans">{f.description}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  )
}
