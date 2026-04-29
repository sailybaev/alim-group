import { Mail, Phone, MapPin } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { AnimatedReveal } from '@/components/AnimatedReveal'

const info = [
	{
		icon: Phone,
		label: 'Телефон',
		value: '+7 700 951 37 45',
		href: 'tel:+77009513745'
	},
	{
		icon: Mail,
		label: 'Электронная почта',
		value: 'alimgroup@inox.ru',
		href: 'mailto:alimgroup@inox.ru'
	},
	{
		icon: MapPin,
		label: 'Местонахождение',
		value: 'Республика Казахстан',
		href: '#'
	}
]

export default function Contact() {
	return (
		<SectionWrapper id='contact' className='bg-surface'>
			<div className='grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-start'>
				{/* Left: heading */}
				<div>
					<AnimatedReveal delay={0.05}>
						<span className='text-xs font-sans font-semibold text-muted tracking-[0.18em] uppercase mb-4 block'>
							Контакты
						</span>
					</AnimatedReveal>
					<AnimatedReveal delay={0.12}>
						<h2 className='font-sans font-extrabold text-section text-primary mb-5'>
							Давайте обсудим ваш проект
						</h2>
					</AnimatedReveal>
					<AnimatedReveal delay={0.2}>
						<p className='text-secondary text-base leading-relaxed font-sans'>
							Свяжитесь с нами любым удобным способом — наш менеджер ответит в
							течение часа в рабочее время.
						</p>
					</AnimatedReveal>
				</div>

				{/* Right: contact cards */}
				<div className='flex flex-col gap-4'>
					{info.map((item, i) => (
						<AnimatedReveal key={item.label} delay={0.1 + i * 0.08}>
							<a
								href={item.href}
								className='flex items-center gap-4 p-5 border border-border bg-white hover:border-primary/40 transition-colors duration-150 group'
							>
								<div className='w-11 h-11 bg-primary flex items-center justify-center flex-shrink-0'>
									<item.icon
										size={17}
										className='text-white'
										strokeWidth={1.75}
									/>
								</div>
								<div>
									<p className='text-muted text-xs font-sans uppercase tracking-wide mb-0.5'>
										{item.label}
									</p>
									<p className='text-primary font-sans font-semibold text-base'>
										{item.value}
									</p>
								</div>
							</a>
						</AnimatedReveal>
					))}

					{/* Map placeholder */}
					{/*<AnimatedReveal delay={0.4}>
						<div className='bg-photo mt-2 h-52 flex items-center justify-center'>
							<span className='text-xs font-sans text-white/40 tracking-widest uppercase'>
								Карта
							</span>
						</div>
					</AnimatedReveal>*/}
				</div>
			</div>
		</SectionWrapper>
	)
}
