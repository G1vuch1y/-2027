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
  image?: string;
}

export const MEDIA_ASSETS = {
  coverWindow: '/src/assets/images/winter_window_cover_1798641993111.jpg',
  festiveTree: '/src/assets/images/festive_tree_fireplace_1798641994508.jpg',
  wishHealth: '/src/assets/images/wish_health_winter_1798643610698.jpg',
  wishTea: '/src/assets/images/wish_tea_cozy_1798641994442.jpg',
  wishJoy: '/src/assets/images/wish_joy_ornaments_1798643611432.jpg',
  wishTravel: '/src/assets/images/wish_travel_horizon_1798643611212.jpg',
  wishCandles: '/src/assets/images/wish_candles_gold_1798641994286.jpg',
  wishDream: '/src/assets/images/wish_dream_bell_1798643611610.jpg',
  starrySky: '/src/assets/images/wish_starry_sky_1798641996176.jpg',
} as const;

export const PROMISES = [
  {
    index: '01',
    title: 'Тёплое правило',
    text: 'Пусть кофе в этом году пьётся горячим, а не остывшим. Вечера будут длинными, а поводов хмуриться не найдётся вообще.',
  },
  {
    index: '02',
    title: 'Маленький заговор',
    text: 'Пусть рядом всегда будет человек, который скажет «мама, не волнуйся, я всё решу» — и правда решит.',
  },
  {
    index: '03',
    title: 'Безлимит на чудеса',
    text: 'В 2027-м официально открываем запас красивых поездок, добрых новостей и твоих любимых «вот это да!».',
  },
] as const;

export const LETTER_PARAGRAPHS = [
  'В последний вечер года всегда хочется замедлиться, выключить лишний шум и просто сказать тебе то, что в суете мы иногда забываем произносить вслух: я тебя очень люблю.',
  'Спасибо за твоё терпение, за умение одним звонком навести порядок даже в самом сложном дне и за то, что дома у тебя всегда пахнет уютом и безопасностью. Честно обещаю в новом году реже пропадать, вовремя надевать шапку и отвечать на сообщения быстрее, чем через три дня — ну, хотя бы через пару часов!',
  'Мне очень хочется, чтобы в 2027-м ты чаще думала не только о нас, но и о себе: позволяла себе лишний час тишины, красивое платье просто так и путешествие, которое давно откладывала.',
] as const;

export const LETTER_POEM = [
  'Пусть за окном кружится тихий снег,',
  'А в доме пахнет хвоей и покоем.',
  'Пусть будет лёгким этот новый бег,',
  'И счастье ходит рядышком с тобою.',
  '',
  'Пусть каждый вечер дарит добрый свет,',
  'Сбываются заветные желанья.',
  'И пусть не гаснет через сотню лет',
  'Твоё тепло и тихое сиянье.',
] as const;

export const WISH_CARDS: WishCardData[] = [
  {
    id: 'health',
    indexLabel: '01 · Прогноз',
    frontTitle: 'Здоровья и лёгкости',
    frontHint: 'Нажми, чтобы открыть',
    backTitle: 'Официальный прогноз',
    backMessage:
      'Усталость в 2027-м отменяется! Батарейка держит заряд до самой ночи, сон крепкий, спина не ноет, а слово «надо» всё чаще само собой превращается в «я так хочу».',
    ornament: 'snowflake',
    image: MEDIA_ASSETS.wishHealth,
  },
  {
    id: 'cozy',
    indexLabel: '02 · Стих',
    frontTitle: 'Уютных вечеров',
    frontHint: 'Нажми, чтобы открыть',
    backTitle: 'О тепле',
    backMessage:
      'Пусть чай не стынет в чашке по утрам,\nИ мягкий плед прогонит все тревоги.\nПусть будет мир и тишина в домах,\nА за окном — лишь светлые дороги.',
    ornament: 'sprig',
    image: MEDIA_ASSETS.wishTea,
  },
  {
    id: 'joy',
    indexLabel: '03 · Подарок',
    frontTitle: 'Новогодний талон',
    frontHint: 'Нажми, чтобы открыть',
    backTitle: 'Без срока годности',
    backMessage:
      'Сертификат на 365 дней заботы: обменивается на мою помощь, вкусный ужин, прогулку без телефона и самое крепкое объятие по первому звонку.',
    ornament: 'star',
    image: MEDIA_ASSETS.wishJoy,
  },
  {
    id: 'travel',
    indexLabel: '04 · Мечты',
    frontTitle: 'Новых горизонтов',
    frontHint: 'Нажми, чтобы открыть',
    backTitle: 'Ярких дорог',
    backMessage:
      'Пусть в твоей жизни станет больше моря, красивых улочек, рассветов в новых местах и фотографий, на которых ты сияешь так, что завидует солнце.',
    ornament: 'compass',
    image: MEDIA_ASSETS.wishTravel,
  },
  {
    id: 'warmth',
    indexLabel: '05 · С улыбкой',
    frontTitle: 'Мира на душе',
    frontHint: 'Нажми, чтобы открыть',
    backTitle: 'Дзен-спокойствие',
    backMessage:
      'Желаю такого спокойствия, чтобы даже если я вдруг забуду перезвонить или поставлю кружку не туда — ты просто улыбнулась и знала: всё точно хорошо!',
    ornament: 'crescent',
    image: MEDIA_ASSETS.wishCandles,
  },
  {
    id: 'dream',
    indexLabel: '06 · Главное',
    frontTitle: 'Заветной мечты',
    frontHint: 'Нажми, чтобы открыть',
    backTitle: 'Под бой курантов',
    backMessage:
      'Не скромничай сегодня ночью: загадай не только за всех, но и лично для себя. Пусть самое сокровенное желание найдёт короткую дорогу и сбудется первым.',
    ornament: 'bell',
    image: MEDIA_ASSETS.wishDream,
  },
];

export const CHAPTER_NAV: Array<{ id: Exclude<ChapterId, 'intro'>; label: string }> = [
  { id: 'greeting', label: 'Открытка' },
  { id: 'letter', label: 'Письмо' },
  { id: 'wishes', label: 'Пожелания' },
  { id: 'finale', label: 'Салют' },
];
