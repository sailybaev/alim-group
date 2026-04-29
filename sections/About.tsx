'use client'

import { useEffect, useRef } from 'react'
import { useInView, animate } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import {
	AnimatedReveal,
	StaggerContainer,
	StaggerItem
} from '@/components/AnimatedReveal'

const metrics = [
	{ end: 15, suffix: '+', label: 'Лет на рынке', sub: 'Работаем с 2009 года' },
	{ end: 200, suffix: '+', label: 'Клиентов', sub: 'По всему Казахстану' },
	{ end: 50, suffix: '+', label: 'Регионов охвата', sub: 'Широкая география' },
	{ end: 1, suffix: 'М+', label: 'Тонн в год', sub: 'Объём поставок' }
]

function CountUp({ end, suffix = '' }: { end: number; suffix?: string }) {
	const ref = useRef<HTMLSpanElement>(null)
	const inView = useInView(ref, { once: true })

	useEffect(() => {
		if (!inView || !ref.current) return
		const ctrl = animate(0, end, {
			duration: 2,
			ease: [0.25, 0.1, 0.25, 1],
			onUpdate(v) {
				if (ref.current) ref.current.textContent = Math.round(v).toString()
			}
		})
		return ctrl.stop
	}, [inView, end])

	return <span ref={ref}>0</span>
}

export default function About() {
	return (
		<SectionWrapper id='about' className='bg-surface'>
			<div className='grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-start'>
				<div>
					<AnimatedReveal delay={0.05}>
						<span className='text-xs font-sans font-semibold text-muted tracking-[0.18em] uppercase mb-4 block'>
							О компании
						</span>
					</AnimatedReveal>
					<AnimatedReveal delay={0.12}>
						<h2 className='font-sans font-extrabold text-section text-primary mb-6'>
							Надёжный партнёр в энергетике
						</h2>
					</AnimatedReveal>
					<AnimatedReveal delay={0.2}>
						<p className='text-secondary text-base md:text-lg leading-relaxed mb-5 font-sans'>
							ТОО «ALIM GROUP» — один из ведущих поставщиков нефтепродуктов в
							Казахстане. С 2009 года мы обеспечиваем предприятия качественным
							топливом и комплексными энергетическими решениями.
						</p>
					</AnimatedReveal>
					<AnimatedReveal delay={0.27}>
						<p className='text-muted text-sm md:text-base leading-relaxed font-sans'>
							Работаем с предприятиями нефтегазовой, горнодобывающей,
							строительной и агропромышленной отраслей. Берём на себя полный
							цикл — от закупки до доставки непосредственно на объект заказчика.
						</p>
					</AnimatedReveal>
				</div>

				<StaggerContainer
					className='grid grid-cols-2 gap-4'
					staggerDelay={0.09}
				>
					{metrics.map(m => (
						<StaggerItem key={m.label}>
							<div className='bg-white border border-border p-6 md:p-8 hover:border-primary/30 transition-colors duration-200'>
								<div className='font-sans font-extrabold text-3xl md:text-4xl text-primary tracking-tight mb-1 tabular-nums'>
									<CountUp end={m.end} />
									{m.suffix}
								</div>
								<p className='font-sans font-semibold text-primary text-sm mb-1'>
									{m.label}
								</p>
								<p className='text-muted text-xs font-sans'>{m.sub}</p>
							</div>
						</StaggerItem>
					))}
				</StaggerContainer>
			</div>
		</SectionWrapper>
	)
}
