import { useEffect, useRef, useState } from 'react'
import type { FormEvent, MouseEvent, ReactNode } from 'react'

const navigation = [
  { path: '/', name: 'Главная' },
  { path: '/catalog', name: 'Каталог' },
  { path: '/green-lab', name: 'GREEN LAB' },
  { path: '/partners', name: 'Партнёрам' },
  { path: '/about', name: 'О компании' },
  { path: '/contacts', name: 'Контакты' },
]

const categories = [
  { id: 'microgreens', name: 'Микрозелень', en: 'MICROGREENS', text: 'Молодые побеги для выразительной подачи.' },
  { id: 'herbs', name: 'Пряная зелень', en: 'FRESH HERBS', text: 'Ароматные травы для кухни и полки.' },
  { id: 'salads', name: 'Салаты', en: 'SALAD GREENS', text: 'Листовая зелень и салатные смеси.' },
  { id: 'green-lab', name: 'Напитки GREEN LAB', en: 'GREEN LAB DRINKS', text: 'Фрукты, овощи, зелень и микрозелень в трёх форматах.' },
]

type Drink = { slug: string; format: string; ingredients: string[]; price: number; short: string }
type Product = readonly [category: number, name: string, text: string, amount: number, drink?: Drink]
const products: readonly Product[] = [
  [0, 'Горох', 'Молодые побеги гороха с нежными усиками.', 30],
  [0, 'Подсолнечник', 'Зелёные побеги подсолнечника для боулов и салатов.', 30],
  [0, 'Редис', 'Молодые побеги с характерной остротой редиса.', 30],
  [0, 'Брокколи', 'Нежные молодые листья для подачи закусок и основных блюд.', 30],
  [1, 'Укроп', 'Ароматная зелень для рыбы, овощей и соусов.', 30],
  [1, 'Петрушка', 'Свежая зелень для приготовления и подачи блюд.', 30],
  [1, 'Кинза', 'Пряные листья для салатов, соусов и горячих блюд.', 30],
  [1, 'Базилик', 'Выразительный аромат для пасты, салатов и соусов.', 30],
  [1, 'Мята', 'Освежающая зелень для напитков, десертов и салатов.', 30],
  [2, 'Руккола', 'Листья с пикантным вкусом для салатов и сэндвичей.', 75],
  [2, 'Шпинат', 'Листовая зелень для свежих салатов и горячих блюд.', 75],
  [2, 'Салатный микс', 'Смесь листовой зелени для салатов и гарниров.', 100],
  [3, 'GREEN SHOT', 'Концентрированный зелёный напиток с ярким фруктово-цитрусовым вкусом. Компактный формат для тех, кто хочет добавить больше зелени в повседневный рацион.', 60,
    { slug: 'green-shot', format: 'MICRO SHOT', ingredients: ['витграсс', 'яблоко', 'лимон'], price: 169, short: 'Компактный шот с ярким фруктово-цитрусовым вкусом.' }],
  [3, 'GREEN JUICE', 'Освежающий зелёный напиток с сочетанием фруктов, овощей и свежей зелени. Лёгкий формат на каждый день.', 250,
    { slug: 'green-juice', format: 'DAILY JUICE', ingredients: ['яблоко', 'огурец', 'шпинат', 'микрозелень'], price: 229, short: 'Лёгкий и освежающий напиток на каждый день.' }],
  [3, 'GREEN SMOOTHIE', 'Более насыщенный фруктово-зелёный микс с мягким вкусом груши, яблока и свежей зелени.', 300,
    { slug: 'green-smoothie', format: 'GREEN BLEND', ingredients: ['яблоко', 'груша', 'шпинат', 'микрозелень', 'лимон'], price: 269, short: 'Более насыщенный фруктово-зелёный микс с мягким вкусом.' }],
]

const drinkItems = products.flatMap(([, , , , drink], index) => drink ? [{ index, drink }] : [])
const drinkPath = (drink: Drink) => `/green-lab/${drink.slug}`
const drinkCatalog = '/catalog?category=green-lab'
const conceptNotice = 'Составы, объёмы и розничные цены предварительные. Визуалы показывают концепцию упаковки.'
const productAmount = ([, , , amount, drink]: Product) => `${amount} ${drink ? 'мл' : 'г'}`

type ProductSelection = { selectedProducts: number[]; toggleProduct: (index: number) => void }

const benefits = [
  ['Единый поставщик', 'Микрозелень, пряные травы и салаты в одном заказе. Новое направление — напитки GREEN LAB.'],
  ['Регулярные поставки', 'Согласуем график под потребности вашей команды.'],
  ['Контроль качества', 'Уделяем внимание свежести, состоянию листа и внешнему виду продукта.'],
  ['Удобный заказ', 'Обсуждаем ассортимент, объёмы и формат упаковки напрямую.'],
  ['Для розницы и HoReCa', 'Работаем с магазинами, торговыми сетями, ресторанами и профессиональными кухнями.'],
]

const shell = 'mx-auto w-full max-w-[1504px] px-5 sm:px-9 lg:px-[5.15%]'
const lightButton = 'border-lime bg-lime text-ink hover:border-[#ddff8a] hover:bg-[#ddff8a]'
const outlineButton = 'border-field bg-carbon/65 text-paper hover:border-lime hover:text-lime'
const button = 'inline-flex min-h-12 items-center justify-center gap-4 rounded-sm border px-5 py-2.5 text-sm font-bold transition-colors'
const asset = (name: string) => `/artkly/${name}.webp`

function Icon({ name = 'diagonal', className = '' }: { name?: string; className?: string }) {
  const paths: Record<string, ReactNode> = {
    diagonal: <path d="M5 15 15 5M5 5h10v10" />,
    right: <path d="M3.5 10h13m-5-5 5 5-5 5" />,
    down: <path d="M10 3.5v13m-5-5 5 5 5-5" />,
    search: <><circle cx="8.5" cy="8.5" r="4.75" /><path d="m12 12 4.5 4.5" /></>,
    copy: <><rect x="7" y="7" width="9.5" height="10" rx="1" /><path d="M13 7V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h3" /></>,
    pin: <><path d="M16 8c0 4.4-6 9-6 9S4 12.4 4 8a6 6 0 1 1 12 0Z" /><circle cx="10" cy="8" r="2" /></>,
    menu: <path d="M3 6h14M3 10h14M3 14h14" />,
    close: <path d="m5 5 10 10M15 5 5 15" />,
    plus: <path d="M10 3v14M3 10h14" />,
    check: <path d="m4 10 4 4 8-8" />,
  }
  return <svg aria-hidden="true" className={`size-5 shrink-0 ${className}`} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4">{paths[name]}</svg>
}

function Action({ href, children, secondary = false, icon = 'diagonal' }: { href: string; children: ReactNode; secondary?: boolean; icon?: string }) {
  return <a href={href} className={`${button} ${secondary ? outlineButton : lightButton}`}>{children}<Icon name={icon} /></a>
}

function Tag({ children }: { children: ReactNode }) {
  return <div className="flex items-center gap-2.5 font-mono text-[12px] font-semibold tracking-[.14em] text-lime uppercase"><span className="size-1.5 shrink-0 rotate-45 border border-current" />{children}</div>
}

