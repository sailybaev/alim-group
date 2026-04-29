import { Fuel, PackageSearch, Warehouse, BarChart3 } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { AnimatedReveal, StaggerContainer, StaggerItem } from '@/components/AnimatedReveal'

const services = [
  {
    icon: Fuel,
    num: '01',
    title: 'Поставка топлива',
    description: 'Оптовые поставки дизельного топлива, бензина, авиационного керосина и мазута. Работаем напрямую с НПЗ Казахстана и осуществляем импортные поставки.',
    items: ['Дизельное топливо', 'Бензин АИ-92/95', 'Авиационный керосин', 'Мазут'],
  },
  {
    icon: PackageSearch,
    num: '02',
    title: 'Логистика',
    description: 'Комплексные логистические решения: организация доставки, маршрутизация, контроль транспортировки. Автоцистерны, ЖД цистерны.',
    items: ['Автодоставка', 'ЖД перевозки', 'GPS-мониторинг', 'Кросс-докинг'],
  },
  {
    icon: Warehouse,
    num: '03',
    title: 'Хранение',
    description: 'Современные нефтебазы с полным спектром услуг хранения. Ёмкости соответствуют требованиям пожарной безопасности и экологическим нормам.',
    items: ['Резервуарный парк', 'Ответственное хранение', 'Перевалка', 'Лабораторный контроль'],
  },
  {
    icon: BarChart3,
    num: '04',
    title: 'Оптовая и розничная торговля',
    description: 'Гибкие условия для крупных корпоративных клиентов и малого бизнеса. Топливные карты, лимитные поставки, долгосрочные договоры.',
    items: ['Корпоративные карты', 'Лимитные поставки', 'Долгосрочные договоры', 'Ценовая фиксация'],
  },
]

export default function Services() {
  return (
    <SectionWrapper id="services" className="bg-surface">

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
        <div>
          <AnimatedReveal delay={0.05}>
            <span className="text-xs font-sans font-semibold text-muted tracking-[0.18em] uppercase mb-4 block">
              Наши услуги
            </span>
          </AnimatedReveal>
          <AnimatedReveal delay={0.12}>
            <h2 className="font-sans font-extrabold text-section text-primary">
              Полный спектр<br />энергетических решений
            </h2>
          </AnimatedReveal>
        </div>
        <AnimatedReveal delay={0.2} className="max-w-xs">
          <p className="text-secondary text-sm leading-relaxed font-sans">
            От закупки до доставки — весь цикл под нашим контролем и с гарантией качества
          </p>
        </AnimatedReveal>
      </div>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5" staggerDelay={0.08}>
        {services.map((s) => (
          <StaggerItem key={s.title}>
            <div className="bg-white border border-border p-8 md:p-10 group hover:border-primary/30 transition-colors duration-200 h-full flex flex-col">

              <div className="flex items-start justify-between mb-6">
                <s.icon size={24} className="text-primary" strokeWidth={1.75} />
                <span className="font-sans font-extrabold text-3xl text-border leading-none">{s.num}</span>
              </div>

              <h3 className="font-sans font-bold text-primary text-lg mb-3">{s.title}</h3>
              <p className="text-secondary text-sm leading-relaxed font-sans mb-6 flex-1">{s.description}</p>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-6 border-t border-border">
                {s.items.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full flex-shrink-0" />
                    <span className="text-muted text-xs font-sans">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  )
}
