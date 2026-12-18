import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, Clock3, Flame, Instagram, MapPin, Menu, Phone, Send, Star, UtensilsCrossed, X } from 'lucide-react'
import { dishes, gallery } from './data'

const PHONE = '+7 912 030-68-88'
const PHONE_HREF = 'tel:+79120306888'
const WHATSAPP = 'https://wa.me/79120306888'
const TELEGRAM = 'https://t.me/+79120306888'
const INSTAGRAM = 'https://www.instagram.com/shaxrixon_cafe/'
const MAP = 'https://yandex.ru/maps/org/shakhrikhan/44557050152/'
const MAP_2GIS = 'https://2gis.ru/ekaterinburg/firm/70000001111712231'

function Slide({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`slide-up ${shown ? 'up' : ''} ${className}`}>{children}</div>
}

function Ornament() {
  return (
    <div className="ornament h-3 w-full" aria-hidden="true" />
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const links = [
    ['Меню', '#menu'],
    ['О кухне', '#kitchen'],
    ['Галерея', '#gallery'],
    ['Контакты', '#contacts'],
  ]

  return (
    <div className="min-h-screen bg-sand text-charcoal">
      <div className="bg-brick px-5 py-2 text-center text-[11px] uppercase tracking-[0.22em] text-sand/90">
        Работаем круглосуточно · ул. Пехотинцев, 5
      </div>

      <header className="sticky top-0 z-40 border-b border-brick/10 bg-sand/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Шахрихан — наверх">
            <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-brick font-display text-xl font-semibold text-brick">Ш</span>
            <span>
              <span className="block font-display text-xl font-semibold leading-none">Шахрихан</span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-brick">узбекская кухня</span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="text-sm font-medium text-charcoal/80 transition-colors hover:text-brick">{label}</a>
            ))}
          </nav>
          <a href={PHONE_HREF} className="hidden items-center gap-2 rounded-full bg-brick px-5 py-2.5 text-sm font-medium text-sand transition-colors hover:bg-charcoal md:inline-flex">
            <Phone size={15} /> Позвонить
          </a>
          <button type="button" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-brick/30 md:hidden">
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-brick/10 bg-sand px-5 pb-5 pt-2 md:hidden">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-brick/10 py-3 text-sm text-charcoal/80">{label}</a>
            ))}
            <a href={PHONE_HREF} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brick px-5 py-3 text-sm text-sand"><Phone size={16} /> {PHONE}</a>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="ornament absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr]">
            <Slide>
              <div className="mb-6 inline-flex items-center gap-2 border border-brick/25 px-3 py-1.5 text-[11px] uppercase tracking-[0.25em] text-brick">
                <Flame size={13} /> Кафе · Екатеринбург
              </div>
              <h1 className="font-display text-[clamp(3.4rem,10vw,7rem)] font-semibold leading-[0.9] tracking-tight">
                Шахрихан
              </h1>
              <p className="mt-4 font-display text-2xl italic text-brick sm:text-3xl">Вкус, который знают без перевода</p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/80">
                Узбекская кухня на улице Пехотинцев: лагман, плов, манты, шашлык и самса. Приходите большой компанией или зайдите по пути — кафе работает круглосуточно.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="group inline-flex items-center justify-center gap-2 rounded-full bg-brick px-7 py-4 text-sm font-semibold text-sand transition-colors hover:bg-charcoal">
                  Написать и уточнить столик <Send size={16} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 rounded-full border border-brick/40 px-7 py-4 text-sm font-medium transition-colors hover:bg-brick hover:text-sand">
                  <Phone size={16} /> {PHONE}
                </a>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-5 text-xs text-charcoal/80">
                <span className="inline-flex items-center gap-2"><Star size={14} className="fill-saffron text-saffron" /> 4,0 на Яндекс Картах · 35 отзывов</span>
                <span className="inline-flex items-center gap-2"><Clock3 size={14} className="text-brick" /> Круглосуточно</span>
              </div>
            </Slide>
            <Slide>
              <div className="relative mx-auto max-w-lg">
                <div className="aspect-[4/5] overflow-hidden rounded-[3rem_3rem_3rem_0] border-8 border-paper shadow-2xl">
                  <img src="./images/photo-2.jpg" alt="Блюдо узбекской кухни в кафе Шахрихан" className="h-full w-full object-cover" />
                </div>
                <div className="absolute -bottom-5 -left-4 rotate-[-6deg] rounded-2xl bg-saffron px-5 py-3 font-display text-lg font-semibold text-charcoal shadow-lg sm:-left-10">
                  Узбекская кухня
                </div>
                <div className="absolute -right-2 top-8 hidden rounded-2xl bg-paper px-4 py-3 shadow-lg sm:block">
                  <div className="font-display text-2xl text-brick">24/7</div>
                  <div className="text-[10px] uppercase tracking-widest text-charcoal/80">режим работы</div>
                </div>
              </div>
            </Slide>
          </div>
          <Ornament />
        </section>

        <section id="menu" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <Slide>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-[0.3em] text-brick">01 / Меню</div>
                <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Что приносят на стол</h2>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-charcoal/80">
                Позиции перечислены по открытым карточкам 2ГИС и Яндекс Карт. Актуальное меню и цены уточняйте в заведении.
              </p>
            </div>
          </Slide>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {dishes.map((dish, i) => (
              <Slide key={dish.name}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-brick/15 bg-paper p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex items-start justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-sand text-brick"><UtensilsCrossed size={18} /></span>
                    <span className="rounded-full bg-brick/10 px-3 py-1 text-[10px] uppercase tracking-wider text-brick">{dish.tag}</span>
                  </div>
                  <h3 className="mt-7 font-display text-2xl font-semibold">{dish.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">{dish.note}</p>
                  <span className="absolute bottom-4 right-5 font-display text-5xl text-brick/5">0{i + 1}</span>
                </article>
              </Slide>
            ))}
          </div>
          <Slide>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brick px-6 py-5 text-sand">
              <p className="text-sm">Средний чек около <span className="font-display text-xl">500 ₽</span> — по данным карточки 2ГИС.</p>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-sand/40 px-5 py-2.5 text-sm transition-colors hover:bg-sand hover:text-brick">Уточнить меню <ArrowUpRight size={16} /></a>
            </div>
          </Slide>
        </section>

        <section id="kitchen" className="bg-charcoal text-sand">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-center">
            <Slide>
              <div className="text-[11px] uppercase tracking-[0.3em] text-saffron">02 / О кухне</div>
              <h2 className="mt-3 max-w-lg font-display text-4xl font-semibold leading-tight sm:text-5xl">Традиционные рецепты, большие порции</h2>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-sand/70">
                В описании карточки кафе сказано: блюда узбекской кухни готовятся по традиционным рецептам. Гости в отзывах отмечают свежие продукты, быструю подачу и то, что меню не перегружено лишним — в нём есть то, что заведение умеет готовить хорошо.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[['4,0', 'рейтинг'], ['35', 'отзывов'], ['42', 'фото'], ['24/7', 'режим']].map(([value, label]) => (
                  <div key={label} className="border-t border-sand/20 pt-4">
                    <div className="font-display text-3xl text-saffron">{value}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-wider text-sand/50">{label}</div>
                  </div>
                ))}
              </div>
            </Slide>
            <Slide>
              <div className="relative">
                <img src="./images/photo-4.jpg" alt="Сервировка и атмосфера кафе" className="aspect-[5/4] w-full rounded-[2.5rem_0_2.5rem_0] object-cover" loading="lazy" />
                <div className="absolute -bottom-5 right-5 max-w-xs rounded-2xl bg-saffron px-5 py-4 font-display text-lg font-medium text-charcoal shadow-xl">
                  «Меню не перегружено — каждая позиция отработана»
                </div>
              </div>
            </Slide>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <Slide>
            <blockquote className="mx-auto max-w-3xl text-center">
              <span className="font-display text-5xl leading-none text-saffron">“</span>
              <p className="font-display text-2xl italic leading-snug sm:text-3xl">
                «Хороший ресторан с настоящей узбекской кухней… По качеству твёрдая пятёрка. Всё свежее… Скорость подачи радует даже в среднюю загруженность».
              </p>
              <footer className="mt-6 text-[11px] uppercase tracking-[0.25em] text-charcoal/80">Отзыв на Яндекс Картах</footer>
            </blockquote>
          </Slide>
        </section>

        <section id="gallery" className="overflow-hidden border-y border-brick/15 bg-paper py-14">
          <div className="mx-auto mb-8 max-w-6xl px-5 sm:px-8">
            <div className="text-[11px] uppercase tracking-[0.3em] text-brick">03 / Атмосфера</div>
            <h2 className="mt-3 font-display text-4xl font-semibold">За кадром</h2>
            <p className="mt-2 text-xs text-charcoal/80">Тематические изображения · заменить на фотографии кафе</p>
          </div>
          <div className="marquee flex gap-4 px-4">
            {[...gallery, ...gallery, ...gallery].map((item, i) => (
              <figure key={`${item.src}-${i}`} className="relative h-52 w-72 shrink-0 overflow-hidden rounded-xl">
                <img src={item.src} alt={item.alt} className="h-full w-full object-cover" loading="lazy" />
                <figcaption className="absolute bottom-0 left-0 bg-brick/85 px-3 py-1 font-display text-sm text-sand">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="contacts" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <Slide>
              <div className="text-[11px] uppercase tracking-[0.3em] text-brick">04 / Как найти</div>
              <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Загляните к нам</h2>
              <div className="mt-8 space-y-5">
                <div className="flex gap-4"><MapPin className="mt-1 shrink-0 text-brick" size={20} /><div><div className="text-[11px] uppercase tracking-widest text-charcoal/80">Адрес</div><p className="mt-1 text-lg font-medium">Екатеринбург, ул. Пехотинцев, 5</p></div></div>
                <div className="flex gap-4"><Clock3 className="mt-1 shrink-0 text-brick" size={20} /><div><div className="text-[11px] uppercase tracking-widest text-charcoal/80">Режим работы</div><p className="mt-1 text-lg font-medium">Круглосуточно</p></div></div>
                <div className="flex gap-4"><Phone className="mt-1 shrink-0 text-brick" size={20} /><div><div className="text-[11px] uppercase tracking-widest text-charcoal/80">Телефон</div><a href={PHONE_HREF} className="mt-1 block text-lg font-medium hover:text-brick">{PHONE}</a></div></div>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-brick px-6 py-3.5 text-sm text-sand transition-colors hover:bg-charcoal">WhatsApp <Send size={15} /></a>
                <a href={TELEGRAM} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-brick/40 px-6 py-3.5 text-sm transition-colors hover:bg-brick hover:text-sand">Telegram <Send size={15} /></a>
                <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-brick/40 px-6 py-3.5 text-sm transition-colors hover:bg-brick hover:text-sand">Instagram <Instagram size={15} /></a>
              </div>
              <div className="mt-6 flex flex-wrap gap-5 text-xs">
                <a href={MAP} target="_blank" rel="noreferrer" className="border-b border-brick/40 pb-1 text-brick">Яндекс Карты <ArrowUpRight size={13} className="inline" /></a>
                <a href={MAP_2GIS} target="_blank" rel="noreferrer" className="border-b border-brick/40 pb-1 text-brick">2ГИС <ArrowUpRight size={13} className="inline" /></a>
              </div>
            </Slide>
            <Slide>
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-[2rem_2rem_2rem_0] border-8 border-paper">
                <img src="./images/photo-3.jpg" alt="Атмосфера кафе" className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute bottom-5 left-5 rounded-xl bg-paper/95 px-4 py-3 text-sm shadow-lg">
                  <span className="font-display text-lg text-brick">Шахрихан</span>
                  <span className="ml-2 text-charcoal/80">· Пехотинцев, 5</span>
                </div>
              </div>
            </Slide>
          </div>
        </section>
      </main>

      <footer className="bg-charcoal text-sand/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="font-display text-2xl text-sand">Шахрихан <span className="text-saffron">·</span> <span className="text-base italic">узбекская кухня</span></div>
          <p className="max-w-xl text-[11px] leading-relaxed">Демонстрационный макет. Данные о меню, адресе, контактах и отзывах взяты из открытых карточек и требуют подтверждения кафе. Фото тематические, не являются фотографиями заведения.</p>
          <a href="#top" className="text-[11px] uppercase tracking-widest hover:text-saffron">Наверх ↑</a>
        </div>
      </footer>
    </div>
  )
}