function Grid({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#b5e9b41c_1px,transparent_1px),linear-gradient(#b5e9b41c_1px,transparent_1px)] bg-[size:64px_64px] ${className}`} />
}

function Specimen({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={`pointer-events-none ${className}`} viewBox="0 0 400 400" fill="none">
    <g stroke="currentColor" strokeWidth=".8">
      <circle cx="200" cy="200" r="175" strokeDasharray="1 7" />
      <circle cx="200" cy="200" r="154" opacity=".55" />
      <path d="M200 9v46m0 290v46M9 200h46m290 0h46M78 78l15 15m214 214 15 15M78 322l15-15M307 93l15-15" />
      <path d="M110 138v-28h28m124 0h28v28m0 124v28h-28m-124 0h-28v-28" opacity=".65" />
      <path d="M200 186v28m-14-14h28M248 174l32-32h68" />
      <circle cx="248" cy="174" r="4" />
    </g>
    <circle cx="348" cy="142" r="2" fill="currentColor" />
  </svg>
}

function Photo({ name, alt, className = '', hero = false, mobile }: { name: string; alt: string; className?: string; hero?: boolean; mobile?: string }) {
  const [failed, setFailed] = useState(false)
  const style = `h-full w-full object-cover ${className}`
  if (failed) return <div className="grid h-full min-h-32 w-full place-items-center bg-pine px-5 text-center text-sm text-paper" role={alt ? 'img' : undefined} aria-label={alt || undefined}>{alt || 'ART KLY'}</div>
  const image = <img src={asset(name)} alt={alt} className={style} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined} onError={() => setFailed(true)} />
  const mobileName = mobile ?? (name === 'hero' ? 'hero-mobile' : undefined)
  return mobileName ? <picture className="block h-full"><source media="(max-width: 639px)" srcSet={asset(mobileName)} />{image}</picture> : image
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => { setOpen(false) }, [path])
  return <header className="sticky top-0 z-20 border-b border-line bg-carbon/95 backdrop-blur-md" onKeyDown={(event) => {
    if (event.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus() }
  }}>
    <div className={`${shell} flex h-[72px] items-center justify-between gap-5`}>
      <a href="/" aria-label="ART KLY — главная" className="flex min-h-11 shrink-0 items-center gap-2 font-display text-[28px] leading-none font-extrabold tracking-[-.075em] text-paper">ART KLY<span className="size-1.5 rotate-45 bg-lime" /></a>
      <nav aria-label="Основная навигация" className="hidden items-center gap-5 lg:flex xl:gap-8">
        {navigation.map(({ path: href, name }) => <a key={href} href={href} aria-current={path === href ? 'page' : href === '/green-lab' && path.startsWith('/green-lab/') ? 'location' : undefined} className={`relative flex min-h-11 items-center text-sm font-medium whitespace-nowrap transition-colors hover:text-lime ${path === href || (href === '/green-lab' && path.startsWith('/green-lab/')) ? 'text-lime after:absolute after:-bottom-[14px] after:h-px after:w-full after:bg-lime' : 'text-[#d7e1d7]'}`}>{name}</a>)}
      </nav>
      <a href="/contacts" className={`${button} hidden !min-h-11 border-field !px-4 text-lime hover:border-lime hover:bg-lime hover:text-ink sm:inline-flex`}>Стать партнёром<Icon className="!size-4" /></a>
      <button ref={menuButton} type="button" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className="grid size-11 cursor-pointer place-items-center border border-[#46604c] text-lime lg:hidden"><Icon name={open ? 'close' : 'menu'} /></button>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Мобильная навигация" className="absolute inset-x-0 top-full max-h-[calc(100dvh-73px)] overflow-y-auto border-y border-[#47604f] bg-ink px-5 py-3 shadow-xl lg:hidden">
      {navigation.map(({ path: href, name }) => <a key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? 'page' : href === '/green-lab' && path.startsWith('/green-lab/') ? 'location' : undefined} className={`flex min-h-12 items-center justify-between border-b border-white/15 ${path === href || (href === '/green-lab' && path.startsWith('/green-lab/')) ? 'text-lime' : 'text-paper'}`}>{name}<Icon /></a>)}
      <a href="/contacts" onClick={() => setOpen(false)} className={`${button} ${lightButton} my-3 w-full sm:hidden`}>Стать партнёром<Icon /></a>
    </nav>}
  </header>
}

