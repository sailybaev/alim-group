'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const stats = [
	{ value: '15+', label: 'лет на рынке' },
	{ value: '200+', label: 'клиентов' },
	{ value: '50+', label: 'регионов' },
	{ value: '1М+', label: 'тонн/год' }
]

export default function Hero() {
	const scrollTo = (id: string) =>
		document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

	return (
		<section className='min-h-screen flex flex-col relative' id='hero'>
			<div className='absolute inset-0 z-0'>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src='https://images.unsplash.com/photo-1539186607619-df476afe6ff1?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
					alt='Нефтеперерабатывающий завод'
					className='w-full h-full object-cover'
				/>
				<div className='absolute inset-0 bg-primary/60' />
				<div className='absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-primary/80 to-transparent' />
			</div>

			<div className='relative z-10 flex-1 flex flex-col justify-end container mx-auto container-pad max-w-container pt-32 pb-12 md:pb-16'>
				<motion.span
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.5, delay: 0.1 }}
					className='inline-block text-xs font-sans font-semibold text-white/50 tracking-[0.18em] uppercase mb-8'
				>
					ТОО «ALIM GROUP» — Казахстан
				</motion.span>

				<div className='mb-6'>
					{['ЭНЕРГИЯ.', 'ПОСТАВКА.', 'БУДУЩЕЕ.'].map((word, i) => (
						<div key={word} className='overflow-hidden'>
							<motion.h1
								initial={{ y: '100%' }}
								animate={{ y: 0 }}
								transition={{
									duration: 0.75,
									delay: 0.2 + i * 0.1,
									ease: [0.22, 1, 0.36, 1]
								}}
								className='font-sans font-extrabold text-hero text-white leading-[0.95] tracking-[-0.03em]'
							>
								{word}
							</motion.h1>
						</div>
					))}
				</div>

				<motion.p
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.6 }}
					className='text-white/70 text-base md:text-lg leading-relaxed max-w-xl mb-10 font-sans'
				>
					Надёжный поставщик нефтепродуктов и энергоресурсов. Оперативно,
					качественно, по всему Казахстану.
				</motion.p>

				<motion.div
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.72 }}
					className='flex flex-wrap gap-3'
				>
					<Button
						variant='primary'
						size='lg'
						arrow
						as='a'
						href='#about'
						onClick={e => {
							e.preventDefault()
							scrollTo('#about')
						}}
					>
						Узнать больше
					</Button>
					<Button
						variant='outline'
						size='lg'
						className='border-white/40 text-white hover:bg-white hover:text-primary'
						as='a'
						href='#contact'
						onClick={e => {
							e.preventDefault()
							scrollTo('#contact')
						}}
					>
						Связаться
					</Button>
				</motion.div>
			</div>

			<div className='relative z-10 border-t border-white/10 bg-primary/40 backdrop-blur-sm'>
				<div className='container mx-auto container-pad max-w-container'>
					<div className='grid grid-cols-2 lg:grid-cols-4 text-center'>
						{stats.map((s, i) => (
							<div
								key={s.label}
								className={cn(
									'py-6 md:py-8 flex flex-col gap-0.5 pr-6 md:pr-10',

									'border-b border-white/10',
									i !== 0 && i !== 2 && 'border-l border-white/10',
									// Mobile (2 cols): remove border on every 2nd item
									i != 0 && 'lg:border-l lg:border-white/10'
								)}
							>
								<span className='font-sans font-extrabold text-2xl md:text-3xl text-white tracking-tight'>
									{s.value}
								</span>
								<span className='text-white/50 text-xs font-sans uppercase tracking-widest'>
									{s.label}
								</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}
