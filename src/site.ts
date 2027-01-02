export const siteOrigin = 'https://artkly.ru'

export const navigation = [
  { path: '/', name: 'HOME' },
  { path: '/fresh-greens', name: 'FRESH GREENS' },
  { path: '/green-lab', name: 'GREEN LAB' },
  { path: '/contract-growing', name: 'CONTRACT GROWING' },
  { path: '/catalog', name: 'CATALOG' },
  { path: '/partners', name: 'PARTNERS' },
  { path: '/about', name: 'ABOUT' },
  { path: '/contacts', name: 'CONTACTS' },
]

type PageMetadata = { title: string; description: string; image: string; imageAlt: string }
export const pageMetadata: Record<string, PageMetadata> = {
  '/': { title: 'ART KLY — FRESHNESS. REDEFINED. | B2B', description: 'Свежая зелень, напитки GREEN LAB и контрактное выращивание для ритейла, HoReCa и производителей продуктов питания.', image: 'hero', imageAlt: 'Макрофотография зелёного листа с каплями воды' },
  '/fresh-greens': { title: 'Свежая зелень и микрозелень для бизнеса | ART KLY', description: 'Микрозелень, пряные травы и листовые салаты для ритейла, ресторанов и пищевого производства. Ассортимент, тестовые партии и оптовый запрос.', image: 'category-0', imageAlt: 'Свежая микрозелень крупным планом' },
  '/green-lab': { title: 'GREEN LAB — зелёные напитки для бизнеса | ART KLY', description: 'Концепты GREEN SHOT, GREEN JUICE и GREEN SMOOTHIE. Оптовый запрос и разработка напитков под задачи бизнеса.', image: 'green-lab', imageAlt: 'Концепция линейки бутылок ART KLY GREEN LAB' },
  '/contract-growing': { title: 'Контрактное выращивание зелени | ART KLY', description: 'Оценка возможности выращивания, тестовая партия и согласование регулярных поставок зелени под потребности бизнеса.', image: 'contract-growing', imageAlt: 'Иллюстрация технологичного выращивания микрозелени' },
  '/catalog': { title: 'B2B-каталог зелени и напитков | ART KLY', description: 'Свежая зелень, микрозелень и концепты напитков GREEN LAB. Поиск, фильтры и выбор нескольких позиций для общего оптового запроса.', image: 'pack', imageAlt: 'Концепция упаковки свежей зелени ART KLY' },
  '/partners': { title: 'Сотрудничество с ART KLY | Ритейл, HoReCa и производство', description: 'Предложения для магазинов, ресторанов, производителей и дистрибьюторов: индивидуальный ассортимент, пилотные партии и контрактное выращивание.', image: 'pack', imageAlt: 'Концепция продуктовой линейки ART KLY для розницы' },
  '/about': { title: 'О бренде ART KLY | Свежие продукты для бизнеса', description: 'Технологичный подход к свежей зелени, разработке продуктов GREEN LAB и выращиванию под запрос партнёров.', image: 'hero', imageAlt: 'Текстура свежего зелёного листа ART KLY' },
  '/contacts': { title: 'Контакты и формы B2B-запросов | ART KLY', description: 'Подготовьте оптовый запрос, обращение о сотрудничестве или запрос на контрактное выращивание и разработку продукта.', image: 'hero', imageAlt: 'Макрофотография свежей зелени ART KLY' },
  '/green-lab/green-shot': { title: 'GREEN SHOT 60 мл — концепт | ART KLY GREEN LAB', description: 'Концепт компактного зелёного напитка с витграссом, яблоком и лимоном. Состав предварительный.', image: 'product-12', imageAlt: 'Концепция упаковки GREEN SHOT' },
  '/green-lab/green-juice': { title: 'GREEN JUICE 250 мл — концепт | ART KLY GREEN LAB', description: 'Концепт зелёного напитка с яблоком, огурцом, шпинатом и микрозеленью. Состав предварительный.', image: 'product-13', imageAlt: 'Концепция упаковки GREEN JUICE' },
  '/green-lab/green-smoothie': { title: 'GREEN SMOOTHIE 300 мл — концепт | ART KLY GREEN LAB', description: 'Концепт напитка с яблоком, грушей, шпинатом, микрозеленью и лимоном. Состав предварительный.', image: 'product-14', imageAlt: 'Концепция упаковки GREEN SMOOTHIE' },
}

export function getPageMetadata(path: string) {
  const exists = Object.hasOwn(pageMetadata, path)
  const metadata = exists ? pageMetadata[path] : { ...pageMetadata['/'], title: 'Страница не найдена | ART KLY', description: 'Эта страница недоступна. Вернитесь на главную ART KLY.' }
  const canonical = `${siteOrigin}${path}`
  return {
    title: metadata.title,
    canonical,
    meta: {
      description: metadata.description,
      'og:title': metadata.title,
      'og:description': metadata.description,
      'og:image': `${siteOrigin}/artkly/${metadata.image}.webp`,
      'og:image:alt': metadata.imageAlt,
      'og:url': canonical,
      'og:type': 'website',
      'og:locale': 'ru_RU',
      'og:site_name': 'ART KLY',
      ...(!exists ? { robots: 'noindex' } : {}),
    },
  }
}