function Hero() {
  return <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-carbon">
    <div className="absolute inset-0 -z-20 sm:left-[13%]"><Photo name="hero" alt="Свежий зелёный лист с каплями воды" hero className="object-[64%_center] sm:object-[center_47%]" /></div>
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#080e0c_3%,#080e0cef_24%,#080e0ca0_56%,#080e0c16_100%),linear-gradient(90deg,#080e0cbc,#080e0c10)] sm:bg-[linear-gradient(90deg,#080e0c_1%,#080e0cf0_24%,#080e0c65_58%,#080e0c08_93%),linear-gradient(0deg,#080e0c,transparent_33%,transparent_81%,#080e0c99)]" />
    <Grid className="-z-10 [mask-image:linear-gradient(90deg,#000,transparent_78%)] opacity-45" />
    <div className={`${shell} relative flex min-h-[588px] flex-col justify-center py-[76px] sm:min-h-[575px] lg:min-h-[642px] lg:py-24`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-6 inset-x-[5.15%] hidden border-y border-dashed border-paper/20 md:block">
        <Icon name="plus" className="absolute -top-[10px] -left-2.5 text-lime" />
        <Icon name="plus" className="absolute -right-2.5 -bottom-[10px] text-lime" />
      </div>
      <Specimen className="absolute top-1/2 right-[7%] -z-10 hidden w-[min(36vw,490px)] -translate-y-1/2 text-lime/65 motion-safe:animate-[botanical-pulse_7s_ease-in-out_infinite] md:block" />
      <div className="relative mt-14 w-full max-w-[760px] sm:mt-0">
        <div className="mb-7 inline-flex border border-[#6b8254] bg-carbon/85 px-3.5 py-2.5 sm:mb-8"><Tag>Премиальная зелень для бизнеса</Tag></div>
        <h1 id="hero-heading" className="font-display font-extrabold">
          <span className="block text-[clamp(4.2rem,14vw,10.3rem)] leading-[.81] tracking-[-.092em] text-paper">ART KLY<span className="text-lime">.</span></span>
          <span className="mt-6 block text-[clamp(1.72rem,4.05vw,4rem)] leading-[1] tracking-[-.065em] text-lime">FRESHNESS. REDEFINED.</span>
        </h1>
        <p className="mt-7 max-w-[390px] border-l border-lime/70 pl-4 text-base leading-relaxed text-[#e1e9df] sm:text-[18px]">Свежая зелень нового поколения.<br className="hidden sm:block" /> Для тех, кто выбирает качество.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Action href="/contacts">Стать партнёром</Action><Action href="/catalog" secondary icon="right">Каталог продукции</Action></div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute top-10 right-[5.15%] hidden items-center gap-3 bg-carbon/75 px-3 py-2 font-mono text-[12px] tracking-[.14em] text-paper md:flex"><span className="h-px w-7 bg-lime" /> BOTANICAL SERIES / 01</div>
    </div>
    <div className="border-y border-line bg-panel/85">
      <div className={`${shell} flex min-h-[54px] items-center justify-between gap-4 font-mono text-[12px] tracking-[.11em] text-fog`}>
        <span className="flex items-center gap-2"><Icon name="pin" className="!size-4 text-lime" /><span>МОСКВА И МОСКОВСКАЯ ОБЛАСТЬ</span></span>
        <span className="hidden text-center sm:block">RETAIL <span className="px-2 text-lime">/</span> HORECA</span>
        <a href="#assortment" aria-label="К ассортименту" className="flex min-h-11 shrink-0 items-center gap-3 hover:text-lime"><span className="hidden md:inline">ЛИСТАЙТЕ ВНИЗ</span><Icon name="down" className="!size-4 text-lime" /></a>
      </div>
    </div>
  </section>
}

function Categories() {
  return <section id="assortment" className="bg-carbon py-16 md:py-[92px]">
    <div className={shell}>
      <div data-reveal className="mb-9 grid items-end gap-5 md:grid-cols-[1.5fr_1fr] lg:mb-11">
        <div><Tag>01 / АССОРТИМЕНТ</Tag><h2 className="mt-4 font-display text-[clamp(2.4rem,5.1vw,5rem)] leading-[.97] font-extrabold tracking-[-.065em]">Зелень нового<br className="hidden lg:block" /> поколения<span className="text-lime">.</span></h2></div>
        <div className="max-w-[345px] border-l border-field pl-5 md:justify-self-end"><p className="text-base leading-relaxed text-fog">Три категории свежей зелени для профессиональной кухни и современного ритейла.</p><a href="/catalog" className="group mt-2 inline-flex min-h-11 items-center gap-3 text-sm font-bold text-lime hover:text-paper">Смотреть весь каталог<Icon className="!size-4 transition-transform group-hover:translate-x-1" name="right" /></a></div>
      </div>
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-[1.23fr_1fr_1fr]">
        {categories.slice(0, 3).map((category, index) => <a data-reveal key={category.id} href={`/catalog?category=${category.id}`} className="group relative isolate flex min-h-[285px] flex-col justify-between overflow-hidden rounded-sm border border-line bg-pine p-5 text-paper transition-colors hover:border-lime sm:min-h-[368px] xl:p-6">
          <div className="absolute inset-0 -z-20"><Photo name={`category-${index}`} alt="" className="transition-transform duration-700 group-hover:scale-105" /></div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#080e0c9e,transparent_36%,#080e0ce0_74%,#080e0c_100%)]" />
          <div className="flex items-start justify-between gap-3"><div className="border border-line bg-carbon/90 px-2.5 py-2"><Tag>{`0${index + 1} / ${category.en}`}</Tag></div><span className="grid size-11 shrink-0 place-items-center rounded-full border border-field bg-carbon/80 transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-ink group-focus-visible:border-lime"><Icon className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span></div>
          <div className="border-t border-paper/30 pt-4"><div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"><h3 className="font-display text-[clamp(1.48rem,2.8vw,2.7rem)] font-bold tracking-[-.05em]">{category.name}</h3><span className="font-mono text-[12px] tracking-wider text-lime">{itemCount(products.filter(([group]) => group === index).length)}</span></div><p className="mt-1 text-sm text-[#e5eee0]">{category.text}</p></div>
        </a>)}
      </div>
    </div>
  </section>
}

function Packaging() {
  return <section className="relative isolate overflow-hidden border-y border-line bg-[radial-gradient(ellipse_at_top_right,#17291d,#0b1510_54%,#080e0c)] py-16 md:py-24">
    <Grid className="-z-10 [mask-image:linear-gradient(270deg,#000,transparent_75%)] opacity-55" />
    <div data-reveal className={`${shell} grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16`}>
      <figure className="group border border-line bg-carbon p-2.5">
        <div className="overflow-hidden bg-pine"><Photo name="pack" alt="Концепция ART KLY: прозрачные контейнеры с тёмными этикетками и лаймовой типографикой" className="aspect-[3/2] transition-transform duration-700 group-hover:scale-105" /></div>
        <figcaption className="flex items-center justify-between gap-3 px-1 pt-3 pb-1 font-mono text-[12px] tracking-[.1em] text-fog"><span>КОНЦЕПЦИЯ УПАКОВКИ</span><span aria-hidden="true" className="text-lime">AK / 02</span></figcaption>
      </figure>
      <div><Tag>02 / ДИЗАЙН УПАКОВКИ</Tag><h2 className="mt-5 font-display text-[clamp(2.3rem,4.5vw,4.5rem)] leading-[.97] font-extrabold tracking-[-.065em]">Свежесть, которую видно<span className="text-lime">.</span></h2><p className="mt-5 max-w-[460px] leading-relaxed text-fog">Концепция упаковки ART KLY: прозрачный контейнер, тёмная этикетка, крупное название и лаймовая маркировка категории. На первом плане — сам продукт.</p></div>
    </div>
  </section>
}

function Benefits({ compact = false }: { compact?: boolean }) {
  return <section className="bg-carbon py-16 md:py-24">
    <div className={shell}>
      <div data-reveal className="mb-9"><Tag>{compact ? '03 / ПАРТНЁРСТВО' : 'ПРЕИМУЩЕСТВА'}</Tag><h2 className="mt-4 font-display text-[clamp(2.25rem,4.9vw,4.65rem)] leading-none font-extrabold tracking-[-.065em]">На одной стороне<span className="text-lime">.</span></h2></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {(compact ? benefits.slice(0, 3) : benefits).map(([title, text], i) => <article data-reveal key={title} className="rounded-sm border border-line bg-[linear-gradient(140deg,#17251c,#0e1712_75%)] p-6 sm:p-8"><div className="flex items-center justify-between border-b border-line pb-4 font-mono text-[12px] tracking-[.16em] text-lime"><span>0{i + 1} /</span><Icon name="plus" className="!size-4" /></div><h3 className="mt-6 font-display text-2xl font-bold tracking-[-.045em]">{title}</h3><p className="mt-2 text-base leading-relaxed text-fog">{text}</p></article>)}
      </div>
    </div>
  </section>
}

function PartnershipCTA() {
  return <section className="relative isolate overflow-hidden border-y border-line bg-[radial-gradient(ellipse_at_right,#244624,#0d1a13_62%)] py-12 sm:py-16">
    <Grid className="-z-10 [mask-image:linear-gradient(270deg,#000,transparent_80%)] opacity-70" />
    <Specimen className="absolute -top-24 right-[9%] -z-10 hidden w-96 text-lime/25 md:block" />
    <div data-reveal className={`${shell} flex flex-wrap items-end justify-between gap-7`}><div><Tag>ART KLY / B2B</Tag><h2 className="mt-4 font-display text-[clamp(2rem,5vw,4.5rem)] leading-none font-extrabold tracking-[-.065em]">Давайте сотрудничать<span className="text-lime">.</span></h2></div><Action href="/contacts">Стать партнёром</Action></div>
  </section>
}

function Footer() {
  return <footer className="bg-ink text-paper"><div className={`${shell} py-9`}><div className="flex flex-wrap items-start justify-between gap-7 border-b border-white/20 pb-8"><div><a href="/" className="inline-flex min-h-11 items-center font-display text-4xl font-extrabold tracking-[-.085em]">ART KLY<span className="text-lime">.</span></a><p className="mt-2 font-mono text-[12px] tracking-[.12em] text-lime">FRESHNESS. REDEFINED.</p></div><nav aria-label="Навигация в подвале" className="flex flex-wrap gap-x-6">{navigation.map(({ path, name }) => <a key={path} href={path} className="inline-flex min-h-11 items-center text-sm text-[#dce8da] hover:text-lime">{name}</a>)}</nav></div><div className="mt-5 flex flex-wrap justify-between gap-3 text-sm text-[#c0cdc1]"><span>© {new Date().getFullYear()} ART KLY</span><span>Москва и Московская область · artkly.ru</span></div></div></footer>
}

function PageTitle({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return <section className="relative isolate overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_top_right,#213f26,#080e0c_70%)] py-14 sm:py-20">
    <Grid className="-z-10 [mask-image:linear-gradient(270deg,#000,transparent_85%)] opacity-55" />
    <Specimen className="absolute right-[4%] -bottom-1/2 -z-10 hidden w-[min(36vw,500px)] text-lime/30 md:block" />
    <div className={shell}><Tag>{label}</Tag><h1 className="mt-5 max-w-[960px] font-display text-[clamp(2.65rem,8vw,7.2rem)] leading-[.94] font-extrabold tracking-[-.075em]">{title}<span className="text-lime">.</span></h1><div className="mt-5 max-w-[560px] text-base leading-relaxed text-fog sm:text-lg">{children}</div></div>
  </section>
}

function itemCount(n: number) {
  const whole = n % 100
  const last = n % 10
  return `${n} ${whole >= 11 && whole <= 14 ? 'позиций' : last === 1 ? 'позиция' : last >= 2 && last <= 4 ? 'позиции' : 'позиций'}`
}

function ProductToggle({ index, selectedProducts, toggleProduct }: { index: number } & ProductSelection) {
  const added = selectedProducts.includes(index)
  return <button type="button" aria-label={`Включить в оптовую заявку: ${products[index][1]}`} aria-pressed={added} onClick={() => toggleProduct(index)} className={`${button} ${added ? 'border-lime bg-lime/10 text-lime hover:bg-lime/15' : outlineButton} cursor-pointer justify-between !px-3`}><span aria-hidden="true">{added ? 'В заявке' : 'Добавить в заявку'}</span><Icon name={added ? 'check' : 'plus'} className="!size-4" /></button>
}

function DrinkFacts({ drink }: { drink: Drink }) {
  return <div className="mt-4 rounded-sm border border-line bg-carbon/55 p-3.5">
    <p className="text-sm leading-relaxed text-fog"><strong className="text-paper">Концепция состава:</strong> {drink.ingredients.join(', ')}.</p>
    <p className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm text-fog"><span>Розничная цена, предварительно</span><strong className="text-xl whitespace-nowrap text-lime">{drink.price} ₽</strong></p>
  </div>
}

function ProductCard({ index, ...selection }: { index: number } & ProductSelection) {
  const [category, name, text, , drink] = products[index]
  const added = selection.selectedProducts.includes(index)
  const picture = <><Photo name={`product-${index}`} alt={drink ? `Концепция упаковки ${name}` : name} className={`transition-transform duration-700 group-hover:scale-105 ${drink ? '!object-contain' : ''}`} /><span aria-hidden="true" className="absolute top-3 left-3 border border-line bg-carbon/90 px-2 py-1 font-mono text-[12px] tracking-[.12em] text-lime">{drink ? `GL / 0${drinkItems.findIndex((item) => item.index === index) + 1}` : `AK / ${String(index + 1).padStart(2, '0')}`}</span></>
  const photoFrame = 'relative block aspect-[4/3] overflow-hidden border-b border-line'
  return <article className={`group flex min-w-0 flex-col overflow-hidden rounded-sm border bg-panel transition-colors ${added ? 'border-lime/75' : 'border-line hover:border-field'}`}>
    {drink ? <a href={drinkPath(drink)} aria-label={`Подробнее: ${name}`} className={`${photoFrame} bg-[radial-gradient(ellipse_at_center,#103d2b,#071c16_70%)] focus-visible:-outline-offset-4`}>{picture}<span className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full border border-field bg-carbon/90 text-lime"><Icon /></span></a> : <div className={`${photoFrame} bg-pine`}>{picture}</div>}
    <div className="flex flex-1 flex-col p-5">
      <div className="flex flex-wrap items-center justify-between gap-2"><Tag>{drink?.format ?? categories[category].name}</Tag><span className="rounded-full border border-field px-2.5 py-1 text-sm font-bold whitespace-nowrap text-lime">{productAmount(products[index])}</span></div>
      <h3 className="mt-2 font-display text-3xl font-bold tracking-[-.055em]">{drink ? <a className="hover:text-lime" href={drinkPath(drink)}>{name}</a> : name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-fog">{text}</p>
      {drink ? <DrinkFacts drink={drink} /> : <p className="mt-auto pt-4 text-sm text-fog"><strong className="text-paper">Упаковка:</strong> формат по запросу</p>}
      <div className="mt-auto flex flex-col pt-4">
        <ProductToggle index={index} {...selection} />
        <a href={drink ? drinkPath(drink) : `/contacts?product=${encodeURIComponent(name)}`} className="mt-1 flex min-h-11 items-center justify-between gap-2 text-sm font-semibold text-fog hover:text-lime">{drink ? 'Открыть карточку' : 'Запросить оптовый прайс'}<Icon className="!size-4" /></a>
      </div>
    </div>
  </article>
}

function Catalog({ params, selectedProducts, toggleProduct }: { params: URLSearchParams } & ProductSelection) {
  const selected = categories.find((category) => category.id === params.get('category'))
  const [search, setSearch] = useState('')
  const searchInput = useRef<HTMLInputElement>(null)
  const query = search.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е')
  const matching = products.map((item, index) => ({ item, index })).filter(({ item: [category, name] }) =>
    (!selected || categories[category].id === selected.id) && name.toLocaleLowerCase('ru').replaceAll('ё', 'е').includes(query))
  const clearSearch = () => { setSearch(''); searchInput.current?.focus() }
  return <>
    <PageTitle label="01 / АССОРТИМЕНТ" title="Каталог продукции">Микрозелень, пряные травы, салаты и концепты напитков GREEN LAB для магазинов, торговых сетей и HoReCa.</PageTitle>
    <section className="bg-carbon py-12 sm:py-16"><div className={shell}>
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-sm border border-line bg-panel p-4 sm:p-5">
        <nav aria-label="Категории каталога" className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap">
          {[{ id: '', name: 'Все продукты' }, ...categories].map(({ id, name }) => {
            const active = (selected?.id ?? '') === id
            return <a key={id} aria-current={active ? 'true' : undefined} href={id ? `/catalog?category=${id}` : '/catalog'} className={`${button} !px-2 text-center sm:!px-4 ${active ? lightButton : outlineButton}`}>{name}</a>
          })}
        </nav>
        <div className="relative w-full lg:w-[265px]">
          <Icon name="search" className="pointer-events-none absolute top-3.5 left-3 text-lime" />
          <input ref={searchInput} type="text" inputMode="search" aria-label="Поиск по названию продукта" placeholder="Найти продукт" value={search} onChange={(event) => setSearch(event.target.value)} className="min-h-12 w-full rounded-sm border border-field bg-carbon pr-12 pl-10 text-base placeholder:text-fog" />
          {search && <button type="button" aria-label="Очистить поиск" onClick={clearSearch} className="absolute inset-y-0 right-0 grid w-11 cursor-pointer place-items-center text-fog hover:text-lime"><Icon name="close" /></button>}
        </div>
      </div>
      <div className="my-6 flex items-center justify-between gap-3 rounded-sm border border-line bg-panel px-4 py-3 sm:px-5">
        <div><p className="text-sm font-bold text-paper">Единая оптовая заявка</p><p role="status" className="mt-1 text-sm text-fog">{selectedProducts.length ? `Выбрано: ${itemCount(selectedProducts.length)}` : 'Добавьте товары из любой категории.'}</p></div>
        {selectedProducts.length > 0 && <a href="/contacts" className={`${button} ${lightButton} shrink-0 !gap-2 !px-3`}>К заявке<Icon className="!size-4" /></a>}
      </div>
      <div className="my-7 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4"><h2 className="font-display text-3xl font-extrabold tracking-[-.06em]">{selected?.name ?? 'Все продукты'}</h2><span role="status" className="rounded-full border border-field px-3 py-1 font-mono text-[12px] tracking-wider text-lime">{itemCount(matching.length)}</span></div>
      {selected?.id === 'green-lab' && <p className="mb-5 border-l border-lime pl-4 text-sm leading-relaxed text-fog">{conceptNotice} <a href="/green-lab" className="inline-flex min-h-11 items-center font-bold text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime">О линейке GREEN LAB</a></p>}
      {matching.length === 0 ? <div className="rounded-sm border border-line bg-panel px-5 py-10 text-center"><Icon name="search" className="mx-auto !size-7 text-lime" /><p className="mt-3 font-display text-2xl font-bold">Ничего не найдено</p><p className="mt-2 text-fog">Попробуйте другое название или смените категорию.</p><button type="button" onClick={clearSearch} className={`${button} ${outlineButton} mt-5 cursor-pointer`}>Очистить поиск</button></div> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {matching.map(({ index }) => <ProductCard key={index} index={index} selectedProducts={selectedProducts} toggleProduct={toggleProduct} />)}
      </div>}
      {selectedProducts.length > 0 && matching.length > 0 && <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5"><p className="text-sm text-fog">В заявке: {itemCount(selectedProducts.length)}</p><Action href="/contacts">Перейти к оптовой заявке</Action></div>}
    </div></section>
  </>
}

function GreenLabTeaser() {
  return <section className="relative isolate overflow-hidden border-y border-line bg-[#071c16] py-14 sm:py-20">
    <Grid className="-z-10 opacity-45 [mask-image:linear-gradient(90deg,#000,transparent_78%)]" />
    <div data-reveal className={`${shell} grid items-center gap-8 lg:grid-cols-[1fr_1.13fr] lg:gap-14`}>
      <div><Tag>ART KLY / GREEN LAB</Tag><h2 lang="en" className="mt-5 max-w-[670px] font-display text-[clamp(2.35rem,5.1vw,5.1rem)] leading-[.91] font-extrabold tracking-[-.065em]">MEET YOUR NEW <span className="text-lime">GREEN ROUTINE.</span></h2><p className="mt-6 max-w-[430px] leading-relaxed text-fog">Новая форма свежести. Фрукты, овощи, зелень и микрозелень в современных напитках ART KLY GREEN LAB.</p><div className="mt-7 flex flex-wrap items-center gap-3"><Action href={drinkCatalog}><span lang="en">DISCOVER GREEN LAB</span></Action><a href="/green-lab" className="inline-flex min-h-11 items-center px-2 text-sm font-bold text-paper hover:text-lime">О линейке</a></div></div>
      <figure className="overflow-hidden border border-line bg-carbon"><div className="aspect-[4/3] overflow-hidden sm:aspect-[1.5]"><Photo name="green-lab-mobile" alt="Концепция трёх прозрачных бутылок ART KLY GREEN LAB" className="object-center" /></div><figcaption className="flex flex-wrap justify-between gap-2 border-t border-line px-4 py-3 font-mono text-[12px] tracking-wider text-fog"><span>КОНЦЕПЦИЯ ЛИНЕЙКИ</span><span className="text-lime">SHOT / JUICE / SMOOTHIE</span></figcaption></figure>
    </div>
  </section>
}

function GreenLab(selection: ProductSelection) {
  const chosen = drinkItems.filter(({ index }) => selection.selectedProducts.includes(index)).length
  return <>
    <section className="relative isolate overflow-hidden border-b border-line bg-[#06120e] lg:min-h-[620px]">
      <div className="absolute inset-0 -z-20 hidden lg:block"><Photo name="green-lab" alt="" hero className="object-[center_54%]" /></div>
      <div className="pointer-events-none absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,#06120e_0%,#06120eeb_19%,#06120e70_46%,transparent_66%)] lg:block" />
      <Grid className="-z-10 opacity-45 [mask-image:linear-gradient(90deg,#000,transparent_60%)]" />
      <div className={`${shell} relative pt-12 lg:flex lg:min-h-[620px] lg:items-center lg:py-20`}>
        <div className="relative z-10 max-w-[650px]">
          <Tag>ART KLY / GREEN LAB</Tag>
          <h1 lang="en" className="mt-5 font-display text-[clamp(3rem,8.6vw,8.25rem)] leading-[.81] font-extrabold tracking-[-.08em]">DRINK YOUR<br /><span className="text-lime">GREENS.</span></h1>
          <p lang="en" className="mt-6 border-l border-lime pl-4 text-lg text-paper sm:text-xl">A fresh approach to everyday drinks.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Action href="#green-lab-products" icon="down">Смотреть напитки</Action><Action href="#green-wholesale" secondary>Оптовый запрос</Action></div>
        </div>
      </div>
      <div className="mx-auto mt-5 aspect-[1.4] max-h-[480px] bg-[#071c16] lg:hidden"><Photo name="green-lab-mobile" alt="Линейка из трёх напитков GREEN LAB: Shot, Juice и Smoothie" className="object-contain" /></div>
      <p className="absolute right-5 bottom-4 hidden border border-line bg-carbon/90 px-3 py-2 font-mono text-[12px] tracking-[.12em] text-fog lg:block">КОНЦЕПЦИЯ УПАКОВКИ / 01—03</p>
    </section>
    <section className="border-b border-line bg-[#071c16] py-12 sm:py-16"><div data-reveal className={`${shell} grid items-start gap-5 md:grid-cols-[1fr_1.25fr]`}><div><Tag>01 / ФИЛОСОФИЯ GREEN LAB</Tag><h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.9rem)] leading-none font-extrabold tracking-[-.06em]">Новая форма свежести<span className="text-lime">.</span></h2></div><div className="space-y-3 border-l border-field pl-5 leading-relaxed text-fog"><p>GREEN LAB — линейка современных напитков на основе фруктов, овощей, зелени и микрозелени. Три формата отличаются вкусом, объёмом и текстурой.</p><p>Для всей линейки задуманы прозрачные бутылки, тёмные этикетки с лаймовой типографикой и место для состава и обязательной информации. Производственная модель — контрактное производство.</p></div></div></section>
    <section id="green-lab-products" className="bg-carbon py-14 sm:py-20"><div className={shell}>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><Tag>02 / ЛИНЕЙКА НАПИТКОВ</Tag><h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4.65rem)] leading-none font-extrabold tracking-[-.06em]">Коллекция GREEN LAB<span className="text-lime">.</span></h2></div><p role="status" className="rounded-full border border-field px-3 py-1 text-sm text-lime">В заявке: {itemCount(chosen)}</p></div>
      <p className="mb-5 max-w-[670px] text-sm leading-relaxed text-fog">{conceptNotice}</p>
      <div className="grid gap-5 md:grid-cols-3">{drinkItems.map(({ index }) => <ProductCard key={index} index={index} {...selection} />)}</div>
      <div className="mt-6 flex justify-end"><Action href="#green-wholesale" icon="down"><span lang="en">REQUEST WHOLESALE OFFER</span></Action></div>
    </div></section>
    <section className="border-y border-line bg-panel/65 py-14 sm:py-20"><div className={shell}><Tag>03 / ФОРМАТЫ</Tag><h2 lang="en" className="mt-4 font-display text-[clamp(2rem,4.8vw,4.55rem)] leading-none font-extrabold tracking-[-.06em]">Three ways to drink your greens<span className="text-lime">.</span></h2><div className="mt-8 grid gap-3 md:grid-cols-3">{drinkItems.map(({ drink, index }, order) => <article key={drink.slug} className="rounded-sm border border-line bg-carbon p-5 sm:p-6"><span className="font-mono text-sm tracking-wider text-lime">0{order + 1} / {productAmount(products[index])}</span><h3 lang="en" className="mt-4 font-display text-3xl font-bold tracking-[-.055em]">{['Shot', 'Juice', 'Smoothie'][order]}</h3><p className="mt-2 leading-relaxed text-fog">{drink.short}</p></article>)}</div></div></section>
    <section className="bg-carbon py-14 sm:py-20"><div className={shell}><Tag>04 / ДЛЯ БИЗНЕСА</Tag><div className="mt-5 grid gap-4 md:grid-cols-2">
      {[['Магазинам и супермаркетам', 'Три формата для полки готовых напитков. В оптовом запросе можно указать интересующие позиции и планируемый объём заказа.'], ['Кофейням, ресторанам и HoReCa', 'Shot, Juice и Smoothie можно рассмотреть для меню, витрины или формата навынос. Укажите в запросе, какой формат подходит вашему заведению.']].map(([title, text]) => <article key={title} className="rounded-sm border border-line bg-[linear-gradient(140deg,#103d2b,#101c16_75%)] p-6 sm:p-8"><h2 className="font-display text-3xl font-bold tracking-[-.055em]">{title}</h2><p className="mt-3 max-w-[450px] leading-relaxed text-fog">{text}</p></article>)}
    </div></div></section>
    <section id="green-wholesale" tabIndex={-1} className="border-t border-line bg-[#071c16] py-12 outline-none sm:py-16"><div className={`${shell} grid gap-8 lg:grid-cols-[1fr_1.65fr]`}><div><Tag>05 / GREEN LAB B2B</Tag><h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.75rem)] leading-none font-extrabold tracking-[-.06em]">GREEN LAB для вашего бизнеса<span className="text-lime">.</span></h2><p className="mt-4 max-w-sm leading-relaxed text-fog">Добавьте в запрос один или несколько напитков. Цена в карточке — предварительная розничная, не оптовое предложение.</p></div><RequestForm {...selection} offer greenLab /></div></section>
  </>
}

