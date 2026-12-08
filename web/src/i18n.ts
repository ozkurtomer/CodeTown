export type Lang = 'en' | 'tr'

export const strings = {
  en: {
    eyebrow: 'YOUR CODE HAS AN ADDRESS',
    pickCity: 'Choose a city',
    upload: 'Load city.json',
    buildings: (n: number) => `${n} buildings`,
    sceneLabel: 'Code city',
    noWebgl: 'The 3D view needs WebGL support.',
    hint: 'Drag: rotate · Scroll: zoom · Click: select',
    inspector: 'BUILDING INSPECTOR',
    lines: 'Lines',
    methods: 'Methods',
    complexity: 'Complexity (max)',
    sourceFile: 'Source file',
    welcome: 'Welcome to the neighborhood.',
    welcomeHint: 'Click a building to inspect the class behind it.',
    source: 'Source',
    legendHeight: 'Height: line count of the class (square-root scale).',
    legendColor: 'Color: complexity of its most complex method.',
    legendScale: 'Green: 1–5 · Yellow: 6–10 · Red: 11+',
    legendGrey: 'Grey: no measurable methods.',
    loading: 'Loading city…',
    badFormat: 'This city data format is not supported.',
    notFound: 'Could not read city.json. Check the public folder.',
    loadFailed: 'Could not load the data.',
    fileFailed: 'Could not read the file.',
    switchLang: 'TR',
  },
  tr: {
    eyebrow: 'KODUNUN BİR ADRESİ VAR',
    pickCity: 'Şehir seç',
    upload: 'city.json yükle',
    buildings: (n: number) => `${n} bina`,
    sceneLabel: 'Kod şehri',
    noWebgl: '3D görünüm için WebGL desteği gerekiyor.',
    hint: 'Sürükle: döndür · Tekerlek: yakınlaş · Bina: seç',
    inspector: 'BİNA İNCELEMESİ',
    lines: 'Satır sayısı',
    methods: 'Metot sayısı',
    complexity: 'Karmaşıklık (maks.)',
    sourceFile: 'Kaynak dosya',
    welcome: 'Mahallene hoş geldin.',
    welcomeHint: 'Bir binaya tıklayarak sınıfın ölçümlerini incele.',
    source: 'Kaynak',
    legendHeight: 'Yükseklik: sınıfın satır sayısı (karekök ölçekli).',
    legendColor: 'Renk: en karmaşık metodun değeri.',
    legendScale: 'Yeşil: 1–5 · Sarı: 6–10 · Kırmızı: 11+',
    legendGrey: 'Gri: ölçülebilen metot yok.',
    loading: 'Şehir yükleniyor…',
    badFormat: 'Şehir verisinin biçimi desteklenmiyor.',
    notFound: 'city.json okunamadı. public klasörünü kontrol et.',
    loadFailed: 'Veri yüklenemedi.',
    fileFailed: 'Dosya okunamadı.',
    switchLang: 'EN',
  },
} as const

export type ErrorKey = 'badFormat' | 'notFound' | 'loadFailed' | 'fileFailed'

export function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'tr' || fromUrl === 'en') {
    return fromUrl
  }
  const saved = window.localStorage.getItem('codetown-lang')
  return saved === 'tr' ? 'tr' : 'en'
}
