import { AnimatedReveal } from '@/components/AnimatedReveal'
import { cn } from '@/lib/utils'

const blocks = [
	{
		tag: 'Наша компания',
		title: 'Кто мы такие',
		body: 'ТОО «ALIM GROUP» основана в 2009 году в Казахстане. За более чем 15 лет работы мы выросли из локального поставщика в одного из ключевых игроков рынка нефтепродуктов. Наш опыт позволяет решать самые сложные логистические задачи и обеспечивать бесперебойные поставки в любую точку страны.',
		photoLabel: 'Офис компании',
		bg: 'bg-white',
		reverse: false
	},
	{
		tag: 'История',
		title: 'Путь роста и развития',
		body: 'Начав с небольших региональных поставок, мы планомерно расширяли географию и ассортимент. Сегодня наша сеть охватывает более 50 регионов. Каждый этап развития укреплял репутацию надёжного партнёра: мы своевременно выполняем обязательства и гибко реагируем на потребности рынка.',
		photoLabel: 'Производство',
		bg: 'bg-surface',
		reverse: true
	},
	{
		tag: 'Миссия и ценности',
		title: 'Двигатель казахстанской экономики',
		body: 'Наша миссия — обеспечить казахстанский бизнес доступными, качественными и своевременными поставками энергоресурсов. Наши ценности: честность, оперативность и долгосрочное партнёрство. Мы верим, что надёжная энергетическая инфраструктура — фундамент роста любого предприятия.',
		photoLabel: 'Команда',
		bg: 'bg-white',
		reverse: false
	},
	{
		tag: 'Ответственность',
		title: 'Ответственный бизнес',
		body: 'ALIM GROUP неуклонно соблюдает экологические стандарты, инвестирует в безопасные технологии хранения и транспортировки. Мы поддерживаем социальные инициативы в регионах присутствия и строим долгосрочные отношения с местными сообществами.',
		photoLabel: 'Инфраструктура',
		bg: 'bg-surface',
		reverse: true
	}
]

export default function CompanyInfo() {
	return (
		<section id='company'>
			{blocks.map(b => (
				<div key={b.tag} className={cn('section-py', b.bg)}>
					<div className='container mx-auto container-pad max-w-container'>
						<div
							className={cn(
								'grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch',
								b.reverse && 'lg:[direction:rtl]'
							)}
						>
							<AnimatedReveal
								className={cn('w-full', b.reverse && '[direction:ltr]')}
								delay={0.05}
							>
								<div className='bg-photo w-full h-[280px] md:h-[380px] lg:h-full min-h-[300px] flex items-end p-6'>
									<span className='text-xs font-sans text-white/40 tracking-widest uppercase'>
										{b.photoLabel}
									</span>
								</div>
							</AnimatedReveal>

							<div
								className={cn(
									'flex flex-col justify-center py-10 lg:py-0',
									b.reverse
										? 'lg:pr-16 xl:pr-24 [direction:ltr]'
										: 'lg:pl-16 xl:pl-24'
								)}
							>
								<AnimatedReveal delay={0.1}>
									<span className='text-xs font-sans font-semibold text-muted tracking-[0.18em] uppercase mb-4 block'>
										{b.tag}
									</span>
								</AnimatedReveal>
								<AnimatedReveal delay={0.17}>
									<h3 className='font-sans font-extrabold text-section text-primary mb-5 leading-tight'>
										{b.title}
									</h3>
								</AnimatedReveal>
								<AnimatedReveal delay={0.24}>
									<p className='text-secondary text-base leading-relaxed font-sans'>
										{b.body}
									</p>
								</AnimatedReveal>
							</div>
						</div>
					</div>
				</div>
			))}
		</section>
	)
}