function DrinkDetail({ index, drink, ...selection }: { index: number; drink: Drink } & ProductSelection) {
  const [, name, description] = products[index]
  return <section className="border-b border-line bg-[#071c16] py-10 sm:py-16"><div className={shell}>
    <a href="/green-lab" className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-lime hover:text-paper"><Icon name="right" className="!size-4 rotate-180" />К линейке GREEN LAB</a>
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
      <figure className="min-w-0 overflow-hidden border border-line bg-carbon"><div className="aspect-[5/4] max-h-[640px] bg-[radial-gradient(ellipse_at_center,#103d2b,#071c16_70%)]"><Photo name={`product-${index}`} alt={`Концепция прозрачной бутылки ${name}`} hero className="!object-contain" /></div><figcaption className="border-t border-line px-4 py-3 font-mono text-[12px] tracking-wider text-fog">КОНЦЕПЦИЯ УПАКОВКИ / ART KLY</figcaption></figure>
      <div className="min-w-0"><Tag>GREEN LAB / {drink.format}</Tag><h1 lang="en" className="mt-5 font-display text-[clamp(2.7rem,6vw,6.4rem)] leading-[.9] font-extrabold tracking-[-.07em]">{name}<span className="text-lime">.</span></h1><p className="mt-4 text-lg font-bold text-lime">{productAmount(products[index])}</p><p className="mt-4 max-w-[520px] leading-relaxed text-fog">{description}</p><DrinkFacts drink={drink} /><p className="mt-4 text-sm text-fog">{conceptNotice}</p><div className="mt-6 flex flex-wrap gap-3"><ProductToggle index={index} {...selection} /><Action href={`/green-lab?product=${encodeURIComponent(name)}#green-wholesale`}><span lang="en">REQUEST WHOLESALE OFFER</span></Action></div></div>
    </div>
  </div></section>
}

