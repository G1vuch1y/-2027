export type ChapterId = 'intro' | 'greeting' | 'letter' | 'wishes' | 'finale';

export type OrnamentType = 'snowflake' | 'star' | 'sprig' | 'bell' | 'crescent' | 'compass';

export interface WishCardData {
  id: string;
  indexLabel: string;
  frontTitle: string;
  frontHint: string;
  backTitle: string;
  backMessage: string;
  ornament: OrnamentType;
  image: string;
}

export const MEDIA_ASSETS = {
  coverCabin: '/src/assets/images/dad_cover_cabin_1798647696927.jpg',
  heroFireplace: '/src/assets/images/dad_hero_fireplace_1798647699160.jpg',
  wishWatch: '/src/assets/images/dad_wish_watch_1798647699135.jpg',
  wishCoffee: '/src/assets/images/dad_wish_coffee_1798647698169.jpg',
  wishJoy: '/src/assets/images/wish_joy_ornaments_1798643611432.jpg',
  wishRoad: '/src/assets/images/dad_wish_road_1798647699181.jpg',
  wishPine: '/src/assets/images/wish_health_winter_1798643610698.jpg',
  wishBell: '/src/assets/images/wish_dream_bell_1798643611610.jpg',
  starrySky: '/src/assets/images/dad_starry_peaks_1798647698978.jpg',
} as const;

export const PROMISES = [
  {
    index: '01',
    title: 'Сильный характер',
    text: 'Пусть 2027-й ценит твоё спокойствие, уважает твоё время и чаще говорит: «Отлично сделано, можно и передохнуть».',
  },
  {
    index: '02',
    title: 'Договор на год',
    text: 'Обещаю чаще звонить без повода, не теряться на неделю и реже спорить с тем, кто всё равно оказывается прав.',
  },
  {
    index: '03',
    title: 'Зелёный свет',
    text: 'Пусть дороги будут ровными, кофе крепким и горячим, а свободного времени для себя — куда больше, чем дел.',
  },
] as const;

export const LETTER_PARAGRAPHS = [
  'В последний вечер года так хочется пожать тебе руку по-настоящему крепко и сказать то, что обычно прячется за коротким «да всё нормально»: я тобой очень горжусь.',
  'Спасибо за твою выдержку, за чувство юмора, которое спасает в любой ситуации, и за то, что рядом с тобой всегда знаешь — выход найдётся. Даже когда я упрямлюсь и пытаюсь всё сделать по-своему, я всё равно помню каждый твой совет (и да, признаюсь: в 9 случаях из 10 ты оказывался прав!).',
  'Пусть в 2027-м тебе не придётся тащить всё на своих плечах. Пусть будет больше тихих утр без будильника, крутых поездок, любимых дел и поводов просто улыбнуться.',
] as const;

export const LETTER_POEM = [
  'Пусть в новом доме будет тихий свет,',
  'В душе — покой, а за плечами — сила.',
  'Пусть будет меньше суетливых бед,',
  'И жизнь приносит только то, что мило.',
  '',
  'Пусть верным остаётся каждый шаг,',
  'Сбываются большие твои планы.',
  'А рядом будет верный твой маяк —',
  'Тепло семьи, где ждут тебя всегда мы.',
] as const;

export const WISH_CARDS: WishCardData[] = [
  {
    id: 'health',
    indexLabel: '01 · Прогноз',
    frontTitle: 'Железного здоровья',
    frontHint: 'Нажми, чтобы открыть',
    backTitle: 'Запас прочности',
    backMessage:
      'Официальный техосмотр на 2027-й: двигатель работает ровно, заряд на максимуме, спина не напоминает о погоде, а энергии хватает и на дела, и на отдых.',
    ornament: 'snowflake',
    image: MEDIA_ASSETS.wishWatch,
  },
  {
    id: 'cozy',
    indexLabel: '02 · Утро',
    frontTitle: 'Крепкого кофе',
    frontHint: 'Нажми, чтобы открыть',
    backTitle: 'Без спешки',
    backMessage:
      'Пусть в новом году будет больше спокойных утр — с горячим кофе, тишиной за окном и чётким ощущением, что никуда не нужно бежать.',
    ornament: 'sprig',
    image: MEDIA_ASSETS.wishCoffee,
  },
  {
    id: 'joy',
    indexLabel: '03 · Талон',
    frontTitle: 'Новогодний сертификат',
    frontHint: 'Нажми, чтобы открыть',
    backTitle: 'Без срока годности',
    backMessage:
      'Официальный купон на 2027 год: обменивается на мою помощь в любом деле, хороший ужин, прогулку и долгий разговор по душам. Действует с первого звонка!',
    ornament: 'star',
    image: MEDIA_ASSETS.wishJoy,
  },
  {
    id: 'travel',
    indexLabel: '04 · Дорога',
    frontTitle: 'Новых маршрутов',
    frontHint: 'Нажми, чтобы открыть',
    backTitle: 'Свободных горизонтов',
    backMessage:
      'Пусть зелёный свет горит на всех перекрёстках — и на трассе, и в делах. Красивых рассветов, удачных поездок и видов, от которых захватывает дух.',
    ornament: 'compass',
    image: MEDIA_ASSETS.wishRoad,
  },
  {
    id: 'warmth',
    indexLabel: '05 · Стих',
    frontTitle: 'Стальных нервов',
    frontHint: 'Нажми, чтобы открыть',
    backTitle: 'О главном',
    backMessage:
      'Пусть каждый день несёт успех,\nНе гаснет в доме светлый вечер,\nПусть чаще слышен добрый смех,\nИ будут радостными встречи.',
    ornament: 'crescent',
    image: MEDIA_ASSETS.wishPine,
  },
  {
    id: 'dream',
    indexLabel: '06 · Главное',
    frontTitle: 'Большой цели',
    frontHint: 'Нажми, чтобы открыть',
    backTitle: 'Под бой курантов',
    backMessage:
      'Загадай сегодня по-крупному — так, чтобы самому стало интересно. Ты заслужил год, в котором всё складывается легко и красиво!',
    ornament: 'bell',
    image: MEDIA_ASSETS.wishBell,
  },
];

export const CHAPTER_NAV: Array<{ id: Exclude<ChapterId, 'intro'>; label: string }> = [
  { id: 'greeting', label: 'Открытка' },
  { id: 'letter', label: 'Письмо' },
  { id: 'wishes', label: 'Пожелания' },
  { id: 'finale', label: 'Салют' },
];
