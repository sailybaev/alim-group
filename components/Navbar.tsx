'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const links = [
	{ label: 'О компании', href: '#about' },
	{ label: 'Услуги', href: '#services' },
	{ label: 'Партнёры', href: '#partners' },
	{ label: 'Контакты', href: '#contact' }
]

export default function Navbar() {
	const [scrolled, setScrolled] = useState(false)
	const [mobileOpen, setMobileOpen] = useState(false)

	useEffect(() => {
		const fn = () => setScrolled(window.scrollY > 24)
		window.addEventListener('scroll', fn, { passive: true })
		return () => window.removeEventListener('scroll', fn)
	}, [])

	useEffect(() => {
		document.body.style.overflow = mobileOpen ? 'hidden' : ''
		return () => {
			document.body.style.overflow = ''
		}
	}, [mobileOpen])

	const scrollTo = (href: string) => {
		setMobileOpen(false)
		document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
	}

	return (
		<>
			<header
				className={cn(
					'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
					scrolled
						? 'bg-white/95 backdrop-blur-md border-b border-border'
						: 'bg-transparent border-b border-transparent'
				)}
			>
				<div className='container mx-auto container-pad max-w-container'>
					<div className='flex items-center justify-between h-16 md:h-18'>
						{/* Logo */}
						<a
							href='#'
							className='flex items-center gap-2'
							onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
						>
							<div
								className={cn(
									'w-7 h-7 flex items-center justify-center transition-colors duration-300',
									scrolled
										? 'bg-primary'
										: mobileOpen
											? 'bg-primary'
											: 'bg-white'
								)}
							>
								<span
									className={cn(
										'font-sans font-black text-xs leading-none transition-colors duration-300',
										scrolled
											? 'text-white'
											: !mobileOpen
												? 'text-primary'
												: 'text-white'
									)}
								>
									A
								</span>
							</div>
							<span
								className={cn(
									'font-sans font-bold text-[15px] tracking-tight transition-colors duration-300',
									scrolled
										? 'text-primary'
										: mobileOpen
											? 'text-primary'
											: 'text-white'
								)}
							>
								ALIM GROUP
							</span>
						</a>

						{/* Desktop nav */}
						<nav className='hidden md:flex items-center gap-1'>
							{links.map(l => (
								<button
									key={l.href}
									onClick={() => scrollTo(l.href)}
									className={cn(
										'px-4 py-2 text-[13px] font-sans transition-colors duration-150',
										scrolled
											? 'text-secondary hover:text-primary'
											: 'text-white/70 hover:text-white'
									)}
								>
									{l.label}
								</button>
							))}
						</nav>

						<div className='flex items-center gap-3'>
							<Button
								variant='primary'
								size='sm'
								className={cn(
									'hidden md:inline-flex transition-colors duration-300',
									!scrolled && 'bg-white text-primary hover:bg-white/90'
								)}
								as='a'
								href='#contact'
								onClick={e => {
									e.preventDefault()
									scrollTo('#contact')
								}}
							>
								Контакты
							</Button>
							<button
								onClick={() => setMobileOpen(!mobileOpen)}
								className={cn(
									'md:hidden w-9 h-9 flex items-center justify-center transition-colors duration-150',
									scrolled ? 'text-primary' : 'text-white'
								)}
								aria-label='Меню'
							>
								{mobileOpen ? (
									<X size={20} color='black' />
								) : (
									<Menu size={20} />
								)}
							</button>
						</div>
					</div>
				</div>
			</header>

			{/* Mobile menu */}
			<AnimatePresence>
				{mobileOpen && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.2 }}
						className='fixed inset-0 z-40 bg-white flex flex-col pt-20 px-6 md:hidden'
					>
						<nav className='flex flex-col'>
							{links.map(l => (
								<button
									key={l.href}
									onClick={() => scrollTo(l.href)}
									className='text-left py-5 text-xl font-sans font-semibold text-primary border-b border-border'
								>
									{l.label}
								</button>
							))}
						</nav>
						<div className='mt-8'>
							<Button
								variant='primary'
								size='lg'
								className='w-full justify-center'
								onClick={() => scrollTo('#contact')}
							>
								Оставить заявку
							</Button>
						</div>
						<div className='mt-auto pb-10'>
							<p className='text-muted text-sm font-sans'>+7 700 951 37 45</p>
							<p className='text-muted text-sm font-sans'>alimgroup@inox.ru</p>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	)
}