const partnerSteps = [
  ['Заявка', 'Укажите контакты компании и интересующие позиции.'],
  ['Обсуждение ассортимента', 'Подберём позиции под формат вашего бизнеса.'],
  ['Согласование условий', 'Обсудим ассортимент, объёмы и график поставок.'],
  ['Первый заказ', 'После согласования условий оформляем первый заказ.'],
]

function Partners(selection: ProductSelection) {
  return <>
    <PageTitle label="02 / ПАРТНЁРСТВО" title="Для партнёров"><p>Свежая зелень и новое направление готовых напитков GREEN LAB для розницы, торговых сетей и HoReCa в Москве и Московской области.</p><div className="mt-7"><Action href="#commercial-offer" icon="down">Запросить коммерческое предложение</Action></div></PageTitle>
    <section className="bg-carbon py-14 sm:py-20"><div className={shell}>
      <div data-reveal className="grid items-end gap-6 lg:grid-cols-[1.35fr_1fr]"><div><Tag>01 / АССОРТИМЕНТ ДЛЯ БИЗНЕСА</Tag><h2 lang="en" className="mt-4 max-w-[760px] font-display text-[clamp(2.15rem,5vw,4.7rem)] leading-[.98] font-extrabold tracking-[-.062em]">ONE PARTNER. FOUR PRODUCT CATEGORIES<span className="text-lime">.</span></h2></div><div className="max-w-[440px] space-y-3 border-l border-field pl-5 text-base leading-relaxed text-fog lg:justify-self-end"><p>Работаем с розничными магазинами, торговыми сетями и HoReCa. Ассортимент и график поставок согласуем с вашей командой.</p><p>Развиваем ассортимент свежей зелени и готовых напитков. Модель производства GREEN LAB — контрактное производство.</p></div></div>
      <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{categories.map((category, index) => <li key={category.id}><a href={index === 3 ? '/green-lab' : `/catalog?category=${category.id}`} className="flex h-full min-h-14 items-center justify-between gap-3 rounded-sm border border-line bg-panel px-4 py-3 text-sm font-bold text-paper hover:border-lime hover:text-lime"><span lang="en">{['Microgreens', 'Fresh Herbs', 'Salad Greens', 'GREEN LAB Drinks'][index]}</span><Icon className="!size-4 text-lime" /></a></li>)}</ul>
      <dl className="mt-8 grid gap-3 sm:grid-cols-3">
        {[[`${products.length - drinkItems.length} + ${drinkItems.length}`, 'Позиции зелени и концепты напитков'], [String(categories.length), 'Категории продукции'], ['Москва и область', 'География поставок']].map(([value, label], index) => <div key={label} className="flex flex-col-reverse gap-2 rounded-sm border border-line bg-panel p-5 sm:p-6"><dt className="text-sm font-semibold text-fog">{label}</dt><dd className={`font-display font-extrabold tracking-[-.06em] text-lime ${index < 2 ? 'text-5xl' : 'text-3xl sm:text-4xl'}`}>{value}</dd></div>)}
      </dl>
    </div></section>
    <Benefits />
    <section className="border-y border-line bg-panel/65 py-14 sm:py-20"><div className={shell}>
      <div data-reveal><Tag>02 / ЭТАПЫ</Tag><h2 className="mt-4 font-display text-[clamp(2rem,4.8vw,4.55rem)] leading-none font-extrabold tracking-[-.06em]">Как начать сотрудничество<span className="text-lime">.</span></h2></div>
      <ol className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{partnerSteps.map(([title, text], index) => <li key={title} className="rounded-sm border border-line bg-carbon p-5 sm:p-6"><div className="mb-5 flex items-center justify-between gap-2 border-b border-line pb-3 font-mono text-[12px] tracking-wider text-lime"><span>0{index + 1} / 04</span><Icon name={index < partnerSteps.length - 1 ? 'right' : 'check'} className="!size-4" /></div><h3 className="font-display text-xl font-bold tracking-[-.035em]">{title}</h3><p className="mt-2 text-sm leading-relaxed text-fog">{text}</p></li>)}</ol>
    </div></section>
    <section id="commercial-offer" className="bg-carbon py-12 sm:py-16"><div className={`${shell} grid gap-8 lg:grid-cols-[1fr_1.65fr]`}><div><Tag>03 / КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ</Tag><h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.75rem)] leading-none font-extrabold tracking-[-.06em]">Обсудим ваш ассортимент<span className="text-lime">.</span></h2><p className="mt-4 max-w-sm leading-relaxed text-fog">Зелень и напитки GREEN LAB можно включить в один запрос, а нюансы поставок указать в комментарии.</p></div><RequestForm {...selection} offer /></div></section>
  </>
}

