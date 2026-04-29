import { Mail, Phone, MapPin } from 'lucide-react'

const col1 = [
  { label: 'О компании',        href: '#about' },
  { label: 'История',           href: '#about' },
  { label: 'Миссия и ценности', href: '#about' },
]

const col2 = [
  { label: 'Поставка топлива',      href: '#services' },
  { label: 'Логистика',             href: '#services' },
  { label: 'Хранение',              href: '#services' },
  { label: 'Оптовая торговля',      href: '#services' },
]

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto container-pad max-w-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-7 h-7 bg-white flex items-center justify-center">
                <span className="text-primary font-sans font-black text-xs">A</span>
              </div>
              <span className="font-sans font-bold text-[15px] tracking-tight">ALIM GROUP</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              ТОО «ALIM GROUP» — надёжный поставщик нефтепродуктов и энергоресурсов в Казахстане.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-sans font-semibold text-xs uppercase tracking-widest text-white/40 mb-5">
              Компания
            </h4>
            <ul className="space-y-3">
              {col1.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-white/60 hover:text-white text-sm font-sans transition-colors duration-150">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-sans font-semibold text-xs uppercase tracking-widest text-white/40 mb-5">
              Услуги
            </h4>
            <ul className="space-y-3">
              {col2.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-white/60 hover:text-white text-sm font-sans transition-colors duration-150">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans font-semibold text-xs uppercase tracking-widest text-white/40 mb-5">
              Контакты
            </h4>
            <ul className="space-y-3">
              {[
                { icon: Phone, val: '+7 700 951 37 45',  href: 'tel:+77009513745' },
                { icon: Mail,  val: 'alimgroup@inox.ru', href: 'mailto:alimgroup@inox.ru' },
                { icon: MapPin,val: 'Казахстан',         href: '#contact' },
              ].map((item) => (
                <li key={item.val}>
                  <a href={item.href} className="flex items-center gap-2.5 text-white/60 hover:text-white text-sm font-sans transition-colors duration-150">
                    <item.icon size={14} className="flex-shrink-0" />
                    {item.val}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-sans">
            © {new Date().getFullYear()} ТОО «ALIM GROUP». Все права защищены.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/30 hover:text-white/60 text-xs font-sans transition-colors">Политика конфиденциальности</a>
            <a href="#" className="text-white/30 hover:text-white/60 text-xs font-sans transition-colors">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
