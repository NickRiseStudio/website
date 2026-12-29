/**
 * NICK RISE STUDIO — config.js (тексты и данные сайта).
 * Тексты — обычные строки; исключение: hero.subtitle (на телефоне короче).
 * FAQ_PROMO_RU/EN — общий промо-блок со скидкой, добавляется в конец ответов FAQ.
 * CONTACT_EMAIL — адрес для кнопки «Написать на Email» (index.html, секция и
 * модалка контактов). Ссылку под устройство собирает js/i18n.js →
 * syncContactEmailLinks.
 */

const CONTACT_EMAIL = 'nickrisemusic@gmail.com';

const FAQ_PROMO_RU = '<div class="mt-4 p-3.5 sm:p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200/90 text-sm flex items-start sm:items-center gap-3"><svg class="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5 sm:mt-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V6a2 2 0 10-2 2h2zm0 13C10.832 21 2 20 2 15V8a2 2 0 012-2h16a2 2 0 012 2v7c0 5-8.832 6-10 6z"/></svg><span>Вижу вам интересно сотрудничество со мной! Напишите мне в Телеграм <button type="button" class="faq-promo-code" data-copy-promo title="Скопировать промокод">«NRSDiscount»</button> и получите скидку на первый заказ в размере <strong class="text-amber-400 font-bold">10%</strong></span></div>';
const FAQ_PROMO_EN = '<div class="mt-4 p-3.5 sm:p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200/90 text-sm flex items-start sm:items-center gap-3"><svg class="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5 sm:mt-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V6a2 2 0 10-2 2h2zm0 13C10.832 21 2 20 2 15V8a2 2 0 012-2h16a2 2 0 012 2v7c0 5-8.832 6-10 6z"/></svg><span>Interested in working together? Message me <button type="button" class="faq-promo-code" data-copy-promo title="Copy promo code">«NRSDiscount»</button> on Telegram and get <strong class="text-amber-400 font-bold">10% off</strong> your first order.</span></div>';