function About() {
  return <><PageTitle label="03 / О КОМПАНИИ" title="Свежесть без компромиссов">ART KLY — поставщик свежей зелени для бизнеса. Нас интересует весь путь продукта: от подходов к выращиванию до того, каким лист попадает на полку и в блюдо.</PageTitle>
    <section className="bg-carbon py-14 sm:py-20"><div data-reveal className={`${shell} grid gap-8 md:grid-cols-2`}><h2 className="font-display text-[clamp(2rem,4.2vw,4.2rem)] leading-none font-extrabold tracking-[-.06em]">Наш подход<span className="text-lime">.</span></h2><div className="space-y-4 border-l border-field pl-5 text-base leading-relaxed text-fog"><p>Свежесть и качество определяют наш выбор продуктов. Нам важно, чтобы зелень хорошо выглядела на полке и сохраняла свой характер в блюде.</p><p>Мы изучаем современные подходы к выращиванию, упаковке и поставкам. Смотрим на технологию как на способ бережнее относиться к продукту и сделать регулярные поставки удобнее для партнёров.</p></div></div></section><Packaging /><PartnershipCTA /></>
}

const fields = [
  { id: 'company', label: 'Название компании', type: 'text', auto: 'organization', placeholder: 'Название вашей компании', max: 120 },
  { id: 'name', label: 'Имя контактного лица', type: 'text', auto: 'name', placeholder: 'Как к вам обращаться', max: 100 },
  { id: 'phone', label: 'Телефон', type: 'tel', auto: 'tel', placeholder: '+7 (___) ___-__-__', max: 32 },
  { id: 'email', label: 'Электронная почта', type: 'email', auto: 'email', placeholder: 'name@company.ru', max: 160 },
]
const control = 'mt-2 block min-h-12 w-full rounded-sm border border-field bg-carbon px-3.5 py-3 text-base text-paper placeholder:text-fog focus:border-lime'
const businessTypes = ['Магазин', 'Торговая сеть', 'Кафе / кофейня', 'Ресторан', 'Другое']

