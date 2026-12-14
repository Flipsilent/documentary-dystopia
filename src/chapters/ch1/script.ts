/**
 * Глава 1 «Анкета»: сцены визуальной новеллы вокруг телефона.
 * Персонажи вымышленные; то, что с героем случится в «Круге», взято из реальных дел (см. Досье).
 */
import type { Gendered, L10n } from '../../i18n';
import type { Script } from '../../story/types';

const g = (f: L10n, m: L10n): Gendered => ({ f, m });

export const CH1_SCRIPT: Script = {
  // Сцена 1. Подъезд
  stair: {
    id: 'stair',
    bg: 'stairwell',
    beats: [
      { text: { ru: 'Северокамск, ноябрь. Темнеет в четыре, и к половине седьмого город давно живёт ночью.', en: 'Severokamsk, November. It gets dark at four, and by half past six the city has long been living at night.' } },
      {
        text: g(
          { ru: 'У подъезда третий год раскопана теплотрасса. Яму огородили лентой и забыли. Вера обходит её, не глядя: за месяц ноги выучили дорогу.', en: 'Outside the entrance, the heating pipe has been dug up for three years. Someone taped off the pit and forgot it. Vera walks around it without looking: in a month her feet have learned the way.' },
          { ru: 'У подъезда третий год раскопана теплотрасса. Яму огородили лентой и забыли. Виктор обходит её, не глядя: за месяц ноги выучили дорогу.', en: 'Outside the entrance, the heating pipe has been dug up for three years. Someone taped off the pit and forgot it. Viktor walks around it without looking: in a month his feet have learned the way.' },
        ),
      },
    ],
    next: 'stair-neighbour',
  },
  'stair-neighbour': {
    id: 'stair-neighbour',
    bg: 'stairwell',
    cast: [{ id: 'neighbour', pos: 'right' }],
    beats: [
      { who: 'neighbour', text: { ru: '«Опять поздно, учительница? Всё работаете, работаете. А личная жизнь когда?»', en: '"Late again, teacher? Work, work, work. And when’s the personal life?"' } },
      { text: { ru: 'Зинаида Петровна держит на руках кота и знает про подъезд всё. Кто во сколько пришёл, к кому ходят, у кого гости говорят слишком громко.', en: 'Zinaida Petrovna holds her cat and knows everything about the building. Who came home when, who has visitors, whose guests talk too loudly.' } },
    ],
    choices: [
      { text: { ru: '«Работа такая, Зинаида Петровна»', en: '"It’s that kind of job, Zinaida Petrovna"' }, next: 'stair-bye' },
      { text: { ru: '«Личная жизнь по расписанию. После тетрадей»', en: '"Personal life is scheduled. After the marking"' }, next: 'stair-bye' },
    ],
  },
  'stair-bye': {
    id: 'stair-bye',
    bg: 'stairwell',
    cast: [{ id: 'neighbour', pos: 'right' }],
    beats: [{ who: 'neighbour', text: { ru: '«Ну-ну. Кот вон тоже всё один. Смотрите, не засидитесь.»', en: '"Well, well. The cat’s on his own too. Don’t leave it too late."' } }],
    next: 'kitchen',
  },

  // Сцена 2. Кухня, звонок Лёши
  kitchen: {
    id: 'kitchen',
    bg: 'kitchen',
    beats: [
      { text: { ru: 'Квартира съёмная: чужой сервант, чужие обои, свой чайник. За окном ТЭЦ выдыхает в небо ровный белый столб.', en: 'A rented flat: someone else’s cabinet, someone else’s wallpaper, your own kettle. Outside, the power plant breathes a steady white column into the sky.' } },
      { text: { ru: 'В 21:47 звонит Лёша. Он в Тбилиси с весны 2022-го и звонит по вторникам, как будто они всё ещё живут в одном городе.', en: 'At 21:47 Lyosha calls. He has been in Tbilisi since spring 2022 and calls on Tuesdays, as if they still lived in the same city.' } },
    ],
    next: 'kitchen-call',
  },
  'kitchen-call': {
    id: 'kitchen-call',
    bg: 'kitchen',
    cast: [{ id: 'lesha', pos: 'right', framed: true }],
    beats: [
      { who: 'lesha', text: g({ ru: '«Ну что, нашла там кого-нибудь, в своём Северокамске?»', en: '"So, found anyone yet in your Severokamsk?"' }, { ru: '«Ну что, нашёл там кого-нибудь, в своём Северокамске?»', en: '"So, found anyone yet in your Severokamsk?"' }) },
      { who: 'hero', text: { ru: '«Месяц тут. Из знакомых завуч и кот соседки.»', en: '"I’ve been here a month. I know the deputy head and the neighbour’s cat."' } },
      {
        who: 'lesha',
        text: g(
          { ru: '«А та, с методобъединения? Ты про неё весь прошлый вторник рассказывала.»', en: '"And the one from the teachers’ meeting? You talked about her all last Tuesday."' },
          { ru: '«А тот, с методобъединения? Ты про него весь прошлый вторник рассказывал.»', en: '"And the one from the teachers’ meeting? You talked about him all last Tuesday."' },
        ),
      },
      {
        text: g(
          { ru: 'Аня, учительница музыки из лицея. Они проговорили весь перерыв и ни разу не посмотрели на часы.', en: 'Anya, the music teacher from the lyceum. They talked through the whole break and never once looked at the clock.' },
          { ru: 'Артём, учитель физики из лицея. Они проговорили весь перерыв и ни разу не посмотрели на часы.', en: 'Artyom, the physics teacher from the lyceum. They talked through the whole break and never once looked at the clock.' },
        ),
      },
      { who: 'lesha', text: { ru: '«Заведи анкету в „Круге“, там весь город. Только пиши честно, без этого „ищу друзей“. Хватит прятаться.»', en: '"Make a profile on Krug, the whole city’s there. Just be honest, none of that ‘looking for friends’. Stop hiding."' } },
    ],
    choices: [
      { text: { ru: 'Взять телефон', en: 'Pick up the phone' }, next: 'exit:phone' },
      { text: { ru: '«Тут не Москва, Лёш»', en: '"This isn’t Moscow, Lyosha"' }, next: 'kitchen-push' },
    ],
  },
  'kitchen-push': {
    id: 'kitchen-push',
    bg: 'kitchen',
    cast: [{ id: 'lesha', pos: 'right', framed: true }],
    beats: [
      { who: 'lesha', text: { ru: '«Тут тоже люди. Ладно, не дави на себя. Просто посмотри, кто там есть.»', en: '"There are people there too. Fine, don’t push yourself. Just look at who’s on it."' } },
      { text: { ru: 'Связь подвисает, Лёша замирает на полуслове и пропадает. Телефон лежит экраном вверх. Уведомление «Круга» светится уже минуту.', en: 'The connection freezes, Lyosha stops mid-word and drops out. The phone lies face up. A Krug notification has been glowing for a minute.' } },
    ],
    choices: [
      { text: { ru: 'Открыть «Круг»', en: 'Open Krug' }, next: 'exit:phone' },
      { text: { ru: 'Перевернуть телефон экраном вниз', en: 'Turn the phone face down' }, next: 'kitchen-facedown', silence: 1 },
    ],
  },
  'kitchen-facedown': {
    id: 'kitchen-facedown',
    bg: 'kitchen',
    beats: [
      { text: { ru: 'Чайник щёлкает и затихает. Через минуту телефон вибрирует сквозь стол.', en: 'The kettle clicks and falls quiet. A minute later the phone buzzes through the table.' } },
      { who: 'krug', text: { ru: 'Мы нашли ваш профиль 2016 года и бережно восстановили фото. Осталось заполнить пару полей! 💛', en: 'We found your 2016 profile and carefully restored your photos. Just a couple of fields left! 💛' } },
    ],
    next: 'exit:phone',
  },

  // Фон под телефоном (реплик не видно, сцена приглушена)
  phone: { id: 'phone', bg: 'kitchen', beats: [{ text: { ru: '', en: '' } }] },

  // После телефона: герой не уступил
  night: {
    id: 'night',
    bg: 'kitchen-night',
    beats: [
      { text: g({ ru: 'Анкета ушла. Вера долго лежит и смотрит в потолок. Аня пока не ответила, но, может, ещё просто не видела.', en: 'The profile is out. Vera lies awake staring at the ceiling. Anya hasn’t replied yet, but maybe she just hasn’t seen it.' }, { ru: 'Анкета ушла. Виктор долго лежит и смотрит в потолок. Артём пока не ответил, но, может, ещё просто не видел.', en: 'The profile is out. Viktor lies awake staring at the ceiling. Artyom hasn’t replied yet, but maybe he just hasn’t seen it.' }) },
      { text: { ru: 'В 02:14 телефон вибрирует. Это не «Круг».', en: 'At 02:14 the phone buzzes. It isn’t Krug.' } },
      { who: 'gosokno', text: { ru: 'Вам направлен протокол об административном правонарушении. Ознакомьтесь в течение 10 дней. Хорошего дня!', en: 'An administrative offence report has been issued to you. Please read it within 10 days. Have a nice day!' } },
    ],
    choices: [{ text: { ru: 'Открыть протокол', en: 'Open the report' }, next: 'exit:protocol' }],
  },

  // После телефона: герой уступил
  'night-empty': {
    id: 'night-empty',
    bg: 'kitchen-night',
    beats: [
      { text: { ru: 'Профиль одобрен. Лента рекомендаций пустая. В строке «Кого ищу» стоит то, чего никто не искал.', en: 'Profile approved. The recommendations feed is empty. The “Looking for” line says something no one was looking for.' } },
      { who: 'lesha', text: g({ ru: '«Ну что? Написала ей?»', en: '"So? Did you message her?"' }, { ru: '«Ну что? Написал ему?»', en: '"So? Did you message him?"' }) },
      { who: 'hero', text: { ru: '«Никого там нет, Лёш.»', en: '"There’s no one there, Lyosha."' } },
      { text: { ru: 'Протокола не будет. Будет тишина. К ней быстро привыкаешь, как к яме у подъезда.', en: 'There will be no charge sheet. There will be silence. You get used to it quickly, like the pit outside the entrance.' } },
    ],
    choices: [{ text: { ru: 'Выйти из истории', en: 'Step out of the story' }, next: 'exit:dossier' }],
  },
};
