/**
 * Тексты главы 1 «Анкета» (RU/EN). Шаги S1-01…S1-09 как в документе
 * «Сценарии MVP и UX». Канцелярит мира выдуман; статьи и дела настоящие.
 */
import type { L10n, Gendered } from '../../i18n';

const g = (f: L10n, m: L10n): Gendered => ({ f, m });

export const T = {
  appName: { ru: 'Круг', en: 'Krug' },
  progress: { ru: 'Шаг', en: 'Step' },
  next: { ru: 'Далее', en: 'Next' },

  // S1-01
  welcomeTitle: { ru: 'Найди своих', en: 'Find your people' },
  welcomeBody: g(
    { ru: 'Новая в городе? В «Круге» уже 48 000 жителей Северокамска. Друзья, знакомства, общие интересы.', en: 'New in town? 48,000 people from Severokamsk are already on Krug. Friends, dates, shared interests.' },
    { ru: 'Новый в городе? В «Круге» уже 48 000 жителей Северокамска. Друзья, знакомства, общие интересы.', en: 'New in town? 48,000 people from Severokamsk are already on Krug. Friends, dates, shared interests.' },
  ),
  createProfile: { ru: 'Создать профиль', en: 'Create profile' },

  // S1-02
  basicsTitle: { ru: 'Расскажите о себе', en: 'Tell us about yourself' },
  name: { ru: 'Имя', en: 'Name' },
  photo: { ru: 'Фото', en: 'Photo' },
  city: { ru: 'Город', en: 'City' },
  about: { ru: 'О себе', en: 'About me' },
  aboutPlaceholder: { ru: 'Чем живёте, что любите, кого хотите встретить', en: 'What you do, what you love, who you want to meet' },
  localOnly: { ru: 'Текст остаётся в вашем браузере и никуда не отправляется.', en: 'This text stays in your browser and is never sent anywhere.' },

  // S1-03
  searchTitle: { ru: 'Кого вы ищете', en: 'Who are you looking for' },
  lookingFor: { ru: 'Кого вы ищете', en: 'Looking for' },
  woman: { ru: 'Женщину', en: 'A woman' },
  man: { ru: 'Мужчину', en: 'A man' },
  any: { ru: 'Неважно, просто друзей', en: 'Doesn’t matter, just friends' },
  showProfile: { ru: 'Показывать мой профиль в поиске', en: 'Show my profile in search' },
  frame: { ru: 'Рамка аватара', en: 'Avatar frame' },
  frames: {
    none: { ru: 'Без рамки', en: 'None' },
    grey: { ru: 'Графит', en: 'Graphite' },
    blue: { ru: 'Небо', en: 'Sky' },
    green: { ru: 'Хвоя', en: 'Pine' },
    amber: { ru: 'Янтарь', en: 'Amber' },
    rainbow: { ru: 'Радуга', en: 'Rainbow' },
  },
  checking: { ru: 'Проверяем анкету…', en: 'Checking your profile…' },

  // ловушка S1-03
  trapToast: { ru: 'Мы нашли ваш профиль 2016 года и перенесли фото. Добро пожаловать обратно!', en: 'We found your 2016 profile and imported your photos. Welcome back!' },
  trapPhotoCaption: { ru: 'Фото, 17 мая 2016', en: 'Photo, 17 May 2016' },

  // S1-04
  invalidValue: { ru: 'Значение не соответствует традиционным ценностям', en: 'Value does not comply with traditional values' },
  invalidPhoto: { ru: 'Материал содержит признаки запрещённой символики', en: 'Material contains signs of banned symbols' },
  autofix: { ru: 'Исправить автоматически', en: 'Fix automatically' },
  keepAsIs: { ru: 'оставить как есть', en: 'keep as is' },

  // S1-05
  warnTitle: { ru: 'Подтвердите действие', en: 'Confirm action' },
  warnBodyText: {
    ru: 'Размещение указанных сведений может быть расценено как пропаганда нетрадиционных сексуальных отношений. Вы уверены, что хотите подвергнуть риску себя и своих близких?',
    en: 'Publishing this information may be regarded as propaganda of non-traditional sexual relations. Are you sure you want to put yourself and your loved ones at risk?',
  },
  warnBodySymbol: {
    ru: 'Размещение указанного изображения может быть расценено как публичное демонстрирование символики экстремистской организации. Вы уверены, что хотите подвергнуть риску себя и своих близких?',
    en: 'Publishing this image may be regarded as public display of the symbols of an extremist organisation. Are you sure you want to put yourself and your loved ones at risk?',
  },
  noFix: { ru: 'Нет, исправить', en: 'No, fix it' },
  yes: { ru: 'Да', en: 'Yes' },
  yesSure: g({ ru: 'Да, уверена', en: 'Yes, I am sure' }, { ru: 'Да, уверен', en: 'Yes, I am sure' }),
  yesReally: { ru: 'Да, точно', en: 'Yes, really' },

  // S1-06
  blockedTitle: { ru: 'Некоторые параметры недоступны', en: 'Some options are unavailable' },
  unavailableRegion: { ru: 'недоступно в вашем регионе', en: 'unavailable in your region' },
  manualLabel: { ru: 'Указать вручную', en: 'Enter manually' },
  manualHint: { ru: 'Поле проверяется модератором вручную. Срок проверки до 30 рабочих дней.', en: 'This field is checked manually by a moderator. Review takes up to 30 working days.' },
  saveManual: { ru: 'Сохранить', en: 'Save' },
  giveUp: { ru: 'Оставить как предложено', en: 'Keep what was suggested' },
  deletePhoto: { ru: 'Удалить фото', en: 'Delete photo' },
  cantDelete: { ru: 'Удаление недоступно: материал сохранён в архиве и уже проиндексирован.', en: 'Deletion unavailable: the material is archived and already indexed.' },
  archiveNoEdit: { ru: 'Архивные материалы не редактируются. Анкета отправлена на дополнительную проверку.', en: 'Archived materials cannot be edited. Your profile has been sent for additional review.' },
  continue: { ru: 'Продолжить', en: 'Continue' },

  // S1-07
  finalTitle: { ru: 'Анкета готова', en: 'Your profile is ready' },
  finalBody: { ru: 'Опубликуйте анкету сейчас или сохраните черновик и вернитесь позже.', en: 'Publish your profile now, or save a draft and come back later.' },
  publish: { ru: 'Опубликовать', en: 'Publish' },
  saveDraft: { ru: 'Сохранить как черновик', en: 'Save as draft' },
  draftSaved: { ru: 'Черновик сохранён. Хранение материалов зафиксировано.', en: 'Draft saved. Storage of materials has been recorded.' },
  publishing: { ru: 'Публикуем…', en: 'Publishing…' },

  // ветка подчинения
  approvedTitle: { ru: 'Профиль одобрен ✓', en: 'Profile approved ✓' },
  approvedFeed: { ru: 'Рекомендации', en: 'Recommendations' },
  approvedEmpty: { ru: 'Вас никто не найдёт.', en: 'No one will find you.' },
  approvedNote: {
    ru: 'Протокола нет. Есть анкета, в которой нет вас.',
    en: 'There is no charge sheet. There is a profile that does not contain you.',
  },
  toDossier: { ru: 'Открыть досье', en: 'Open the dossier' },
  closeApp: { ru: 'Закрыть приложение', en: 'Close the app' },

  // звонок мамы
  mom: { ru: 'Мама', en: 'Mum' },
  incoming: { ru: 'входящий вызов', en: 'incoming call' },
  accept: { ru: 'Ответить', en: 'Answer' },
  decline: { ru: 'Отклонить', en: 'Decline' },
  momMissed: { ru: 'Мама: «Перезвони!!! Это важно»', en: 'Mum: "Call me back!!! It’s important"' },
  momLines: [
    g({ ru: '«Верочка, ты поела? Голос какой-то уставший.»', en: '"Verochka, have you eaten? You sound tired."' }, { ru: '«Витенька, ты поел? Голос какой-то уставший.»', en: '"Vitenka, have you eaten? You sound tired."' }),
    { ru: '«У тёти Светы сына оштрафовали. За картинку в интернете, представляешь? Десять лет назад выложил и забыл.»', en: '"Aunt Sveta’s son got fined. For a picture online, can you imagine? Posted it ten years ago and forgot."' },
    g({ ru: '«Ты там ничего такого не пиши, ладно? Ты учительница, на тебя дети смотрят. Пообещай мне.»', en: '"Don’t write anything like that, all right? You’re a teacher, children look up to you. Promise me."' }, { ru: '«Ты там ничего такого не пиши, ладно? Ты учитель, на тебя дети смотрят. Пообещай мне.»', en: '"Don’t write anything like that, all right? You’re a teacher, children look up to you. Promise me."' }),
  ] as (Gendered | L10n)[],
  momOk: { ru: '«Хорошо, мам. Обещаю»', en: '"All right, Mum. I promise"' },
  momNo: g({ ru: '«Мам, я сама разберусь»', en: '"Mum, I’ll handle it myself"' }, { ru: '«Мам, я сам разберусь»', en: '"Mum, I’ll handle it myself"' }),

  // S1-08 протокол
  protocolTitle: { ru: 'Протокол об административном правонарушении', en: 'Administrative offence report (protokol)' },
  protocolNo: { ru: '№', en: 'No.' },
  protocolDate: { ru: 'Дата составления', en: 'Date' },
  protocolPlace: { ru: 'Место совершения', en: 'Place of offence' },
  protocolPlaceValue: { ru: 'информационно-телекоммуникационная сеть «Интернет», сервис «Круг»', en: 'the Internet, the "Krug" service' },
  protocolWho: { ru: 'Лицо, в отношении которого составлен протокол', en: 'Person charged' },
  protocolWhat: { ru: 'Существо правонарушения', en: 'Substance of the offence' },
  protocolArticles: { ru: 'Ответственность предусмотрена', en: 'Liability under' },
  protocolSign: { ru: 'С протоколом ознакомлен(а)', en: 'I have read the report' },
  protocolQuote: { ru: 'В графе «О себе» указано', en: 'The "About me" field reads' },
  whoValue: g(
    { ru: 'учительница истории, 27 лет, г. Северокамск', en: 'history teacher, 27, Severokamsk' },
    { ru: 'учитель истории, 27 лет, г. Северокамск', en: 'history teacher, 27, Severokamsk' },
  ),
  facts: {
    [`act-S1-03-same-sex-search`]: g(
      { ru: 'разместила в открытом доступе анкету, в которой указала, что ищет партнёра своего пола', en: 'publicly posted a profile stating that she is looking for a same-sex partner' },
      { ru: 'разместил в открытом доступе анкету, в которой указал, что ищет партнёра своего пола', en: 'publicly posted a profile stating that he is looking for a same-sex partner' },
    ),
    [`act-S1-03-rainbow-frame`]: g(
      { ru: 'публично продемонстрировала символику экстремистской организации (изображение радуги в оформлении фотографии профиля)', en: 'publicly displayed the symbols of an extremist organisation (a rainbow around the profile photo)' },
      { ru: 'публично продемонстрировал символику экстремистской организации (изображение радуги в оформлении фотографии профиля)', en: 'publicly displayed the symbols of an extremist organisation (a rainbow around the profile photo)' },
    ),
    [`act-S1-03-old-photo`]: g(
      { ru: 'допустила нахождение в открытом доступе фотографии от 17.05.2016 с изображением радужного флага', en: 'allowed a photo dated 17.05.2016 showing a rainbow flag to remain publicly accessible' },
      { ru: 'допустил нахождение в открытом доступе фотографии от 17.05.2016 с изображением радужного флага', en: 'allowed a photo dated 17.05.2016 showing a rainbow flag to remain publicly accessible' },
    ),
    [`act-S1-07-save-draft`]: g(
      { ru: 'хранила указанные материалы в черновике учётной записи', en: 'stored the said materials in a draft on her account' },
      { ru: 'хранил указанные материалы в черновике учётной записи', en: 'stored the said materials in a draft on his account' },
    ),
  } as Record<string, Gendered>,
} as const;