function RequestForm({ selectedProducts, toggleProduct, offer = false, greenLab = false }: ProductSelection & { offer?: boolean; greenLab?: boolean }) {
  const [draft, setDraft] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const [productError, setProductError] = useState(false)
  const draftArea = useRef<HTMLTextAreaElement>(null)
  const draftHeading = useRef<HTMLHeadingElement>(null)
  const productDetails = useRef<HTMLDetailsElement>(null)
  const errorNotice = useRef<HTMLParagraphElement>(null)
  const chosen = greenLab ? selectedProducts.filter((index) => products[index][4]) : selectedProducts
  const visibleGroups = greenLab ? categories.slice(3) : categories
  const expandedFields = greenLab || selectedProducts.some((index) => products[index][4])
  const heading = greenLab ? 'Запрос оптового предложения' : offer ? 'Запрос коммерческого предложения' : 'Оптовая заявка'
  const prepare = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (greenLab && !chosen.length) {
      if (productDetails.current) productDetails.current.open = true
      if (productError) errorNotice.current?.focus()
      setProductError(true)
      return
    }
    const form = new FormData(event.currentTarget)
    const lines = fields.map(({ id, label }) => `${label}: ${String(form.get(id) ?? '').trim()}`)
    if (expandedFields) {
      lines.push(...[['business', 'Тип бизнеса'], ['city', 'Город'], ['orderVolume', 'Предполагаемый объём заказа']].map(([id, label]) => `${label}: ${String(form.get(id) ?? '').trim() || '—'}`))
    }
    const productLines = chosen.length ? chosen.map((index) => {
      const [category, name, , , drink] = products[index]
      return `• ${name} — ${productAmount(products[index])} (${categories[category].name}${drink ? ', концепт' : ''})`
    }) : ['Ассортимент нужно обсудить.']
    const comment = String(form.get('comment') ?? '').trim()
    setCopyStatus('')
    setDraft([`${greenLab ? 'ART KLY GREEN LAB' : 'ART KLY'} — ${heading.toLowerCase()}`, '', ...lines, '', 'Интересующая продукция:', ...productLines, '', `Комментарий: ${comment || '—'}`].join('\n'))
  }
  useEffect(() => { if (draft) draftHeading.current?.focus() }, [draft])
  useEffect(() => { if (productError) errorNotice.current?.focus() }, [productError])
  return <div className="min-w-0 rounded-sm border border-line border-t-lime bg-panel p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-3xl font-extrabold tracking-[-.055em]">{heading}</h2><span aria-hidden="true" className="shrink-0 font-mono text-[12px] tracking-wider text-lime">B2B / ART KLY</span></div>
        <p id="form-note" className="mt-2 text-base leading-relaxed text-fog">Форма готовит черновик в браузере. Данные не отправляются и не сохраняются.{expandedFields && ' Для отправки с сайта нужно подключить серверный приём заявок.'}</p>
        <form aria-describedby="form-note" onSubmit={prepare} onChange={() => { if (draft) { setDraft(''); setCopyStatus('') }; if (productError) setProductError(false) }} className="mt-6 grid gap-4 sm:grid-cols-2">
          {fields.map(({ id, label, type, auto, placeholder, max }) => <label key={id} className="text-sm font-semibold">{label}<input name={id} type={type} autoComplete={auto} placeholder={placeholder} maxLength={max} required className={control} pattern={type === 'tel' ? '\\+?[0-9][0-9\\s\\(\\)\\-]{5,30}' : type === 'text' ? '.*\\S.*' : undefined} /></label>)}
          {expandedFields && <>
            <label className="min-w-0 text-sm font-semibold">Тип бизнеса<select name="business" required defaultValue="" className={control}><option value="" disabled>Выберите тип бизнеса</option>{businessTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
            <label className="text-sm font-semibold">Город<input name="city" autoComplete="address-level2" required pattern=".*\S.*" maxLength={120} placeholder="Например, Москва" className={control} /></label>
            <label className="text-sm font-semibold sm:col-span-2">Предполагаемый объём заказа<input name="orderVolume" required pattern=".*\S.*" maxLength={160} placeholder="Количество упаковок или бутылок, либо «уточняется»" className={control} /></label>
          </>}
          <div className="min-w-0 sm:col-span-2">
            <p className="text-sm font-semibold">Интересующая продукция</p>
            {chosen.length > 0 && <ul aria-label="Выбранная продукция" className="mt-3 flex flex-wrap gap-2">{chosen.map((index) => <li key={index} className="flex items-center gap-2 rounded-sm border border-line bg-carbon/70 p-1.5 pr-3"><div className="size-8 shrink-0 overflow-hidden rounded-sm"><Photo name={`product-${index}`} alt="" /></div><span className="text-sm font-semibold">{products[index][1]} <span className="text-lime">· {productAmount(products[index])}</span></span></li>)}</ul>}
            <details ref={productDetails} className="group mt-2 rounded-sm border border-field bg-carbon/75">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 rounded-sm px-3.5 text-sm font-semibold text-paper hover:text-lime [&::-webkit-details-marker]:hidden">
                {chosen.length ? 'Изменить список товаров' : greenLab ? 'Выбрать напитки' : 'Выбрать товары'}<Icon name="down" className="!size-4 text-lime transition-transform group-open:rotate-180" />
              </summary>
              <div className="grid gap-3 border-t border-line p-3.5 sm:grid-cols-2">
                {visibleGroups.map((category) => <fieldset className="min-w-0" key={category.id}><legend className="mb-1 text-sm font-bold text-lime">{category.name}</legend>{products.map(([productGroup, name], index) => category.id === categories[productGroup].id && <label key={name} className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-paper hover:text-lime"><input type="checkbox" checked={selectedProducts.includes(index)} onChange={() => toggleProduct(index)} className="size-4 shrink-0 accent-lime" /><span>{name} <span className="text-fog">· {productAmount(products[index])}</span></span></label>)}</fieldset>)}
              </div>
            </details>
            {productError ? <p ref={errorNotice} tabIndex={-1} className="mt-2 text-sm font-semibold text-[#ffb4a7]">Выберите хотя бы один напиток для оптового запроса.</p> : !chosen.length && <p className="mt-2 text-sm text-fog">{greenLab ? 'Можно выбрать несколько напитков для одного запроса.' : 'Если ассортимент ещё не определён, оставьте список пустым.'}</p>}
          </div>
          <label className="text-sm font-semibold sm:col-span-2">Комментарий <span className="font-normal text-fog">(необязательно)</span><textarea name="comment" rows={4} maxLength={1200} placeholder="Расскажите о нужных объёмах или формате поставки" className={control} /></label>
          <button type="submit" className={`${button} ${lightButton} cursor-pointer sm:col-span-2 sm:justify-self-start`}>{greenLab ? <span lang="en">REQUEST WHOLESALE OFFER</span> : 'Подготовить черновик'}<Icon /></button>
        </form>
        {draft && <div className="mt-6 border-t border-line pt-5">
          <h3 ref={draftHeading} tabIndex={-1} className="text-lg font-bold">Черновик готов. {offer ? 'Запрос не отправлен.' : 'Заявка не отправлена.'}</h3>
          <textarea ref={draftArea} aria-label="Текст черновика заявки" readOnly value={draft} rows={7} className={control} />
          <button type="button" className={`${button} ${outlineButton} mt-3 cursor-pointer`} onClick={async () => {
            try { await navigator.clipboard.writeText(draft); setCopyStatus('Черновик скопирован.') }
            catch { draftArea.current?.focus(); draftArea.current?.select(); setCopyStatus('Скопируйте выделенный текст вручную.') }
          }}><Icon name="copy" />Скопировать черновик</button>
          <p role="status" className="mt-2 text-sm text-fog">{copyStatus}</p>
        </div>}
      </div>
}

function Contacts(selection: ProductSelection) {
  const [first] = selection.selectedProducts
  const productCategory = selection.selectedProducts.length === 1 ? categories[products[first][0]] : undefined
  return <>
    <PageTitle label="04 / КОНТАКТЫ" title="Стать партнёром">Расскажите о вашей компании и о том, какая зелень вам нужна. Сформируйте текст для запроса условий сотрудничества.</PageTitle>
    <section className="bg-carbon py-12 sm:py-16"><div className={`${shell} grid gap-9 lg:grid-cols-[1fr_1.65fr]`}>
      <aside>
        <Tag>ГЕОГРАФИЯ РАБОТЫ</Tag><h2 className="mt-4 font-display text-3xl font-bold tracking-[-.055em]">Москва и область</h2><p className="mt-3 max-w-sm text-base leading-relaxed text-fog">Для магазинов, торговых сетей, ресторанов и профессиональных кухонь.</p>
        <a href={productCategory ? `/catalog?category=${productCategory.id}` : '/catalog'} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-lime hover:text-paper"><Icon name="right" className="!size-4 rotate-180" />Вернуться в каталог</a>
      </aside>
      <RequestForm {...selection} />
    </div></section>
  </>
}

function Home() {
  return <><Hero /><Categories /><GreenLabTeaser /><Packaging /><Benefits compact /><PartnershipCTA /></>
}

export default function App() {
  const [location, setLocation] = useState(() => window.location.pathname + window.location.search)
  const [selectedProducts, setSelectedProducts] = useState<number[]>([])
  const [pathname, search = ''] = location.split('?')
  const path = pathname.replace(/\/+$/, '') || '/'
  const params = new URLSearchParams(search)
  const page = navigation.find((item) => item.path === path)
  const drinkDetail = drinkItems.find(({ drink }) => drinkPath(drink) === path)
  const main = useRef<HTMLElement>(null)
  const navigating = useRef(window.location.hash === '#green-wholesale')
  const requestedProduct = path === '/contacts' || path === '/green-lab' ? params.get('product') : null
  const toggleProduct = (index: number) => setSelectedProducts((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])
  const selection = { selectedProducts, toggleProduct }

  useEffect(() => {
    if (!requestedProduct) return
    const index = products.findIndex(([, name]) => name === requestedProduct)
    if (index !== -1 && (path === '/contacts' || products[index][4])) setSelectedProducts((current) => current.includes(index) ? current : [...current, index])
  }, [requestedProduct, path])

  useEffect(() => {
    const update = () => {
      const next = window.location.pathname + window.location.search
      navigating.current = next.split('?')[0] !== location.split('?')[0]
      setLocation(next)
    }
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [location])

  useEffect(() => {
    document.title = path === '/' ? 'ART KLY — FRESHNESS. REDEFINED. | Свежая зелень оптом' : `${drinkDetail ? products[drinkDetail.index][1] : page?.name ?? 'Страница не найдена'} | ART KLY`
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://artkly.ru${path}`)
    if (navigating.current) {
      const target = window.location.hash === '#green-wholesale' ? document.getElementById('green-wholesale') : null
      if (target) { target.scrollIntoView({ behavior: 'instant' }); target.focus({ preventScroll: true }) }
      else { window.scrollTo({ top: 0, behavior: 'instant' }); main.current?.focus({ preventScroll: true }) }
      navigating.current = false
    }
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('motion-safe:animate-[reveal_.65s_ease-out_both]')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.14 })
    main.current?.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [location, path, page, drinkDetail])

  const handleNavigation = (event: MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const anchor = (event.target as Element).closest('a[href]')
    if (!(anchor instanceof HTMLAnchorElement) || anchor.target || anchor.hasAttribute('download')) return
    const href = anchor.getAttribute('href')
    if (!href?.startsWith('/') || href.startsWith('//')) return
    const next = new URL(href, window.location.origin)
    const nextLocation = next.pathname + next.search
    const isCatalogFilter = path === '/catalog' && href.split('?')[0] === '/catalog' && !!anchor.closest('[aria-label="Категории каталога"]')
    event.preventDefault()
    if (nextLocation === location) {
      if (isCatalogFilter) return
      if (next.hash) { window.location.hash = next.hash; return }
      window.scrollTo({ top: 0, behavior: 'instant' })
      main.current?.focus({ preventScroll: true })
      return
    }
    history.pushState(null, '', href)
    navigating.current = !isCatalogFilter
    setLocation(nextLocation)
  }

  return <div className="min-h-screen bg-ink text-paper" onClick={handleNavigation}>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-lime focus:p-3 focus:text-ink">К содержанию</a>
    <Header path={path} />
    <main key={path} id="main-content" ref={main} tabIndex={-1} className="outline-none">
      {path === '/' ? <Home /> : path === '/catalog' ? <Catalog params={params} {...selection} /> : path === '/green-lab' ? <GreenLab {...selection} /> : drinkDetail ? <DrinkDetail {...drinkDetail} {...selection} /> : path === '/partners' ? <Partners {...selection} /> : path === '/about' ? <About /> : path === '/contacts' ? <Contacts key={location} {...selection} /> : <PageTitle label="404 / ART KLY" title="Страница не найдена"><Action href="/">На главную</Action></PageTitle>}
    </main>
    <Footer />
  </div>
}