const CONFIG = {
  /* ── Отладочный обход HTTP-кэша аудио (в обычной работе ВЫКЛЮЧЕН) ────────
     false — рабочее значение: файлы берутся из кэша браузера, повторный
             заход треки не качает.
     true  — только на время проверки: к каждому mp3 при создании дорожки
             добавляется уникальный параметр (?nrcb=...), браузер не узнаёт
             URL и качает все треки ЗАНОВО при каждом открытии страницы —
             как будто зашёл новый человек. Так честно проверяются загрузка
             и приоритеты прогрева в Network (≈113 МБ за заход).
             После проверки вернуть false и запушить: файлы из public/ уходят
             на сайт как есть, сборки в проекте нет.
     На папку public/ значение не влияет: параметр живёт только в памяти
     страницы, ссылки в index.html остаются прежними. */
  AUDIO_CACHE_BUST: false,

  i18n: {
    ru: {
      nav: {
        // Подсказка про логотип в шапке: всплывает при заходе на сайт под
        // логотипом (js/logo-hint.js → maybeShowLogoHint). Оранжевый акцент — тем же
        // классом nr-ab-hint-accent, что у подсказки плеера и калькулятора.
        // «обо мне» — кнопка: гасит бабл и открывает окно «Обо мне» (hideLogoHint +
        // openAboutModal). Вид кнопки — css/style/14-hints.css (класс nr-logo-hint-about).
        logoHint: 'Здесь вы можете узнать <button type="button" class="nr-ab-hint-accent nr-logo-hint-about" onclick="hideLogoHint(); openAboutModal()">обо мне</button>',
        abPlayer: 'Примеры A/B',
        services: 'Услуги',
        faq: 'FAQ',
        contacts: 'Контакты',
        reviews: 'Отзывы',
        // Пункт шапки и меню-шторки: скроллит к секции #kb (index.html, вид —
        // css/style/21-kb.css). Саму базу знаний открывает кнопка в секции.
        kb: 'База знаний',
        // Кнопки «Заказать»: шапка, меню-шторка и CTA под примерами A/B.
        // Ведёт в расчёт стоимости — js/calculator.js → openPriceCalc().
        orderBtn: 'Заказать'
      },
      hero: {
        /* Заголовок. На компьютере и планшете — две строки (перенос задаёт <br>).
           На телефоне <br> НЕ нужен: там кадр маленький, а строки заголовка —
           самая дорогая высота. Без принудительного переноса «Сведение /
           Мастеринг» (в <span class="whitespace-nowrap">) встаёт в одну строку,
           и весь диапазон размеров шрифта работает на читаемость, а не тратится
           на вторую строку. Механизм — штатный resolveDeviceText (js/i18n.js):
           объект с ключами desktop/tablet/mobile. */
        title: {
          desktop: 'Профессиональное<br><span class="whitespace-nowrap">Сведение / Мастеринг</span>',
          tablet: 'Профессиональное<br><span class="whitespace-nowrap">Сведение / Мастеринг</span>',
          mobile: 'Профессиональное <span class="whitespace-nowrap">Сведение / Мастеринг</span>'
        },
        subtitle: {
          desktop: 'Специализация: Pop/House • Rock/Metal • Rap/R&B',
          tablet: 'Специализация: Pop/House • Rock/Metal • Rap/R&B',
          mobile: 'Pop/House • Rock/Metal • Rap/R&B'
        },
        /* Текст USP. На компьютере и планшете — полный (два предложения).
           На телефоне кадр маленький, поэтому оставлено только первое
           предложение: главный экран становится выше, а смысл не теряется.
           Механизм — тот же resolveDeviceText (js/i18n.js), что у title/subtitle. */
        usp: {
          desktop: 'Превращаю демо-записи и сырые мультитреки в мощный, объемный и конкурентоспособный звук мирового уровня. От первых тактов до финального мастера — каждый элемент на своем месте, каждая частота под контролем.',
          tablet: 'Превращаю демо-записи и сырые мультитреки в мощный, объемный и конкурентоспособный звук мирового уровня. От первых тактов до финального мастера — каждый элемент на своем месте, каждая частота под контролем.',
          mobile: 'Превращаю демо-записи и сырые мультитреки в мощный, объемный и конкурентоспособный звук мирового уровня.'
        },
        btnPlayer: 'Примеры работ (A/B)',
        btnReviews: 'Отзывы',
        aboutPhotoBadge: 'Обо мне',
        // Подсказка внизу главного экрана (index.html → a.nr-hero-scroll-hint):
        // текст со стрелкой вниз, клик плавно прокручивает к плееру (#player).
        scrollHint: 'Листайте вниз'
      },
      player: {
        title: 'Примеры сведения',
        langRuBtn: 'На русском',
        langEnBtn: 'На английском',
        // Подписи переключателя в нижнем пульте (.deck-text-before/after).
        // Ширину кнопок задают min-width, а не длина подписи — css/style/13-switchers.css.
        beforeLabel: 'ДО',
        afterLabel: 'ПОСЛЕ',
        prevBtn: 'Назад',
        nextBtn: 'Вперед',
        audioError: 'Не удалось загрузить файл трека. Проверьте соединение и нажмите на трек ещё раз.',
        // Подсказка над кнопкой BEFORE / AFTER — появляется при первом
        // включении трека (js/player-ui.js → maybeShowAbHint). «до» и «после»
        // выделены оранжевым, а <br> делит подсказку на две строки: inline-HTML
        // внутри строки допустим, renderI18nText вставит его как HTML
        // (классы и вид — в css/style).
        abHint: 'Здесь вы можете переключать<br>версии <span class="nr-ab-hint-accent">до</span> и <span class="nr-ab-hint-accent">после</span> обработки'
      },
      services: {
        title: 'Услуги и цены',
        popularBadge: 'ЧАСТЫЙ ВЫБОР',
        orderBtn: 'Заказать',
        // Обратная сторона карточки услуги (появляется при клике на карточку):
        // «что это такое» (aboutRu) + список «что входит» (featuresRu).
        backTitle: 'Что это такое',
        includesTitle: 'Что входит',
        backBtn: 'Назад',
        flipHint: 'Нажмите, чтобы узнать подробнее',
        // Всплывающее окно «Рассчитать стоимость услуг» (шаги: предупреждение →
        // длительность → 4 вопроса Да/Нет → итоговая цена).
        priceCalc: {
          button: 'Рассчитать стоимость услуг',
          badge: 'КАЛЬКУЛЯТОР СТОИМОСТИ // NICK RISE',
          warnTitle: 'ВАЖНО',
          warnText: 'Стоимость услуг примерная и зависит от конкретного проекта, здесь вы можете считать ориентировочную стоимость работы.',
          nextBtn: 'Далее',
          prevBtn: 'Назад',
          durationQ: 'Сколько длится Ваш трек (в минутах)?',
          durationMin: 'мин',
          individualNote: 'Обговаривается индивидуально',
          // Подсказка к «Сведению» — первому пункту анкеты. Тот же кружок «i» и
          // тот же бабл, что у мастеринга (js/calculator.js → CALC_HINT_KEYS).
          hintMixing: 'Сведение — это баланс всех дорожек трека: вокал, бит, бас и инструменты собираются в <span class="nr-ab-hint-accent">один цельный микс</span>. Выравниваются громкости, убираются частотные конфликты, и каждый элемент встаёт на своё место.',
          hintMixingAria: 'Что такое сведение?',
          qMastering: 'Вам нужен мастеринг?',
          // Подсказка к вопросу о мастеринге: появляется по наведению/тапу на
          // кружок «i» рядом с вопросом (js/calculator.js → showCalcHint). Вид — тот же,
          // что у подсказки про BEFORE / AFTER (бабл с хвостиком), оранжевые
          // акценты — тем же классом nr-ab-hint-accent. Текст идёт сплошным
          // потоком (переносы расставляет браузер под ширину бабла), <br> — только
          // там, где разрыв нужен по смыслу (например, перед «Делается…»).
          hintMastering: 'Мастеринг — это финальная обработка готового микса: баланс частот, <span class="nr-ab-hint-accent">громкость под стриминги</span>, плотность и «дорогой» звук. Делается <span class="nr-ab-hint-accent">после сведения</span>.',
          hintMasteringAria: 'Что такое мастеринг?',
          qVocalRhythm: 'Вам нужна коррекция ритмики / выравнивание громкости вокала?',
          qTrackout: 'Вам нужно сведение trackout бита (бит по дорожкам) / доработка бита?',
          // Подсказка к вопросу про trackout бита (бит по дорожкам).
          hintTrackout: 'Trackout (бит по дорожкам) — это бит, разбитый на <span class="nr-ab-hint-accent">отдельные дорожки</span> (кик, снейр, хэты, бас и т. д.), а не один готовый файл. Так можно глубже свести вокал с битом и <span class="nr-ab-hint-accent">доработать сам бит</span>.',
          hintTrackoutAria: 'Что такое бит по дорожкам (trackout)?',
          qVocalNotes: 'Вам нужна ручная коррекция нот вокала?',
          yes: 'Да',
          no: 'Нет',
          resultTitle: 'Ориентировочная стоимость',
          resultSub: 'Это предварительный расчёт — точную цену я назову после прослушивания вашего материала.',
          resultIndividualTitle: 'Обговаривается индивидуально',
          resultIndividualSub: 'Для такого хронометража стоимость рассчитывается индивидуально. Напишите мне — обсудим ваш проект.',
          durationRow: 'Длительность трека',
          totalLabel: 'ИТОГО',
          optMixing: 'Сведение',
          optMastering: 'Мастеринг',
          optVocalRhythm: 'Коррекция ритмики и громкости вокала',
          optTrackout: 'Сведение trackout бита и доработка',
          optVocalNotes: 'Ручная коррекция нот вокала',
          // Срочность — отдельная галочка в анкете: это условие работы, а не
          // услуга (см. priceCalc.rush ниже).
          optRush: 'Срочный заказ (1-2 дня)',
          // Сколько исполнителей (фит). Число меняют стрелки, цена —
          // config.js → priceCalc.performers.
          optPerformers: 'Сколько исполнителей?',
          performersLessAria: 'Меньше исполнителей',
          performersMoreAria: 'Больше исполнителей',
          cta: 'Напишите мне — обсудим ваш проект и я назову точную стоимость.',
          writeBtn: 'Написать мне',
          restartBtn: 'Посчитать заново',
          stepLabel: 'Шаг',
          // Расчёт стоимости (#priceCalcShowcase): анкета и смета. Компьютер —
          // две колонки сразу, планшет и телефон — две страницы (анкета →
          // «Далее» → итог). Текст заявки собирает js/calculator.js →
          // buildCalcOrderText, подписи строк сметы — из ключей выше (opt*).
          form: {
            badge: 'РАСЧЁТ СТОИМОСТИ',
            title: 'Укажите детали работы',
            sub: 'Отметьте, что нужно сделать, — стоимость пересчитается сразу.',
            durationLabel: 'Длительность трека',
            optionsLabel: 'Что нужно сделать',
            commentLabel: 'Комментарий',
            commentPlaceholder: 'Жанр, референсы, дедлайн, ссылка на трек — всё, что важно знать',
            summaryBadge: 'РАСЧЁТ ЗАКАЗА',
            summaryTitle: 'Итоговая стоимость',
            totalLabel: 'Итого',
            emptyRow: 'Отметьте услуги в анкете',
            individualRow: 'Обговаривается индивидуально',
            // Прочерк в смете у строки длительности, когда доплаты за
            // хронометраж нет: 2–3 мин входят в цену сведения
            // (config.js → priceCalc.durations).
            freeRow: '—',
            telegramBtn: 'Отправить заявку в Telegram',
            // Кнопка «Контакты» в смете: копирует заявку в буфер обмена,
            // показывает тост о копировании и открывает окно контактов
            // (#contactModal) поверх расчёта.
            contactsBtn: 'Контакты',
            // Кнопки страниц на планшете и телефоне: «Далее» внизу анкеты
            // открывает итог, «Назад» возвращает к анкете. На компьютере обе
            // колонки видны сразу, и кнопки не рендерятся.
            nextBtn: 'Далее',
            backBtn: 'Назад',
            toastCopied: 'Заявка скопирована в буфер обмена\nВСТАВЬТЕ ЕЁ В ЧАТ',
            // Текст заявки (js/calculator.js → buildCalcOrderText): срочность —
            // отдельной первой строкой, затем приветствие, услуги, хронометраж
            // и ориентировочная стоимость.
            msgRush: 'СРОЧНЫЙ ЗАКАЗ!!!',
            msgHello: 'Здравствуйте, меня заинтересовала ваша услуга',
            msgNeed: 'Мне требуется',
            msgDuration: 'Длительность трека',
            msgPerformers: 'Количество исполнителей',
            msgTotal: 'Ориентировочная стоимость',
            msgComment: 'Комментарий',
            msgIndividual: 'обговаривается индивидуально'
          }
        }
      },
      faq: {
        title: 'Частые вопросы'
      },
      // Секция-анонс после FAQ (index.html → #kb, вид — css/style/21-kb.css).
      // Волны под заголовком больше нет: янтарную кривую .nr-eqline убрали
      // (animations.js → initEqLines удалена).
      kb: {
        title: 'База знаний',
        subtitle: 'Реально много полезной информации',
        ps: 'P.S. Базу знаний лучше всего смотреть с компьютера',
        button: 'БАЗА ЗНАНИЙ'
      },
      contacts: {
        subtitle: '<span class="font-semibold text-gray-300">Свяжитесь со мной напрямую<br class="lg:hidden"/> для обсуждения вашего проекта.</span><br/><span class="text-amber-400 font-extrabold mt-1 inline-block">На связи 7 дней в неделю.</span>',
        telegramBtn: 'Открыть Telegram',
        copyTgUsername: 'Копировать TG',
        emailBtn: 'Написать на Email',
        vkBtn: 'Открыть ВК',
        // Подсказки при наведении мышью на иконки соцсетей в правом нижнем
        // углу (index.html → #nrSocialRail). Вид бабла — css/style/17-contacts.css.
        vkTip: 'Мой ВК',
        telegramTip: 'Мой Telegram',
        toastTgCopied: 'Никнейм @Nick_Rise скопирован!',
        toastEmailCopied: 'Email скопирован в буфер обмена!'
      },
      reviews: {
        title: 'Отзывы',
        // Пометка под переведённым отзывом: в русской версии перевода нет.
        translated: '',
        // Подпись под обрезанным длинным отзывом и она же при раскрытии.
        more: 'Читать далее…',
        less: 'Свернуть'
      },
      aboutModal: {
        tag: 'STUDIO ENGINEER PROFILE // NICK RISE',
        title: 'Александр (Nick Rise)',
        subtitle: 'Звукорежиссер<br>Сведения / Мастеринга',
        // Кадр 1 #aboutShowcase: те же две строки, но порознь — у каждой своё
        // появление в таймлайне (animations.js → ABOUT1.subAt / sub2At), поэтому
        // ключа два (index.html → span.nr-about-subtitle-line). Ключ subtitle
        // выше остаётся для мобильной модалки #aboutModal: там фраза стоит одной
        // строкой через <br>, и кадры её не используют.
        subtitle1: 'Звукорежиссер',
        subtitle2: 'Сведения / Мастеринга',
        experience: '6+ лет в индустрии',
        bioTitle: 'Обо мне',
        // Оранжевые акценты в биографии расставлены ПО ПОМЕТКАМ ЗАКАЗЧИКА
        // (в тексте он помечал нужные слова «звёздочками»). Цвет — тем же
        // классом nr-ab-hint-accent, что у подсказок плеера и логотипа
        // (css/style). Ничего сверх пометок не выделяем.
        // Биография кадра 1 (#aboutShowcase) разбита на строки-элементы
        // .nr-about-line: каждая строка — отдельный span, поэтому её можно
        // править и сдвигать по отдельности (сдвиги — css/style, таблица
        // «Сдвиги строк биографии кадра 1»). Переносов «само собой» там нет:
        // строки не переносятся, длина строки задана этой разбивкой.
        // Между «мик-» и «шерами» пробела нет намеренно: на телефоне дефис скрыт
        // (.nr-ab-hyphen), и пробел между этими двумя span-ами читался бы как
        // «мик шерами».
        bioText1: '<span class="nr-about-line">Приветствую! Меня зовут Александр,</span> <span class="nr-about-line">я битмейкер, техник по звуку и <span class="nr-ab-hint-accent">звукорежиссёр</span></span> <span class="nr-about-line">из Москвы. В моём портфолио — работа с</span> <span class="nr-about-line"><span class="nr-ab-hint-accent">аналоговыми</span> и <span class="nr-ab-hint-accent">цифровыми</span> мик<span class="nr-ab-hyphen">-</span></span><span class="nr-about-line">шерами на <span class="nr-ab-hint-accent">концертах</span> и <span class="nr-ab-hint-accent">студиях</span>.</span> <span class="nr-about-line nr-about-para">Работаю <span class="nr-ab-hint-accent">с артистами</span>, а не с</span> <span class="nr-about-line">потоком заявок: отвечаю <span class="nr-ab-hint-accent">в тот</span></span> <span class="nr-about-line"><span class="nr-ab-hint-accent">же день</span>, объясняю <span class="nr-ab-hint-accent">простым</span></span> <span class="nr-about-line">языком и <span class="nr-ab-hint-accent">не пропадаю</span></span> <span class="nr-about-line">на середине проекта.</span>',
        // bioText1: мобильная модалка #aboutModal использует этот же ключ —
        // текст один для компьютера и телефона (в модалке строки-спаны идут
        // потоком).
        // bioText2 (только мобильная модалка #aboutModal): та же мысль, что у
        // заголовка кадра 2 (bioTraining ниже), но списком. Каждое название —
        // ссылка на тот же адрес, что у кнопок кадра 2 в index.html; вид ссылки
        // (оранжевый, пунктир, нажатие) — css/style/14-hints.css → .nr-about-trainer-link.
        // Вступление — отдельной строкой (.nr-about-training-lead): фраза
        // «Проходил обучение у лучших в индустрии:» стоит в одну строку и тем
        // же видом, что «С радостью готов поработать с тобой!». Кегль обеих
        // считают css/style (блок «ДВЕ ГЛАВНЫЕ СТРОКИ…») и js/about.js →
        // fitAboutLeads(), поэтому <br> здесь не нужен и вреден — он вернул бы
        // перенос и разорвал фразу на две строки.
        bioText2: '<span class="nr-about-training-lead">Проходил обучение у лучших в индустрии:</span> <a class="nr-about-trainer-link" href="https://mixwiththemasters.com" target="_blank" rel="noopener noreferrer">MIX With The MASTERS</a>, <a class="nr-about-trainer-link" href="https://www.waves.com/courses" target="_blank" rel="noopener noreferrer">Waves Audio Courses</a>, <a class="nr-about-trainer-link" href="https://genius.com/artists/Ilya-lukashev" target="_blank" rel="noopener noreferrer">Илья Лукашев</a>, <a class="nr-about-trainer-link" href="https://genius.com/artists/Konstantin-matafonov" target="_blank" rel="noopener noreferrer">Константин Матафонов</a> и других.',
        // Кадр 2 раздела #aboutShowcase на компьютере: заголовок колонки перед
        // кнопками обучения. Полная фраза с именами (bioText2 выше) осталась
        // мобильной модалке #aboutModal — там названия идут ссылками в тексте.
        // Адреса кнопок — в index.html. <br> — перенос строки: печать по буквам
        // (animations.js → aboutType()) понимает этот тег и рвёт на нём строку.
        bioTraining: 'Проходил обучение<br>у лучших в индустрии:',
        trainer1: 'MIX With The MASTERS',
        trainer2: 'Waves Audio Courses',
        trainer3: 'Илья Лукашев',
        trainer4: 'Константин Матафонов',
        // Финальная фраза мобильной модалки. Класс .nr-about-final-lead стоит
        // на span в index.html, а не здесь: значение подставляется как
        // textContent (тегов в нём нет), и обёртку задаёт разметка. Поэтому
        // строка тоже всегда одна — css/style → «ДВЕ ГЛАВНЫЕ СТРОКИ…».
        bioText3: 'С радостью готов поработать с тобой!',
        // Строка под «С радостью готов поработать с тобой!» на финальном кадре
        // #aboutShowcase. Промокод — кнопка (data-about-action="copy-discount"):
        // по клику копируется value в буфер (js/about.js → initAboutShowcase)
        // и всплывает тост toastDiscountCopied. Подпись title — своя у языка.
        discount: 'Забери скидку в 10% <button type="button" class="nr-about-discount-code" data-about-action="copy-discount" title="Скопировать промокод">«NRSDiscount»</button>',
        toastDiscountCopied: 'Промокод NRSDiscount скопирован!',
        promoCodePrefix: 'Промокод: ',
        stat1Num: '200+',
        stat1Text: 'Завершенных треков',
        stat2Num: '6+ лет',
        stat2Text: 'Студийного опыта',
        stat3Num: '100%',
        stat3Text: 'Готовность к радио & стримингам',
        btnFaqWhy: 'Почему стоит выбрать именно меня?',
        btnFaqWorkflow: 'Как происходит процесс работы?',
        btnDiscuss: 'Обсудить проект',
        btnDemos: 'Примеры работ (A/B)',
        // Вторая пара кнопок финального кадра раздела «Обо мне» на компьютере
        // (#aboutShowcase): «Контакты» открывает #contactModal, «Отзывы» листает
        // страницу к разделу отзывов. В мобильной модалке их нет.
        btnContacts: 'Контакты',
        btnReviews: 'Отзывы',
        // Полноэкранный раздел на компьютере (#aboutShowcase): подсказка
        // «листайте» на первом кадре и подписи точек-индикаторов справа.
        hint: 'Листайте',
        dot1: 'Кадр 1 из 3',
        dot2: 'Кадр 2 из 3',
        dot3: 'Кадр 3 из 3'
      },

      // Метаданные страницы: title и meta description подставляются по языку
      // в js/i18n.js → updateDocumentMeta(). og:*/twitter:* — статичные, двуязычные.
      meta: {
        title: 'Nick Rise Studio — Профессиональное сведение & мастеринг',
        description: 'Премиальное сведение и мастеринг треков от Ника Райза (Nick Rise). Аналоговый звук SSL, Neve, Tube-Tech под стандарты Spotify, Apple Music и Радио.'
      },

      // Подписи тултипов и aria-label (атрибуты data-i18n-title / data-i18n-aria-label).
      a11y: {
        mixerStrip: 'Интерактивная полоса микшера SSL',
        aboutTitle: 'Обо мне // Nick Rise',
        aboutAria: 'Обо мне - Nick Rise Studio',
        aboutPhoto: 'Нажмите, чтобы узнать больше обо мне',
        prev: 'Назад',
        next: 'Вперед',
        close: 'Закрыть',
        playerClose: 'Закрыть плеер',
        backToTop: 'Вернуться наверх'
      }
    },

    en: {
      nav: {
        logoHint: 'Here you can learn <button type="button" class="nr-ab-hint-accent nr-logo-hint-about" onclick="hideLogoHint(); openAboutModal()">about me</button>',
        abPlayer: 'A/B Demos',
        services: 'Services',
        faq: 'FAQ',
        contacts: 'Contacts',
        reviews: 'Reviews',
        // Пункт шапки и меню-шторки: скроллит к секции #kb (index.html, вид —
        // css/style/21-kb.css). Саму базу знаний открывает кнопка в секции.
        kb: 'Knowledge Base',
        // Кнопки «Заказать»: шапка, меню-шторка и CTA под примерами A/B.
        // Ведёт в расчёт стоимости — js/calculator.js → openPriceCalc().
        orderBtn: 'Order'
      },
      hero: {
        /* Телефон — без принудительного переноса, как в RU (см. комментарий выше). */
        title: {
          desktop: 'Professional<br><span class="whitespace-nowrap">Mixing & Mastering</span>',
          tablet: 'Professional<br><span class="whitespace-nowrap">Mixing & Mastering</span>',
          mobile: 'Professional <span class="whitespace-nowrap">Mixing & Mastering</span>'
        },
        subtitle: {
          desktop: 'Specialization: Pop/House • Rock/Metal • Rap/R&B',
          tablet: 'Specialization: Pop/House • Rock/Metal • Rap/R&B',
          mobile: 'Pop/House • Rock/Metal • Rap/R&B'
        },
        /* Текст УТП. Компьютер и планшет — полная версия из двух предложений,
           телефон — только первое, чтобы главный экран оставался высоким. */
        usp: {
          desktop: 'I turn raw demos and multitracks into a powerful, wide and competitive world-class sound. From the first bar to the final master — every element in its place, every frequency under control.',
          tablet: 'I turn raw demos and multitracks into a powerful, wide and competitive world-class sound. From the first bar to the final master — every element in its place, every frequency under control.',
          mobile: 'I turn raw demos and multitracks into a powerful, wide and competitive world-class sound.'
        },
        btnPlayer: 'Hear A/B Demos',
        btnReviews: 'Reviews',
        aboutPhotoBadge: 'About',
        // Подсказка внизу главного экрана (index.html → a.nr-hero-scroll-hint):
        // текст со стрелкой вниз, клик плавно прокручивает к плееру (#player).
        scrollHint: 'Scroll down'
      },
      player: {
        title: 'Hear the Difference',
        langRuBtn: 'In Russian',
        langEnBtn: 'In English',
        beforeLabel: 'BEFORE',
        afterLabel: 'AFTER',
        prevBtn: 'Previous',
        nextBtn: 'Next',
        audioError: 'Could not load the track file. Check your connection and tap the track again.',
        // Подсказка над переключателем BEFORE / AFTER — показывается при первом
        // запуске трека (js/player-ui.js → maybeShowAbHint). Слова «before» и
        // «after» подсвечены янтарным, <br> делит подсказку на две строки:
        // инлайн-HTML внутри строки разрешён, renderI18nText вставляет его как
        // HTML (вид — в css/style).
        abHint: 'Here you can switch between<br>the <span class="nr-ab-hint-accent">before</span> and <span class="nr-ab-hint-accent">after</span> versions'
      },
      services: {
        title: 'Services & Pricing',
        popularBadge: 'MOST CHOSEN',
        orderBtn: 'Order',
        // Оборот карточки услуги (открывается по клику): «что это»
        // (aboutEn) плюс список «что входит» (featuresEn).
        backTitle: 'What it is',
        includesTitle: "What's included",
        backBtn: 'Back',
        flipHint: 'Tap to learn more',
        // Окно калькулятора стоимости услуг (шаги: предупреждение → длительность
        // → 4 вопроса Да/Нет → итоговая цена).
        priceCalc: {
          button: 'Calculate service cost',
          badge: 'SERVICE COST CALCULATOR // NICK RISE',
          warnTitle: 'IMPORTANT',
          warnText: 'Service pricing is approximate and depends on the specific project — use this calculator to get a rough estimate.',
          nextBtn: 'Next',
          prevBtn: 'Back',
          durationQ: 'How long is your track (in minutes)?',
          durationMin: 'min',
          individualNote: 'Quoted individually',
          // Подсказка к «Сведению» — первому пункту анкеты.
          hintMixing: 'Mixing balances every track in your song — vocals, beat, bass and instruments — into <span class="nr-ab-hint-accent">one cohesive mix</span>: levels are balanced, frequency clashes removed, and every element sits where it belongs.',
          hintMixingAria: 'What is mixing?',
          qMastering: 'Do you need mastering?',
          // Подсказка к вопросу про мастеринг: показывается при наведении или тапе
          // на кружок «i» рядом с вопросом (js/calculator.js → showCalcHint). Вид
          // совпадает с баблом подсказки BEFORE / AFTER, янтарные акценты —
          // nr-ab-hint-accent. Текст течёт естественно: переносы делает браузер
          // по ширине бабла.
          hintMastering: 'Mastering is the final treatment of a finished mix: frequency balance, <span class="nr-ab-hint-accent">streaming loudness</span>, density and a polished sound. It comes <span class="nr-ab-hint-accent">after mixing</span>.',
          hintMasteringAria: 'What is mastering?',
          qVocalRhythm: 'Do you need vocal timing correction / loudness leveling?',
          qTrackout: 'Do you need beat trackout mixing (beat stems) / beat refinement?',
          // Подсказка к вопросу про трекаут бита (стемы бита).
          hintTrackout: 'Trackout (beat stems) is a beat split into <span class="nr-ab-hint-accent">separate tracks</span> (kick, snare, hats, bass, etc.) instead of a single finished file. It lets us blend the vocal with the beat and <span class="nr-ab-hint-accent">refine the beat itself</span>.',
          hintTrackoutAria: 'What are beat stems (trackout)?',
          qVocalNotes: 'Do you need manual vocal pitch correction?',
          yes: 'Yes',
          no: 'No',
          resultTitle: 'Estimated cost',
          resultSub: 'This is a preliminary estimate — I\'ll give you an exact quote after listening to your material.',
          resultIndividualTitle: 'Quoted individually',
          resultIndividualSub: 'For this track length the price is quoted individually. Message me and let\'s discuss your project.',
          durationRow: 'Track length',
          totalLabel: 'TOTAL',
          optMixing: 'Multitrack Mixing',
          optMastering: 'Mastering',
          optVocalRhythm: 'Vocal timing & loudness correction',
          optTrackout: 'Beat trackout mixing & refinement',
          optVocalNotes: 'Manual vocal pitch correction',
          optRush: 'Rush order (1-2 days)',
          optPerformers: 'How many performers?',
          performersLessAria: 'Fewer performers',
          performersMoreAria: 'More performers',
          cta: 'Message me — we\'ll discuss your project and I\'ll give you an exact quote.',
          writeBtn: 'Message me',
          restartBtn: 'Calculate again',
          stepLabel: 'Step',
          // Расчёт стоимости (#priceCalcShowcase): анкета и смета. Компьютер —
          // две колонки сразу, планшет и телефон — две страницы (анкета →
          // «Далее» → итог). Текст заявки собирает js/calculator.js →
          // buildCalcOrderText, подписи строк сметы — из ключей выше (opt*).
          form: {
            badge: 'COST ESTIMATE',
            title: 'Tell me the job details',
            sub: 'Tick what you need — the price is recalculated instantly.',
            durationLabel: 'Track length',
            optionsLabel: 'What you need',
            commentLabel: 'Comment',
            commentPlaceholder: 'Genre, references, deadline, a link to the track — anything important',
            summaryBadge: 'ORDER ESTIMATE',
            summaryTitle: 'Total cost',
            totalLabel: 'Total',
            emptyRow: 'Tick the services in the form',
            individualRow: 'Quoted individually',
            // Прочерк у строки длительности, когда доплаты нет (2–3 мин).
            freeRow: '—',
            telegramBtn: 'Send the request on Telegram',
            // Кнопка «Контакты» в смете: копирует заявку в буфер обмена,
            // показывает тост о копировании и открывает окно контактов
            // (#contactModal) поверх расчёта.
            contactsBtn: 'Contacts',
            // Кнопки страниц на планшете и телефоне («Далее» внизу анкеты,
            // «Назад» в смете). На компьютере не рендерятся.
            nextBtn: 'Next',
            backBtn: 'Back',
            toastCopied: 'Request copied to the clipboard\nPASTE IT INTO THE CHAT',
            // Заявка — тот же порядок строк, что в русской локали.
            msgRush: 'RUSH ORDER!!!',
            msgHello: 'Hello, I am interested in your service',
            msgNeed: 'I need',
            msgDuration: 'Track length',
            msgPerformers: 'Number of performers',
            msgTotal: 'Estimated price',
            msgComment: 'Comment',
            msgIndividual: 'quoted individually'
          }
        }
      },
      faq: {
        title: 'FAQ'
      },
      // Секция-анонс после FAQ (index.html → #kb, вид — css/style/21-kb.css).
      // Волны под заголовком больше нет: янтарную кривую .nr-eqline убрали
      // (animations.js → initEqLines удалена).
      kb: {
        title: 'Knowledge Base',
        subtitle: 'A lot of genuinely useful information',
        ps: 'P.S. The Knowledge Base is best viewed on a desktop',
        button: 'KNOWLEDGE BASE'
      },
      contacts: {
        subtitle: '<span class="font-semibold text-gray-300">Reach out directly to discuss your project.</span><br/><span class="text-amber-400 font-extrabold mt-1 inline-block">Available 7 days a week.</span>',
        telegramBtn: 'Open Telegram',
        copyTgUsername: 'Copy Telegram',
        emailBtn: 'Send an Email',
        vkBtn: 'Open VK',
        // Подсказки при наведении мышью на иконки соцсетей в правом нижнем
        // углу (index.html → #nrSocialRail). Вид бабла — css/style/17-contacts.css.
        vkTip: 'My VK',
        telegramTip: 'My Telegram',
        toastTgCopied: 'Username @Nick_Rise copied to clipboard!',
        toastEmailCopied: 'Email copied to clipboard!'
      },
      reviews: {
        title: 'Reviews',
        // Пометка о переводе под текстом отзыва (только в английской версии)
        translated: 'Translated',
        // Подпись под длинным обрезанным отзывом и её состояние после раскрытия
        more: 'Read more…',
        less: 'Show less'
      },
      aboutModal: {
        tag: 'STUDIO ENGINEER PROFILE // NICK RISE',
        title: 'Alexander (Nick Rise)',
        subtitle: 'Mixing &<br>Mastering Engineer',
        // Слайд 1 в #aboutShowcase: те же две строки, напечатанные одна за другой
        // (animations.js → ABOUT1.subAt / sub2At). Ключ `subtitle` выше остаётся
        // для мобильной #aboutModal, где фраза — одна строка с <br>.
        subtitle1: 'Mixing &',
        subtitle2: 'Mastering Engineer',
        experience: '6+ Years Industry Experience',
        bioTitle: 'About Me',
        // Янтарные акценты повторяют слова, отмеченные заказчиком в русском тексте
        // (тот же класс nr-ab-hint-accent, что у подсказок плеера и логотипа).
        // Построчный разбор для английского (11 спанов .nr-about-line: первый
        // абзац 1–6, второй 7–11). Сдвиги строк в css/style общие для обоих
        // языков, зазор между абзацами задаётся по языку.
        bioText1: '<span class="nr-about-line">Hello! I\'m Alexander — a beatmaker, audio</span> <span class="nr-about-line">technician, and <span class="nr-ab-hint-accent">sound engineer</span> based in</span> <span class="nr-about-line">Moscow. My background spans working</span> <span class="nr-about-line">with both <span class="nr-ab-hint-accent">analog</span> and <span class="nr-ab-hint-accent">digital</span></span> <span class="nr-about-line">consoles across <span class="nr-ab-hint-accent">live concerts</span></span> <span class="nr-about-line">and <span class="nr-ab-hint-accent">studio sessions</span>.</span> <span class="nr-about-line nr-about-para">I work <span class="nr-ab-hint-accent">with artists</span>, not a</span> <span class="nr-about-line">stream of orders: I reply the</span> <span class="nr-about-line"><span class="nr-ab-hint-accent">same day</span>, explain things in</span> <span class="nr-about-line"><span class="nr-ab-hint-accent">plain words</span> and <span class="nr-ab-hint-accent">never go silent</span></span> <span class="nr-about-line">mid-project.</span>',
        // bioText1: мобильная #aboutModal использует тот же ключ — один текст на
        // компьютер и телефон (в модалке спаны строк просто текут абзацем).
        // bioText2 (только мобильная #aboutModal): та же мысль, что в заголовке
        // слайда 2 (bioTraining ниже), но списком. Каждое имя ведёт на тот же URL,
        // что и кнопки слайда 2 в index.html; вид (янтарный, пунктир, нажатие) —
        // css/style/14-hints.css → .nr-about-trainer-link.
        // Вступление вынесено отдельной строкой (.nr-about-training-lead): фраза
        // «I've trained with the best in the industry:» стоит в одну строку и
        // выглядит как bioText3 (белая, 800). <br> внутри неё разорвал бы фразу.
        bioText2: '<span class="nr-about-training-lead">I\'ve trained with the best in the industry:</span> <a class="nr-about-trainer-link" href="https://mixwiththemasters.com" target="_blank" rel="noopener noreferrer">MIX With The MASTERS</a>, <a class="nr-about-trainer-link" href="https://www.waves.com/courses" target="_blank" rel="noopener noreferrer">Waves Audio Courses</a>, <a class="nr-about-trainer-link" href="https://genius.com/artists/Ilya-lukashev" target="_blank" rel="noopener noreferrer">Ilya Lukashev</a>, <a class="nr-about-trainer-link" href="https://genius.com/artists/Konstantin-matafonov" target="_blank" rel="noopener noreferrer">Konstantin Matafonov</a>, and more.',
        // Слайд 2 в компьютерном #aboutShowcase: заголовок над кнопками обучения.
        // Полная фраза с именами (bioText2 выше) остаётся в мобильной #aboutModal —
        // там кнопок нет. URL кнопок лежат в index.html.
        // <br> — перенос строки: печатная машинка (animations.js → aboutType())
        // понимает тег и начинает с него новую строку.
        bioTraining: 'Trained with<br>the best in the industry:',
        trainer1: 'MIX With The MASTERS',
        trainer2: 'Waves Audio Courses',
        trainer3: 'Ilya Lukashev',
        trainer4: 'Konstantin Matafonov',
        bioText3: 'I would be happy to work with you!',
        // Промо-строка под подводкой на последнем слайде #aboutShowcase. Код —
        // кнопка (data-about-action="copy-discount"): клик копирует его и
        // показывает тост toastDiscountCopied.
        discount: 'Grab a 10% discount with <button type="button" class="nr-about-discount-code" data-about-action="copy-discount" title="Copy promo code">«NRSDiscount»</button>',
        toastDiscountCopied: 'Promo code NRSDiscount copied!',
        promoCodePrefix: 'Promo code: ',
        stat1Num: '200+',
        stat1Text: 'Tracks Mixed & Mastered',
        stat2Num: '6+ Years',
        stat2Text: 'Studio Experience',
        stat3Num: '100%',
        stat3Text: 'Radio & Streaming Ready',
        btnFaqWhy: 'Why choose me?',
        btnFaqWorkflow: 'How does the process work?',
        btnDiscuss: 'Discuss Project',
        btnDemos: 'Hear A/B Demos',
        // Вторая пара кнопок финального кадра раздела «Обо мне» на компьютере
        // (#aboutShowcase): «Контакты» открывает #contactModal, «Отзывы» листает
        // страницу к разделу отзывов. В мобильной модалке их нет.
        btnContacts: 'Contacts',
        btnReviews: 'Reviews',
        // Полноэкранный раздел «Обо мне» на компьютере (#aboutShowcase): подсказка
        // о прокрутке на первом слайде и подписи точек-индикаторов справа.
        hint: 'Scroll',
        dot1: 'Slide 1 of 3',
        dot2: 'Slide 2 of 3',
        dot3: 'Slide 3 of 3'
      },

      // Метаданные страницы: title и meta description задаются по языку
      // в js/i18n.js → updateDocumentMeta(). og:*/twitter:* статичны и двуязычны.
      meta: {
        title: 'Nick Rise Studio — Professional Mixing & Mastering',
        description: 'Premium mixing and mastering by Nick Rise. Analog SSL, Neve and Tube-Tech sound, mastered to Spotify, Apple Music and radio standards.'
      },

      // Подписи подсказок и aria-label (атрибуты data-i18n-title / data-i18n-aria-label).
      a11y: {
        mixerStrip: 'Interactive SSL mixer strip',
        aboutTitle: 'About Me // Nick Rise',
        aboutAria: 'About Me - Nick Rise Studio',
        aboutPhoto: 'Click to learn more about me',
        prev: 'Previous',
        next: 'Next',
        close: 'Close',
        playerClose: 'Close player',
        backToTop: 'Back to top'
      }
    }
  },

  // Треки для A/B плеера: id, язык (lang), видимость (enabled), подписи и обложка.
  tracks: [
    {
      id: 'track-2',
      lang: 'en',
      enabled: true,
      title: 'Masochist',
      artist: 'Ellise',
      genre: 'pop-house',
      genreLabel: 'Pop Dark',
      audioBefore: './audio/en/(P) Pop Dark before (Ellise - Masochist).mp3',
      audioAfter: './audio/en/(P) Pop Dark after (Ellise - Masochist).mp3',
      cover: './image/image_Ellise_Masochist.webp'
    },
    {
      id: 'track-1',
      lang: 'en',
      enabled: true,
      title: 'Into The Fire',
      artist: 'Asking Alexandria',
      genre: 'rock-metal',
      genreLabel: 'Metal',
      audioBefore: './audio/en/(M) Metal before (Asking Alexandria - Into The Fire).mp3',
      audioAfter: './audio/en/(M) Metal after (Asking Alexandria - Into The Fire).mp3',
      cover: './image/Image_AskingAlexandria_IntoTheFire.webp'
    },
    {
      id: 'track-3',
      lang: 'en',
      enabled: true,
      title: 'Dark Horses',
      artist: 'The Long Wait',
      genre: 'rock-metal',
      genreLabel: 'Rock Country',
      audioBefore: './audio/en/(M) Rock Country before (The Long Wait - Dark Horses).mp3',
      audioAfter: './audio/en/(M) Rock Country after (The Long Wait - Dark Horses).mp3',
      cover: './image/image_TheLongWait_DarkHorses.webp'
    },
    {
      id: 'track-4',
      lang: 'en',
      enabled: true,
      title: 'Teleport',
      artist: 'TytillidieXXollin',
      genre: 'rap-rnb',
      genreLabel: 'Rap',
      audioBefore: './audio/en/(R) Rap before (TytillidieXXollin - Teleport).mp3',
      audioAfter: './audio/en/(R) Rap after (TytillidieXXollin - Teleport).mp3',
      cover: './image/image_TytillidieXXollin_Teleport.webp'
    },
    {
      id: 'track-ru-1',
      lang: 'ru',
      enabled: true,
      title: 'Последняя мятная',
      artist: 'SIMA',
      genre: 'pop-house',
      genreLabel: 'Pop Lyric',
      audioBefore: './audio/ru/(P) Pop Lyric before (SIMA - Последняя мятная).mp3',
      audioAfter: './audio/ru/(P) Pop Lyric after (SIMA - Последняя мятная).mp3',
      cover: './image/image_SIMA_ПоследняяМятная.webp'
    },
    {
      id: 'track-ru-2',
      lang: 'ru',
      enabled: true,
      title: 'Lets Go',
      artist: 'None',
      genre: 'pop-house',
      genreLabel: 'Pop UK',
      audioBefore: './audio/ru/(P) Pop UK before (None - Lets Go).mp3',
      audioAfter: './audio/ru/(P) Pop UK after (None - Lets Go).mp3',
      cover: './image/!image_none.jpg'
    },
    {
      id: 'track-ru-3',
      lang: 'ru',
      enabled: true,
      title: 'Титры',
      artist: 'Solvada',
      genre: 'rap-rnb',
      genreLabel: 'Rap',
      audioBefore: './audio/ru/(R) Rap before (Solvada - Титры).mp3',
      audioAfter: './audio/ru/(R) Rap after (Solvada - Титры).mp3',
      cover: './image/!image_none.jpg'
    },
    {
      id: 'track-ru-4',
      lang: 'ru',
      enabled: true,
      title: 'Savage',
      artist: 'None',
      genre: 'rap-rnb',
      genreLabel: 'Rap Lyric',
      audioBefore: './audio/ru/(R) Rap Lyric before (None - Savage).mp3',
      audioAfter: './audio/ru/(R) Rap Lyric after (None - Savage).mp3',
      cover: './image/!image_none.jpg'
    },
  ],
  servicesData: [
    {
      id: 'mixing',
      isPopular: false,
      titleRu: 'Сведение Мультитрека',
      titleEn: 'Multitrack Mixing',
      descRu: 'Идеальный баланс, глубина и мощь. Микс, который звучит дорого и готов к мастерингу.',
      descEn: 'Perfect balance, depth, and punch. A mix that sounds premium and is ready for mastering.',
      priceRu: 'от 3 500 ₽',
      priceEn: 'from $110',
      featuresRu: [
        'Обработка до 20 мультитрек-дорожек',
        'Ручной тюнинг и ритмическая коррекция вокала',
        '3 бесплатные итерации правок',
        'Стерео WAV (32-bit) + Минус и Акапелла'
      ],
      featuresEn: [
        'Up to 20 tracks processed',
        'Manual vocal tuning & timing correction',
        '3 complimentary revision rounds',
        'Stereo WAV (32-bit) + Instrumental & Acapella'
      ],
      aboutRu: 'Сведение — это сбалансировать все дорожки трека: вокал, бит, бас и инструменты — в один цельный, мощный и чистый микс. Я убираю частотные конфликты, выстраиваю баланс громкостей и делаю так, чтобы каждый элемент звучал на своём месте.',
      aboutEn: 'Mixing means balancing all the tracks in your song — vocals, beat, bass and instruments — into one cohesive, powerful, clean mix. I resolve frequency clashes, balance the levels and make sure every element sits exactly where it belongs.'
    },
    {
      id: 'mix-master',
      isPopular: true,
      titleRu: 'Сведение + Мастеринг<br>(Полный пакет)',
      titleEn: 'Mixing + Mastering<br>(Full Package)',
      descRu: 'От мультитреков до готового релиза. Всё в одном пакете. Громкий, сбалансированный трек за 3 дня.',
      descEn: 'From raw multitracks to a release-ready master. All in one package. Loud, balanced track in 3 days.',
      priceRu: 'от 5 500 ₽',
      priceEn: 'from $150',
      featuresRu: [
        'Всё, что входит в «Сведение»',
        'Всё, что входит в «Мастеринг»',
        'Обработка до 40 мультитрек-дорожек',
        'Приоритетный срок выполнения (до 3 дней)'
      ],
      featuresEn: [
        'Everything from the Mixing package',
        'Everything from the Mastering package',
        'Up to 40 tracks processed',
        'Priority turnaround (up to 3 days)'
      ],
      aboutRu: 'Полный пакет — это путь от сырых мультитреков до готового к релизу мастера. Я свожу ваш трек, а затем финально его обрабатываю, чтобы он звучал громко, плотно и конкурентно на всех площадках — за один заход и без лишних согласований.',
      aboutEn: 'The full package is the journey from raw multitracks to a release-ready master. I mix your track and then give it the final mastering treatment so it sounds loud, dense and competitive on every platform — all in one pass, with no extra back-and-forth.'
    },
    {
      id: 'mastering',
      isPopular: false,
      titleRu: 'Стерео Мастеринг',
      titleEn: 'Stereo Mastering',
      descRu: 'Финальная полировка. Ширина, глубина и громкость под ваш референс. Готово для всех стримингов.',
      descEn: 'Final polish. Width, depth, and loudness matched to your reference. Ready for all streaming platforms.',
      priceRu: 'от 2 000 ₽',
      priceEn: 'from $40',
      featuresRu: [
        'Контроль микса на студийных и бытовых системах',
        'Коррекция частотного баланса и динамики',
        'Контроль Mid-Side составляющей микса',
        'Готовые файлы для всех стримингов'
      ],
      featuresEn: [
        'Playback check on studio monitors and consumer sound systems',
        'Frequency balance & dynamics control',
        'Mid/Side balance control',
        'Distribution-ready streaming masters'
      ],
      aboutRu: 'Мастеринг — это финальная обработка уже сведённого микса. Я выстраиваю частотный баланс и динамику, добавляю ширину и глубину, а также привожу громкость к стандартам стримингов, чтобы трек звучал дорого и уверенно рядом с мировыми релизами.',
      aboutEn: 'Mastering is the final treatment of an already mixed track. I shape the frequency balance and dynamics, add width and depth, and match the loudness to streaming standards so your song sounds premium and confident next to world-class releases.'
    }
  ],

  // Данные калькулятора стоимости услуг: раздел #priceCalcShowcase на всех
  // устройствах читает одно и то же.
  // Длительность — надбавка к цене сведения: 2–3 мин без доплаты, 4 мин
  // +500 ₽, 5 мин +1000 ₽; 1 мин и 6+ мин считаются индивидуально
  // (individual: true).
  // Цены: RU — рубли, EN — доллары (шкала согласована с карточками услуг).
  priceCalc: {
    defaultMinutes: 3,
    durations: [
      { minutes: 1, label: '1', individual: true },
      { minutes: 2, label: '2', priceRu: 0, priceEn: 0 },
      { minutes: 3, label: '3', priceRu: 0, priceEn: 0 },
      { minutes: 4, label: '4', priceRu: 500, priceEn: 10 },
      { minutes: 5, label: '5', priceRu: 1000, priceEn: 20 },
      { minutes: 6, label: '6+', individual: true }
    ],
    options: [
      { id: 'mixing', priceRu: 3500, priceEn: 110 },
      { id: 'mastering', priceRu: 2000, priceEn: 40 },
      { id: 'vocalRhythm', priceRu: 1000, priceEn: 20 },
      { id: 'trackout', priceRu: 1000, priceEn: 20 },
      { id: 'vocalNotes', priceRu: 1500, priceEn: 30 }
    ],
    // Срочность — НЕ в options: по options строится список услуг в анкете, и
    // лишний элемент попал бы туда как услуга. Здесь она отдельной записью:
    // в анкете это своя галочка, а в смету и в текст заявки её добавляет
    // js/calculator.js → calculatePriceCalcTotal / buildCalcOrderText.
    // Цена — как в FAQ: срочный заказ (1–2 дня). Долларовая надбавка ниже
    // рублёвой по курсу сайта ($1 = 50 ₽): 5000 ₽ ≈ $100, но для зарубежных
    // клиентов держим $80.
    rush: { id: 'rush', priceRu: 5000, priceEn: 80 },
    // Сколько исполнителей (фит) — цена за количество людей в работе.
    // 1 — без доплаты, 2 — +3000 ₽, 3 — +5000 ₽, 4 и больше — индивидуально
    // (individualFrom). Доллары — по той же шкале 50 ₽ = $1, что у options.
    performers: {
      min: 1,
      max: 4,
      individualFrom: 4,
      prices: [
        { count: 2, priceRu: 3000, priceEn: 60 },
        { count: 3, priceRu: 5000, priceEn: 100 }
      ]
    }
  },

  faqData: [
    {
      qRu: 'Почему стоит выбрать именно меня?',
      qEn: 'Why choose me?',
      aRu: 'Мой опыт — это не только 6+ лет сведения и мастеринга, но и написания аранжировок. Благодаря этому я могу и контролировать качество на всех этапах создания музыки и давать советы по его улучшению.<br/><br/>Я не просто делаю «громко и чисто». Я слышу трек целиком и понимаю, что нужно именно вашему жанру, настроению и материалу. Вы получаете не просто сведение, а профессиональный взгляд на ваш трек со всех сторон.<br/><br/>Моя задача — чтобы ваш трек звучал на уровне мировых релизов, был конкурентным на стримингах и цеплял слушателя с первой секунды.' + FAQ_PROMO_RU,
      aEn: 'My background spans not only 6+ years of mixing and mastering, but also music arrangement. This allows me to maintain quality control at every stage of music production and provide expert guidance to elevate your sound.<br/><br/>I don\'t just make tracks "loud and clean." I hear the big picture and know exactly what your specific genre, mood, and material need. You get more than just a mix — you get a comprehensive, professional perspective on your music.<br/><br/>My goal is to make your track sound stand alongside world-class releases, remain competitive across all streaming platforms, and hook the listener from the very first second.' + FAQ_PROMO_EN
    },
    {
      qRu: 'Как происходит процесс работы?',
      qEn: 'How does the process work?',
      aRu: 'Весь процесс делится на 4 этапа:<br/><br/>1 - Заявка и ТЗ. Вы присылаете мультитреки, референсы и техническое задание (как его правильно оформить, смотрите в следующем вопросе).<br/><br/>2 - Старт. Я слушаю материал, называю цену и срок. После вашей 50% предоплаты начинаю работу.<br/><br/>3 - Черновой микс и правки. Через 2–3 дня вы получаете MP3-черновик. Слушаете, пишете замечания. Я вношу правки (до 3-х итераций включительно).<br/><br/>4 - Финал. После утверждения микса вы оплачиваете оставшиеся 50%, я делаю мастеринг и отправляю готовые WAV и MP3 файлы.' + FAQ_PROMO_RU,
      aEn: 'The process is divided into 4 stages:<br/><br/>1 - Request & Brief. You send multitracks, reference tracks, and technical requirements (see the next question for details).<br/><br/>2 - Kickoff. I listen to your material, provide a quote, and set a completion date. Work begins once a 50% deposit is made.<br/><br/>3 - Draft Mix & Revisions. Within 2–3 days, you receive an MP3 preview. You listen and provide feedback, and I apply your adjustments (up to 3 revision rounds included).<br/><br/>4 - Final Delivery. Once the mix is approved, you pay the remaining 50%. I complete the final mastering and deliver your WAV and MP3 files.' + FAQ_PROMO_EN
    },
    {
      qRu: 'Как правильно оформить Техническое Задание?',
      qEn: 'How do I prepare a Technical Brief?',
      aRu: 'Максимально подробно опишите ваше видение финального результата:<br/><br/>1 - Референсы. 2–3 трека других исполнителей файлом (или ссылкой), чей звук вам нравится. Это может быть бас из одного трека, вокал из другого, общая атмосфера из третьего. Я слушаю и понимаю, куда двигаться.<br/><br/>2 - Характер и описание. Подробно опишите, как вы видите финальный результат: что вы точно хотите сохранить или наоборот убрать. Например, чтобы вокал звучал ближе, а барабаны мощнее. Расскажите про энергетику трека, какие моменты должны цеплять слушателя в первую очередь.<br/><br/>3 - Дополнительная информация. Если есть что-то важное, что я должен знать о записи: например, трек записан в домашних условиях, есть шумы или артефакты, которые вы не можете перезаписать. Или, наоборот, вы гордитесь какой-то партией и хотите, чтобы она звучала ярко. Также укажите, если у вас есть дедлайн — я учту это при планировании работы.' + FAQ_PROMO_RU,
      aEn: 'Describe your vision for the final result in as much detail as possible:<br/><br/>1 - References. Send 2–3 tracks by other artists as files (or links) whose sound you admire. It could be the bass from one track, the vocal treatment from another, or the general vibe from a third. This helps me understand the target sonic direction.<br/><br/>2 - Character & Description. Detail what you want to achieve: what to preserve or remove. For instance, if you want vocals upfront or drums punchier. Explain the track\'s energy and which elements should grab the listener\'s attention first.<br/><br/>3 - Additional Info. Mention anything critical about the recording: e.g., if it was recorded at home with background noise or artifacts you can\'t re-record. Conversely, highlight any specific parts you\'re proud of and want featured prominently. Please mention if you have a tight deadline so I can plan accordingly.' + FAQ_PROMO_EN
    },
    {
      qRu: 'Входят ли в стоимость правки?',
      qEn: 'Are revisions included in the price?',
      aRu: 'Да, в стоимость входит 3 итерации правок.<br/><br/>Это означает, что после получения чернового микса вы можете прислать список замечаний. Я вношу правки, вы слушаете обновлённую версию и при необходимости отправляете новый список. Так до трёх раз.<br/><br/>Важные правила:<br/><br/>1 - Замечания лучше присылать одним общим списком, а не по одному сообщению в день, при надобности указывайте чёткие тайминги, куда нужно вносить правку. Так мы не тратим время зря.<br/><br/>2 - Если после трёх итераций вы всё ещё недовольны — дальнейшие правки оплачиваются отдельно: одна итерация правок — 500₽.' + FAQ_PROMO_RU,
      aEn: 'Yes, the price includes 3 rounds of revisions.<br/><br/>This means after receiving the initial draft, you can send a list of feedback. I update the mix, you review the new version, and if necessary, submit another list — up to three times.<br/><br/>Important Guidelines:<br/><br/>1 - Please consolidate your feedback into a single organized list (with specific timestamps where adjustments are needed) rather than sending separate messages daily. This saves valuable time.<br/><br/>2 - If additional revisions are needed after 3 rounds, further changes are billed separately at $10 per revision round.' + FAQ_PROMO_EN
    },
    {
      qRu: 'Какой срок выполнения заказа?',
      qEn: 'What is the estimated turnaround time?',
      aRu: 'Стандартный срок — от 3 до 5 рабочих дней на один трек.<br/><br/>Время зависит от количества дорожек и сложности материала. Точную дату я называю после того, как послушаю ваши мультитреки.<br/><br/>Если нужно быстрее — я могу сделать трек за 24–48 часов. Стоимость срочного заказа увеличивается на 5000₽.' + FAQ_PROMO_RU,
      aEn: 'Standard turnaround is from 3 to 5 business days per track.<br/><br/>Delivery time depends on track count and complexity. I will provide an exact timeframe after reviewing your multitrack stems.<br/><br/>If you are in a rush, express delivery (24–48 hours) is available with a $80 rush fee.' + FAQ_PROMO_EN
    },
  ],

  /* ── Отзывы (секция #reviews) ──────────────────────────────────────────
     Структура одного отзыва:
       name     — имя автора: показывается как есть в обеих версиях сайта
                  (имена не переводим);
       url      — ссылка на страницу автора (открывается в новой вкладке);
       avatar   — фото: локальный файл из image\reviews\ (WebP 96x96, имя
                  латиницей по имени автора) — внешних ссылок нет;
       textRu / textEn — текст отзыва. Английский — перевод, поэтому в
                  EN-версии под текстом стоит пометка reviews.translated.
     Порядок в массиве = раскладка по лентам: чётные отзывы (индексы 0, 2, 4…)
     уходят в верхнюю бегущую ленту, нечётные — в нижнюю (js/reviews.js → renderReviews()).
     Длинные отзывы стоят так, чтобы попадать в верхнюю ленту: у них в ленте есть
     подпись «Читать далее…», и увидеть их нужно первыми. */
  reviewsData: [
    {
      name: 'Артём Фартович',
      url: 'https://vk.ru/gel_genius',
      avatar: './image/reviews/artem-fartovich.webp',
      textRu: 'Делаем с ником уже несколько месяцев треки,пока только начинаем понимать друг друга,что я хочу и как я это вижу и как видит он это (мне важно услышать мнение человека у которого опыта много лет),поэтому мы работаем уже несколько месяцев и будем работать дальше. Уникальный звукоинженер,ко всем найдет подход и всегда всех услышит+на своем опыте предложит что то свое(в лучшую сторону естественно)🕊🤝',
      textEn: 'We\'ve been making tracks together for a few months now, and we\'re only starting to understand each other — what I want, how I see it and how he sees it (it matters to me to hear the opinion of someone with many years of experience), so we\'ve been working together for several months and will keep going. A unique sound engineer: he finds an approach to everyone, always listens to you, and from his own experience suggests something of his own (for the better, of course)🕊🤝'
    },
    {
      name: 'Трамс Трамс',
      url: 'https://vk.ru/id239096362',
      avatar: './image/reviews/trams-trams.webp',
      textRu: 'Качественно свёл и довёл до ума сырой продукт 10/10',
      textEn: 'Mixed it with quality and polished the raw product to perfection 10/10'
    },
    {
      name: 'Артур Голдин',
      url: 'https://vk.ru/needrate',
      avatar: './image/reviews/artur-goldin.webp',
      textRu: 'Ник максимально заинтересован в том, чтобы работа удовлетворила и задает правильные вопросы. Понимание и реализация твоих пожеланий происходит очень быстро, с первого раза. При этом может предложить что-то свое и это с большой долей вероятности тебе понравится! Заточен на взаимопонимание, а именно поэтому работа будет 100% качественной и более чем удовлетворительной. Рекомендация безоговорочная 👍',
      textEn: 'Nick is genuinely invested in making sure the work satisfies you, and he asks the right questions. He understands and implements your wishes very fast, right from the first try. At the same time he can suggest something of his own, and chances are you\'ll love it! He\'s all about mutual understanding — which is exactly why the work comes out 100% quality and more than satisfactory. Unconditional recommendation 👍'
    },
    {
      name: 'Владимир Битков',
      url: 'https://vk.ru/mir_podbit_99',
      avatar: './image/reviews/vladimir-bitkov.webp',
      textRu: 'Отзывчивый внимательный человек. Не забивает болт, а подсказывает как улучшить качество записи. Делает свое дело, респект за работу 👍',
      textEn: 'A responsive and attentive person. He doesn\'t blow you off — he tells you how to improve your recording quality. He does his job. Respect for the work 👍'
    },
    {
      name: 'Иман Мамедов',
      url: 'https://vk.ru/holdthesnow',
      avatar: './image/reviews/iman-mamedov.webp',
      textRu: 'Звукорежиссер придумывает авторские фишки в проекте, который сводит, а также доводит качество звука до максимума, используя всё то, что знает и умеет. По необходимости ответственно подходит к внесению правок, если ты в состоянии их грамотно сформулировать. Рекомендую, здесь работают по совести и от сердца.',
      textEn: 'The sound engineer comes up with his own signature touches in the project he\'s mixing, and he pushes the sound quality to the max, using everything he knows and can do. When needed, he takes revisions seriously — as long as you\'re able to formulate them clearly. I recommend him: here they work honestly and from the heart.'
    },
    {
      name: 'Артём Фирсов',
      url: 'https://vk.ru/firsov998',
      avatar: './image/reviews/artem-firsov.webp',
      textRu: 'Спасибо Ник, очень общительный и хорошо делает свою работу🙂',
      textEn: 'Thanks Nick, very communicative and does his job well🙂'
    },
    {
      name: 'Олег Ломтев',
      url: 'https://vk.ru/kt0_g0v0rit',
      avatar: './image/reviews/oleg-lomtev.webp',
      textRu: 'Я балдею. Это высший пилотаж. Ник реально знает свое дело. Этот Мужик, с большой буквы, настоящий колдун. Гарри Гудини нервно курит в сторонке. Он помог вывести трек на совершенно иной уровень. Если вам нужен адекватный звукорежиссер, который выслушает ваши пожелания и накинет, при необходимости, своих СВЕЖИХ идей - то вы по адресу. Подведу итоги. Николаса предлагаю возвести в лик святых, отдать ему грэмми и ежегодно проводить праздник в его честь во всем мире. У меня все. Спасибо! Ник, ты лучший!',
      textEn: 'I\'m blown away. This is top-class work. Nick really knows his craft. This man — with a capital M — is a real wizard. Harry Houdini is nervously smoking on the sidelines. He helped take the track to a completely different level. If you need an adequate sound engineer who will listen to your wishes and, when needed, throw in his own FRESH ideas — you\'re in the right place. To sum up: I suggest we canonize Nicholas, hand him a Grammy and hold a worldwide holiday in his honor every year. That\'s all from me. Thank you! Nick, you\'re the best!'
    },
    {
      name: 'Иван Терсков',
      url: 'https://vk.ru/montesori2013',
      avatar: './image/reviews/ivan-terskov.webp',
      textRu: 'Этот человек, сделал просто мощнейшую пушку, бля, однозначно знает что и как нужно!!!!! Респект!!!!',
      textEn: 'This guy made an absolutely killer banger, damn, he definitely knows what and how it should be done!!!!! Respect!!!!'
    },
    {
      name: 'Руслан Беспяткин',
      url: 'https://vk.ru/deadboyclub_official',
      avatar: './image/reviews/ruslan-bespyatkin.webp',
      textRu: 'Парень-мастер своего дела, работой остался доволен, всегда подсказывал, инициативу проявлял. Отвечает всегда быстро и по делу, никогда не игнорил, списывается даже на не рабочие темы. Ник-профессионал в своем деле, советую каждому с ним поработать!)',
      textEn: 'The guy is a true master of his craft. I was happy with the work: he always gave advice and took initiative. He always replies fast and to the point, never ignores you, and will even chat about non-work stuff. Nick is a professional in his field — I recommend everyone work with him!)'
    },
    {
      name: 'Kira Daon',
      url: 'https://vk.ru/kira_daon',
      avatar: './image/reviews/kira-daon.webp',
      textRu: 'Послушал песню, похвалил 😱 и дал советы? Да ещё и поделился интересным контентом по теме?😳 Приятное знакомство, удачи студии и его участникам от группы Sphecidae Ltd.!',
      textEn: 'He listened to the song, praised it 😱 and gave advice? And even shared some interesting content on the subject?😳 A pleasant acquaintance. Good luck to the studio and its members from the band Sphecidae Ltd.!'
    },
    {
      name: 'Валерий Шакиров',
      url: 'https://vk.ru/tungaionga',
      avatar: './image/reviews/valeriy-shakirov.webp',
      textRu: 'Работаю с Ником не первый месяц, каждый раз остаюсь доволен, своих денег работа точно стоит, но больше подмечу креативный подход в разным моментах работы, свои фишки, недостоющим музыкантам неких тонкостей в создании песни, точно сюда. А так, пока не попробуешь, не узнаешь, твой ли это звукорежиссер) Мир 😌',
      textEn: 'I\'ve been working with Nick for more than a month now, and I\'m happy every single time. The work is definitely worth the money, but what I\'d highlight most is the creative approach at different stages of the job, his own little tricks — musicians who are missing certain finer points of song creation, come here. Otherwise you won\'t know if he\'s your sound engineer until you try) Peace 😌'
    },
    {
      name: 'Emil Che',
      url: 'https://vk.ru/blckdhood_q',
      avatar: './image/reviews/emil-che.webp',
      textRu: 'Он действительно делает то что нужно🔥 Если где-то что-то не так подскажет) Обращайтесь не пожалеете',
      textEn: 'He really does what\'s needed🔥 If something is off somewhere, he\'ll point it out) Get in touch, you won\'t regret it'
    },
    {
      name: 'Евгений Вохманов',
      url: 'https://vk.ru/fakehoodo',
      avatar: './image/reviews/evgeniy-vohmanov.webp',
      textRu: 'Огромный респект, знает своё дело 🤙🏻🔥',
      textEn: 'Huge respect, he knows his craft 🤙🏻🔥'
    },
    {
      name: 'Виталий Витальев',
      url: 'https://vk.ru/lunatictonight',
      avatar: './image/reviews/vitaliy-vitaliev.webp',
      textRu: 'Огонь🔥',
      textEn: 'Fire🔥'
    },
    {
      name: 'Надежда Придёт',
      url: 'https://vk.ru/nadezhdapridetlabel',
      avatar: './image/reviews/nadezhda-pridyot.webp',
      textRu: 'Интересная обработка. Мне понравилась работа, очень быстро сделал 👍🏻❤🔥',
      textEn: 'Interesting treatment. I liked the work, he did it very fast 👍🏻❤🔥'
    },
    {
      name: 'Даниил Ломейко',
      url: 'https://vk.ru/lom_0_9',
      avatar: './image/reviews/daniil-lomeyko.webp',
      textRu: 'Хорошая работа🔥',
      textEn: 'Good work🔥'
    },
    {
      name: 'Владислав Иларионов',
      url: 'https://vk.ru/vladbezdat',
      avatar: './image/reviews/vladislav-ilarionov.webp',
      textRu: 'Работаю уже на постоянке с автором, очень сговорчив, вежлив и профессионален. На заказ сделает, что хотите)',
      textEn: 'I already work with the author on a regular basis — he\'s very accommodating, polite and professional. He\'ll make whatever you order)'
    },
    {
      name: 'Антон Федосов',
      url: 'https://vk.ru/afamc',
      avatar: './image/reviews/anton-fedosov.webp',
      textRu: 'Парень знает своё дело, респект! Хорошо, качественно свёл трек 🤝 Смело обращайтесь, рекомендую !',
      textEn: 'The guy knows his craft, respect! He mixed the track well and with quality 🤝 Reach out without hesitation, I recommend him!'
    },
    {
      name: 'Эльдар Хисматуллин',
      url: 'https://vk.ru/hismaruu',
      avatar: './image/reviews/eldar-hismatullin.webp',
      textRu: 'Наконец-то я его нашел, сделал все качественно, прям как хотел, хотя даже не объяснял чего хочу 😁 очень доволен , теперь я тут постоянный клиент )',
      textEn: 'I finally found him. He did everything with quality, exactly how I wanted — even though I never even explained what I wanted 😁 Very happy, I\'m a regular client here now )'
    },
    {
      name: 'Алекс Лобанов',
      url: 'https://vk.ru/chego_blyea',
      avatar: './image/reviews/aleksey-lobanov.webp',
      textRu: 'Очень интересное сведение, звукер чувствует и создаёт очень классную атмосферу, респектов!',
      textEn: 'A very interesting mix — the sound guy feels and creates a really cool atmosphere, respect!'
    },
    {
      name: 'Тимур Чмара',
      url: 'https://vk.ru/timurchmara',
      avatar: './image/reviews/timur-chmara.webp',
      textRu: 'Спасибо Ник, отличная проработка песни и качество!',
      textEn: 'Thanks Nick, excellent song work and quality!'
    },
    {
      name: 'Егор Абрамов',
      url: 'https://vk.ru/hurdleast',
      avatar: './image/reviews/egor-abramov.webp',
      textRu: 'Идеальное соотношение цены и качества, оперативное обслуживание. Рекомендую к сотрудничеству',
      textEn: 'A perfect price-to-quality ratio with prompt service. I recommend him for collaboration'
    },
    {
      name: 'Ульяна Крус',
      url: 'https://vk.ru/ulyana.krus',
      avatar: './image/reviews/ulyana-krus.webp',
      textRu: 'ааааа, это просто пушка!!!! офигенный, талантливый человечек! ТОЛЬКО у него заказывать! реально круто))))))))',
      textEn: 'aaah, this is just a banger!!!! an awesome, talented guy! Order ONLY from him! really cool))))))))'
    },
    {
      name: 'Sirafim Sudnev',
      url: 'https://vk.ru/saimon_original',
      avatar: './image/reviews/sirafim-sudnev.webp',
      textRu: 'Ваййй❤🔥❤🔥❤🔥 паблик ебейший !! Биты огонь🔥🔥❤ админ и автор🥰красавчик💋 буду работать дальше☺',
      textEn: 'Wooow❤🔥❤🔥❤🔥 the page is awesome!! The beats are fire🔥🔥❤ the admin and author🥰a stunner💋 I\'ll keep working with him☺'
    },
    {
      name: 'Иман Мамедов',
      url: 'https://vk.ru/holdthesnow',
      avatar: './image/reviews/iman-mamedov.webp',
      textRu: 'Работали с Ником около года назад, недавно снова списались… Пиздец. Таких boost’ов в качестве я не видел давно, при этом в общении и своём подходе к делу Ник остался таким же приятным и компетентным. Очень рекомендую!',
      textEn: 'We worked with Nick about a year ago, and recently got back in touch… Damn. I haven\'t seen such boosts in quality in a long time, and at the same time Nick has stayed just as pleasant and competent in communication and in his approach to the work. Highly recommend!'
    }
  ]
};
