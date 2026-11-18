/* =============================================
   UKRAINIAN CHAPTER CONTENT — content-chapters-uk.js
   Wird nach content-translations.js geladen und ersetzt
   window.CONTENT_UK.chapters vollständig (9 Kapitel pro Pfad).
   Regeln: Blocknamen (b('…')), Menü-Kategorien und Ablaufdiagramm-Daten
   bleiben deutsch (der MakeCode-Editor ist deutsch); erklärender Text ist ukrainisch.
   ============================================= */

window.CONTENT_UK = window.CONTENT_UK || {};

window.CONTENT_UK.chapters = (function () {

  /* Hilfsfunktion: MakeCode-Block hervorheben */
  const b = (t) => `<span class="calliope-block">${t}</span>`;

  /* ---------- Ablaufdiagramme (Blocknamen bleiben deutsch) ---------- */
  const breathe = (ms) => [
    { a: 'zeige LEDs: großes Herz' },
    { a: `pausiere ${ms} ms`, t: 'wait' },
    { a: 'zeige LEDs: kleines Herz' },
    { a: `pausiere ${ms} ms`, t: 'wait' }
  ];

  const D = {
    sequence: (ms, symbol) => [
      { event: 'beim Start', body: [
        { a: 'zeige LEDs: Herz' },
        { a: `pausiere ${ms} ms`, t: 'wait' },
        { a: `zeige Symbol: ${symbol}` },
        { a: `pausiere ${ms} ms`, t: 'wait' },
        { a: 'Bildschirminhalt löschen' }
      ] }
    ],
    loop: (ms) => [
      { event: 'dauerhaft', loop: true, body: breathe(ms) }
    ],
    sensor: (ms, threshold) => [
      { event: 'dauerhaft', loop: true, body: [
        { if: `Lichtstärke > ${threshold}`, then: breathe(ms), else: [{ a: 'zeige Zeichenfolge "z"' }] }
      ] }
    ],
    buttons: (think) => {
      const react = (what) => [
        ...(think ? [{ a: 'pausiere 1000 ms (nachdenken)', t: 'wait' }] : []),
        { a: `zeige Symbol: ${what}` },
        { a: 'pausiere 500 ms', t: 'wait' },
        { a: 'Bildschirminhalt löschen' }
      ];
      return [
        { event: 'wenn Knopf A gedrückt', body: react('Freude') },
        { event: 'wenn Knopf B gedrückt', body: react('Fressen') },
        { event: 'dauerhaft', loop: true, body: [{ a: 'Atmen / Schlafen (wie bisher)' }] }
      ];
    },
    motors: (speed) => [
      { event: 'dauerhaft', loop: true, body: [
        { if: 'Lichtstärke > 10',
          then: [
            { if: 'Abstand (cm) > 5',
              then: [{ a: `Motor beide vorwärts Tempo ${speed}`, t: 'motor' }, { a: 'Atem-Animation' }],
              else: [{ a: 'Motor beide anhalten', t: 'motor' }] }
          ],
          else: [{ a: 'Motor beide anhalten', t: 'motor' }, { a: 'zeige Zeichenfolge "z"' }] }
      ] }
    ],
    /* Bonus: allgemeine Beispiele, nicht die Lösung */
    events: (shake) => [
      { event: 'wenn Pin P1 berührt', body: [{ a: 'zeige Symbol: überrascht' }] },
      { event: 'wenn geschüttelt', body: [{ a: shake }] },
      { event: 'dauerhaft', loop: true, body: [
        { if: 'Lautstärke > 100', then: [{ a: 'Motor: wegdrehen', t: 'motor' }] }
      ] }
    ],
    variable: [
      { event: 'dauerhaft', loop: true, body: [
        { if: 'wenn Knopf A ist geklickt', then: [
          { a: 'setze RGB-LED auf Farbe rot' },
          { a: 'ändere zaehler um 1', t: 'var' },
          { a: 'Warte, bis Knopf A losgelassen', t: 'wait' },
          { a: 'eingebaute RGB-LED ausschalten' }
        ] },
        { if: 'wenn Knopf B ist geklickt', then: [{ a: 'zeige Zahl zaehler' }] }
      ] },
      { event: 'beim Start', body: [{ a: 'setze zaehler auf 0', t: 'var' }] }
    ],
    andOr: [
      { event: 'dauerhaft', loop: true, body: [
        { if: 'Lichtstärke > 50 UND Abstand (cm) > 10',
          then: [{ a: 'Motor beide vorwärts', t: 'motor' }],
          else: [{ a: 'Motor beide anhalten', t: 'motor' }] }
      ] }
    ],
    parameter: (ms) => [
      { event: 'beim Start', body: [{ a: `setze pause auf ${ms}`, t: 'var' }] },
      { event: 'dauerhaft', loop: true, body: [
        { a: 'zeige LEDs: großes Herz' },
        { a: 'pausiere (pause) ms', t: 'wait' },
        { a: 'zeige LEDs: kleines Herz' },
        { a: 'pausiere (pause) ms', t: 'wait' }
      ] }
    ]
  };

  /* ---------- Merksätze (gleich für beide Tiere) ---------- */
  const M = {
    sequence: `<strong>Послідовність</strong> — це ряд команд, які Calliope виконує одну за одною зверху вниз.`,
    loop: `Усе в блоці <strong>dauerhaft</strong> Calliope повторює знову і знову. Це <strong>нескінченний цикл</strong>.`,
    sensor: `<strong>Сенсор</strong> вимірює щось навколо (наприклад, світло) і дає програмі число. Це <strong>введення</strong>.`,
    condition: `За допомогою <strong>wenn … dann</strong> Calliope вирішує: лише якщо умова виконується (наприклад, натиснута кнопка A), він виконує ці команди.`,
    nested: `Одна умова може бути всередині іншої (<strong>вкладена умова</strong>). Внутрішня перевіряється, лише коли виконується зовнішня.`,
    events: `Програма може реагувати на багато <strong>подій</strong>. Кожна подія отримує свій власний блок.`,
    variable: `<strong>Змінна</strong> — це комірка пам'яті з іменем. У ній Calliope запам'ятовує значення, яке може змінюватися.`,
    andOr: `У <strong>UND</strong> (і) мають виконуватися обидві умови. У <strong>ODER</strong> (або) достатньо, щоб виконувалася одна.`,
    algorithm: `<strong>Алгоритм</strong> — це точний план дій. За допомогою <strong>параметрів</strong> (наприклад, тривалості паузи) я змінюю його поведінку, не змінюючи сам хід дій.`
  };

  /* ---------- Kurze Erklärungen für die Merke-Kiste ---------- */
  const C = {
    sequence: `<p>Calliope виконує твої блоки <strong>по черзі</strong> — зверху вниз. Якщо поміняти два блоки місцями, станеться щось інше.</p>`,
    loop: `<p>Те, що стоїть у ${b('beim Start')}, відбувається лише один раз. Те, що стоїть у ${b('dauerhaft')}, після останнього блока починається знову з початку.</p>`,
    sensor: `<p>Сенсор світла дає число від <strong>0</strong> (суцільна темрява) до <strong>255</strong> (дуже яскраво). За допомогою ${b('wenn … dann … sonst')} твоя програма перевіряє це число.</p>`,
    condition: `<p>Блок ${b('wenn Knopf A gedrückt')} чекає. Лише <strong>якщо</strong> кнопку натиснули, <strong>тоді</strong> виконуються команди всередині. Блок ${b('wenn … dann … sonst')} з розділу 3 працює так само.</p>`,
    nested: `<p>Ультразвуковий сенсор вимірює відстань у см — як ехолот. Спочатку Calliope перевіряє світло. Лише коли світло, він перевіряє ще й відстань.</p>`,
    events: `<p>Твій Calliope може чекати на багато речей одночасно: кнопки, дотик, трясіння. Кожна подія запускає свій власний блок, щойно відбувається.</p>`,
    variable: `<p>Щоб Calliope міг щось запам'ятати, йому потрібна <strong>змінна</strong>: шухлядка з етикеткою, у якій лежить число. Діаграма показує приклад: лічильник рахує, скільки разів натиснули кнопку A.</p>`,
    andOr: `<p>За допомогою ${b('… und …')} і ${b('… oder …')} з категорії <strong>Logik</strong> ти поєднуєш дві умови в одну.</p>`,
    algorithm: `<p>Числа у твоїй програмі — паузи, швидкість, порогові значення — називаються <strong>параметрами</strong>. Той самий хід дій, інші параметри: інший характер.</p>`
  };

  return {

    /* ==========================================
       ЗАЄЦЬ — 9 розділів
       ========================================== */
    hare: [

      /* ---- РОЗДІЛ 1: ПРОБУДЖЕННЯ (Послідовність) — ОСНОВИ ---- */
      {
        id: 1,
        title: 'Пробудження',
        conceptLabel: 'Послідовність — Команди одна за одною',
        conceptShort: 'Послідовність',
        image: 'img/chapters/hare/h1.png',
        narrative: `<p>На маленькій платі блимає світло. Це заєць — не з хутра, а зі світла й струму. Його щойно увімкнули, і він хоче показати: <em>Ось я!</em></p>`,
        problem: `<p>Як змусити Calliope mini показувати різні LED-малюнки <strong>один за одним</strong>?</p>`,
        concept: C.sequence,
        merksatz: M.sequence,
        diagram: D.sequence(500, 'Pfeil ↑'),
        guidedTask: {
          title: 'Твій заєць подає перші ознаки життя',
          steps: [
            { title: 'Відкрий редактор',
              text: `Перейди на <a href="https://makecode.calliope.cc" target="_blank" rel="noopener">makecode.calliope.cc</a> і натисни <strong>Neues Projekt</strong>. Дай проєкту назву.` },
            { title: 'Покажи серце',
              text: `Перетягни ${b('zeige LEDs')} з категорії <strong>Grundlagen</strong> у ${b('beim Start')}. Клацай по світлодіодах, доки не вийде серце.` },
            { title: 'Додай паузу',
              text: `Перетягни ${b('pausiere (ms)')} з категорії <strong>Grundlagen</strong> під нього. Постав <strong>500</strong> — заєць швидкий!` },
            { title: 'Покажи стрілку',
              text: `Перетягни ${b('zeige Symbol')} під нього й обери стрілку вгору. Потім знову ${b('pausiere (ms) 500')}.` },
            { title: 'Очисти екран',
              text: `Перетягни ${b('Bildschirminhalt löschen')} на самий низ.` },
            { title: 'Перевір свою програму',
              text: `Натисни ▶ у симуляторі. Спочатку серце, потім стрілка, а потім усе темно? Це твоя <strong>послідовність</strong>!`,
              textHw: `Натисни <strong>Herunterladen</strong> і перетягни файл на свій Calliope mini. Спочатку серце, потім стрілка, а потім усе темно? Це твоя <strong>послідовність</strong>!` }
          ]
        }
      },

      /* ---- РОЗДІЛ 2: ДИХАННЯ (Нескінченний цикл) — ОСНОВИ ---- */
      {
        id: 2,
        title: 'Дихання',
        conceptLabel: 'Нескінченний цикл',
        conceptShort: 'Цикл',
        image: 'img/chapters/hare/h2.png',
        narrative: `<p>Твій заєць показався — а потім знову затих. Але живі істоти не просто зупиняються. Вони дихають, знову і знову. А заєць дихає швидко!</p>`,
        problem: `<p>Як зробити так, щоб заєць дихав <strong>безперервно</strong>?</p>`,
        concept: C.loop,
        merksatz: M.loop,
        diagram: D.loop(300),
        guidedTask: {
          title: 'Серцебиття зайця',
          steps: [
            { title: 'Відкрий свій проєкт',
              text: 'Відкрий свій проєкт з розділу 1.' },
            { title: 'Знайди блок dauerhaft',
              text: `Блок ${b('dauerhaft')} уже є в редакторі. Усе, що в ньому, повторюється без кінця.` },
            { title: 'Покажи велике серце',
              text: `Перетягни ${b('zeige LEDs')} у ${b('dauerhaft')}. Намалюй велике серце.` },
            { title: 'Пауза — вдих',
              text: `Додай ${b('pausiere (ms)')} і постав <strong>300</strong>. Заєць дихає швидко!` },
            { title: 'Покажи маленьке серце',
              text: `Додай ще один ${b('zeige LEDs')}. Намалюй маленьке серце — це видих.` },
            { title: 'Пауза — видих',
              text: `Додай ще раз ${b('pausiere (ms) 300')}.` },
            { title: 'Спостерігай',
              text: 'Запусти симулятор. Велике, мале, велике, мале … Твій заєць дихає!',
              textHw: 'Завантаж програму на свій Calliope mini. Велике, мале, велике, мале … Твій заєць дихає!' }
          ]
        }
      },

      /* ---- РОЗДІЛ 3: СПРИЙНЯТТЯ (Сенсори) — ОСНОВИ ---- */
      {
        id: 3,
        title: 'Сприйняття',
        conceptLabel: 'Введення та сенсори',
        conceptShort: 'Сенсори',
        image: 'img/chapters/hare/h3.png',
        narrative: `<p>Твій заєць дихає і вдень, і вночі. Але справжні зайці сплять, коли темно. У твого Calliope є <strong>сенсор світла</strong> — завдяки йому заєць відчуває, світло чи темно. Йому вистачає навіть трохи світла.</p>`,
        problem: `<p>Твій заєць має дихати, лише коли <strong>світло</strong>. У темряві він має спати.</p>`,
        concept: C.sensor,
        merksatz: M.sensor,
        diagram: D.sensor(300, 50),
        guidedTask: {
          title: 'Заєць бачить світло',
          steps: [
            { title: 'Познайомся із сенсором',
              text: `У категорії <strong>Eingabe</strong> ти знайдеш ${b('Lichtstärke')}. Цей блок дає число.` },
            { title: 'Покажи яскравість світла',
              text: `Перетягни ${b('zeige Zahl')} у ${b('dauerhaft')} і встав у нього ${b('Lichtstärke')}. Перевір: як змінюється число?` },
            { title: 'Підготуй умову',
              text: `Прибери ${b('zeige Zahl')} звідти. Перетягни ${b('wenn … dann … sonst')} з категорії <strong>Logik</strong> у ${b('dauerhaft')}.` },
            { title: 'Встанови порогове значення',
              text: `Збери умову ${b('Lichtstärke > 50')}. Порівняння ти знайдеш у категорії <strong>Logik</strong>.` },
            { title: 'Додай анімацію неспання',
              text: 'Перенеси свою анімацію дихання (велике серце, пауза, мале серце, пауза) у частину <strong>dann</strong>.' },
            { title: 'Додай режим сну',
              text: `У частину <strong>sonst</strong> додай ${b('zeige Zeichenfolge "z"')}. Заєць спить.` },
            { title: 'Перевір зі світлом і тінню',
              text: 'Постав у симуляторі низьку яскравість світла → заєць спить. Постав високу → він прокидається.',
              textHw: 'Завантаж програму. Закрий сенсор → заєць спить. Увімкни світло → він прокидається.' }
          ]
        }
      },

      /* ---- РОЗДІЛ 4: РІШЕННЯ (Якщо-Тоді) — ОСНОВИ ---- */
      {
        id: 4,
        title: 'Рішення',
        conceptLabel: 'Умови — Якщо-Тоді',
        conceptShort: 'Якщо-Тоді',
        image: 'img/chapters/hare/h4.png',
        narrative: `<p>Твій заєць прокидається, коли світає. Тепер він має реагувати на тебе: <strong>кнопка A</strong> означає погладити, <strong>кнопка B</strong> — погодувати. Заєць реагує миттєво.</p>`,
        problem: `<p>Твій заєць має показувати щось одне, коли його гладять (A), і щось інше, коли годують (B), — а між цим дихати далі.</p>`,
        concept: C.condition,
        merksatz: M.condition,
        diagram: D.buttons(false),
        guidedTask: {
          title: 'Заєць вчиться розрізняти',
          steps: [
            { title: 'Кнопка A: погладити',
              text: `Перетягни ${b('wenn Knopf A gedrückt')} з категорії <strong>Eingabe</strong> на вільне місце.` },
            { title: 'Покажи радість',
              text: `Як твій заєць виражає радість? Встав у блок LED-малюнок або символ. Потім ${b('pausiere (ms) 500')} і ${b('Bildschirminhalt löschen')}.` },
            { title: 'Кнопка B: погодувати',
              text: `Витягни ще один ${b('wenn Knopf A gedrückt')} і переключи його на <strong>B</strong>.` },
            { title: 'Покажи, як він їсть',
              text: 'Що показує твій заєць, коли їсть? Обери інший малюнок, ніж для A. Пауза й очищення — як раніше.' },
            { title: 'Збережи дихання',
              text: `Твій блок ${b('dauerhaft')} лишається як є. Так заєць дихає далі.` },
            { title: 'Перевір обидві кнопки',
              text: 'Натисни в симуляторі A і B. Заєць радіє, їсть — а між цим дихає далі.',
              textHw: 'Завантаж програму й натисни A і B на своєму Calliope mini.' }
          ]
        }
      },

      /* ---- РОЗДІЛ 5: РУХ (Мотори + ультразвук) — ОСНОВИ ---- */
      {
        id: 5,
        title: 'Рух',
        conceptLabel: 'Мотори та ультразвук',
        conceptShort: 'Мотори',
        image: 'img/chapters/hare/h5.png',
        narrative: `<p>Твій заєць уміє дихати, бачити й реагувати — але сидить на місці. З <strong>Motion Kit</strong> він отримує колеса й <strong>ультразвуковий сенсор</strong>, який вимірює відстані.</p>`,
        problem: `<p>Твій заєць має рушати, коли світло, — але зупинятися, коли перед ним перешкода.</p>`,
        concept: C.nested,
        merksatz: M.nested,
        diagram: D.motors(200),
        guidedTask: {
          title: 'Заєць вчиться рухатися',
          steps: [
            { title: 'Завантаж розширення MotionKit',
              text: 'Відкрий свій проєкт. Натисни <strong>Erweiterungen</strong> і обери <strong>MotionKit (V2)</strong>. Нові блоки ти знайдеш у категорії <strong>MotionKit</strong>. Його немає в списку? Встав посилання <a href="https://github.com/tinysuperlab/MotionKitV2" target="_blank" rel="noopener">github.com/tinysuperlab/MotionKitV2</a> у поле пошуку.' },
            { title: 'Зміни умову світла',
              text: `У ${b('dauerhaft')} уже є ${b('wenn Lichtstärke > 50 dann … sonst')}. Зміни число на <strong>10</strong>.` },
            { title: 'Рушай, коли світло',
              text: `Встав ${b('Motor beide Richtung vorwärts Tempo 200')} з категорії <strong>MotionKit</strong> у частину <strong>dann</strong>, над анімацією дихання.` },
            { title: 'Зупинись у темряві',
              text: `Встав ${b('Motor beide anhalten')} у частину <strong>sonst</strong>, до свого «z». Перевір: темно → заєць зупиняється.` },
            { title: 'Додай другу умову',
              text: `Перетягни новий ${b('wenn … dann … sonst')} <strong>у частину dann</strong>. Умова: ${b('Ultraschallsensor cm > 5')} (з категорії <strong>MotionKit</strong>).` },
            { title: 'Розклади блоки',
              text: `Перенеси ${b('Motor beide … vorwärts')} і анімацію дихання у <strong>внутрішню частину dann</strong>. У <strong>внутрішню частину sonst</strong> піде ${b('Motor beide anhalten')}.` },
            { title: 'Перевір',
              text: 'Натисни <strong>Herunterladen</strong> і перетягни файл .hex у <a href="simulator.html" target="_blank" rel="noopener">симулятор саду</a>. Мало світла → він спить. Багато світла → він їде. Живопліт перед ним → він зупиняється.',
              textHw: 'Завантаж програму на свій Calliope. Увімкни світло → він їде. Постав руку перед сенсором → він зупиняється. Вимкни світло → він спить.' }
          ]
        }
      },

      /* ---- РОЗДІЛ 6: МОЯ ТВАРИНА (Події / Інтеграція) — БОНУС 1 ---- */
      {
        id: 6,
        title: 'Моя тварина',
        conceptLabel: 'Особистість — Інтеграція',
        conceptShort: 'Інтеграція',
        image: 'img/chapters/hare/h6.png',
        narrative: `<p>Досі ти працював(-ла) за інструкціями. Тепер ти робиш свого зайця <em>своєю</em> твариною. На нього чекають нові відчуття: <strong>дотик</strong>, <strong>трясіння</strong> і <strong>звуки</strong>.</p>`,
        problem: `<p>Як реагує твій заєць, коли його торкаються, трясуть чи кричать на нього? Це вирішуєш ти — так, щоб пасувало швидкому, нетерплячому зайцеві.</p>`,
        concept: C.events,
        merksatz: M.events,
        diagram: D.events('zeige Symbol: schwindelig'),
        guidedTask: {
          title: 'Дай своєму зайцеві характер',
          goal: 'Обери нові вміння й вбудуй їх у свою програму. Спочатку сплануй у зошиті, як має реагувати твій заєць.',
          abilities: [
            { icon: '👆', title: 'Сенсорні піни', short: 'Заєць відчуває дотики.',
              detail: `<p>Блок: ${b('wenn Pin P1 berührt')} у категорії <strong>Eingabe</strong>.</p><p>Ідея: дотик зліва → заєць ухиляється вправо.</p>` },
            { icon: '📳', title: 'Трясіння', short: 'Заєць помічає, коли його трясуть.',
              detail: `<p>Блок: ${b('wenn geschüttelt')} у категорії <strong>Eingabe</strong>.</p><p>Ідея: він лякається? Йому паморочиться в голові? Він стрибає від радості?</p>` },
            { icon: '🎤', title: 'Мікрофон', short: 'Заєць чує, наскільки гучно.',
              detail: `<p>Блок: ${b('Lautstärke')} у категорії <strong>Eingabe</strong> — число, як і яскравість світла.</p><p>Ідея: якщо стає занадто гучно, він відвертається за допомогою моторів.</p><p>Подумай: де має стояти умова, щоб Calliope перевіряв її знову і знову?</p>` },
          ],
          requirements: [
            'Вбудовано щонайменше <strong>два</strong> нових вміння.',
            'Раніше ти записав(-ла) у зошит: <em>подія → реакція</em>.',
            'Кожна реакція пасує до характеру твого зайця.',
            'Дихання, світло, кнопки й рух і далі працюють.',
            'Покажи свого зайця комусь: чи впізнає ця людина його характер?'
          ],
          hints: [
            `Нові блоки подій клади на вільне місце — не в ${b('dauerhaft')}.`
          ]
        }
      },

      /* ---- РОЗДІЛ 7: ПОЧУТТЯ (Змінні) — БОНУС 1 ---- */
      {
        id: 7,
        title: 'Почуття',
        conceptLabel: 'Стани та змінні',
        conceptShort: 'Змінні',
        image: 'img/chapters/hare/h7.png',
        narrative: `<p>Справжні тварини мають почуття: голодний, ситий, сонний. Твій заєць має запам'ятовувати, скільки він з'їв. Він нетерплячий — він постійно хоче їсти!</p>`,
        problem: `<p>Щоразу, коли ти годуєш зайця (кнопка B), світиться ще на один RGB-світлодіод більше. Коли світяться всі <strong>3 світлодіоди</strong>, він ситий.</p>`,
        concept: C.variable,
        merksatz: M.variable,
        diagram: D.variable,
        guidedTask: {
          title: 'Заєць отримує їжу',
          goal: `Твій заєць запам'ятовує у змінній, наскільки він ситий, і показує це за допомогою RGB-світлодіодів.`,
          requirements: [
            'Є змінна <code>futter</code>. На старті вона дорівнює 0 — жоден RGB-світлодіод не світиться.',
            'Кнопка B збільшує <code>futter</code> на 1. Тоді світиться ще один RGB-світлодіод.',
            'На 3 — кінець: заєць більше не їсть і показує, що він ситий.'
          ],
          hints: [
            'Змінні ти створюєш у категорії <strong>Variablen</strong> → <strong>Variable erstellen</strong>. RGB-світлодіоди ти знайдеш у категорії <strong>RGB-LED</strong>.',
            'Щоб на 3 усе закінчувалося, твоя програма має <em>перед</em> годуванням перевіряти, чому дорівнює <code>futter</code>.'
          ]
        }
      },

      /* ---- РОЗДІЛ 8: НАВЧАННЯ (І / АБО) — БОНУС 2 ---- */
      {
        id: 8,
        title: 'Навчання',
        conceptLabel: 'Комбінування умов',
        conceptShort: 'І / АБО',
        image: 'img/chapters/hare/h8.png',
        narrative: `<p>Досі твій заєць вирішує, зважаючи на щось одне. Розумні тварини думають про кілька речей одночасно: <em>Я голодний <strong>і</strong> світло — отже, шукаю їжу.</em></p>`,
        problem: `<p>Твій заєць має приймати рішення, у яких він враховує <strong>дві речі</strong> одночасно.</p>`,
        concept: C.andOr,
        merksatz: M.andOr,
        diagram: D.andOr,
        guidedTask: {
          title: 'Заєць розмірковує',
          goal: 'Твій заєць отримує два почуття: <code>hunger</code> і <code>muedigkeit</code>. Потім він вирішує, що робити.',
          requirements: [
            'Є змінні <code>hunger</code> і <code>muedigkeit</code>. Обидві з часом збільшуються.',
            'Якщо він дуже голодний <strong>і</strong> світло, він шукає їжу: рушає з місця.',
            'Якщо він дуже втомлений <strong>або</strong> темно, він спить: мотори вимкнені.',
            'Інакше він дихає як завжди.',
            'Його можна нагодувати й дати виспатися — інакше значення зростатимуть без кінця.',
            'Порогові значення обираєш ти сам(-а) — так, щоб пасувало нетерплячому зайцеві.'
          ],
          hints: [
            `Порядок важливий: у ${b('wenn … dann … sonst wenn …')} перемагає перша умова, що виконується.`
          ]
        }
      },

      /* ---- РОЗДІЛ 9: ЗУСТРІЧ (Алгоритми) — БОНУС 2 ---- */
      {
        id: 9,
        title: 'Зустріч',
        conceptLabel: 'Алгоритми як креслення',
        conceptShort: 'Алгоритми',
        image: 'img/chapters/hare/h9.png',
        narrative: `<p>Сьогодні твій заєць зустрічає черепаху. Така повільна — що вона може? Але потім він помічає: вона вміє точнісінько те саме, що й він. Лише її числа інші.</p>`,
        problem: `<p>У зайця й черепахи майже однакова програма. Що саме відрізняється — і чи можуть вони працювати разом?</p>`,
        concept: C.algorithm,
        merksatz: M.algorithm,
        diagram: D.parameter(300),
        guidedTask: {
          title: 'Заєць зустрічає черепаху',
          goal: 'Працюй разом з тим, хто програмував черепаху.',
          requirements: [
            'Порівняйте свої програми. Запишіть, які блоки однакові, а які <strong>параметри</strong> відрізняються.',
            'Обміняйтеся параметрами: твій заєць отримує значення черепахи. Яке враження він тепер справляє?',
            `З'єднайте свої Calliope через <strong>Funk</strong> (радіо): заєць повідомляє про перешкоду, черепаха відповідає.`,
            'Придумайте завдання, яке вдається лише вдвох, — і запрограмуйте його.'
          ],
          hints: [
            `Обидва Calliope мають бути в одній і тій самій групі радіозв'язку (<strong>Funkgruppe</strong>).`
          ]
        }
      }
    ],

    /* ==========================================
       ЧЕРЕПАХА — 9 розділів
       ========================================== */
    tortoise: [

      /* ---- РОЗДІЛ 1: ПРОБУДЖЕННЯ (Послідовність) — ОСНОВИ ---- */
      {
        id: 1,
        title: 'Пробудження',
        conceptLabel: 'Послідовність — Команди одна за одною',
        conceptShort: 'Послідовність',
        image: 'img/chapters/tortoise/t1.png',
        narrative: `<p>На маленькій платі щось ворушиться. Черепаха прокидається — повільно, дуже повільно. Вона ніколи не поспішає. Їй треба бути не швидкою, а точною.</p>`,
        problem: `<p>Як змусити Calliope mini показувати різні LED-малюнки <strong>один за одним</strong>?</p>`,
        concept: C.sequence,
        merksatz: M.sequence,
        diagram: D.sequence(1500, 'Diamant ◇'),
        guidedTask: {
          title: 'Твоя черепаха подає перші ознаки життя',
          steps: [
            { title: 'Відкрий редактор',
              text: `Перейди на <a href="https://makecode.calliope.cc" target="_blank" rel="noopener">makecode.calliope.cc</a> і натисни <strong>Neues Projekt</strong>. Дай проєкту назву.` },
            { title: 'Покажи серце',
              text: `Перетягни ${b('zeige LEDs')} з категорії <strong>Grundlagen</strong> у ${b('beim Start')}. Клацай по світлодіодах, доки не вийде серце.` },
            { title: 'Додай паузу',
              text: `Перетягни ${b('pausiere (ms)')} з категорії <strong>Grundlagen</strong> під нього. Постав <strong>1500</strong> — черепаха не поспішає.` },
            { title: 'Покажи символ',
              text: `Перетягни ${b('zeige Symbol')} під нього й обери ромб (◇). Потім знову ${b('pausiere (ms) 1500')}.` },
            { title: 'Очисти екран',
              text: `Перетягни ${b('Bildschirminhalt löschen')} на самий низ.` },
            { title: 'Перевір свою програму',
              text: `Натисни ▶ у симуляторі. Спочатку серце, потім ромб, а потім усе темно? Це твоя <strong>послідовність</strong>!`,
              textHw: `Натисни <strong>Herunterladen</strong> і перетягни файл на свій Calliope mini. Спочатку серце, потім ромб, а потім усе темно? Це твоя <strong>послідовність</strong>!` }
          ]
        }
      },

      /* ---- РОЗДІЛ 2: ДИХАННЯ (Нескінченний цикл) — ОСНОВИ ---- */
      {
        id: 2,
        title: 'Дихання',
        conceptLabel: 'Нескінченний цикл',
        conceptShort: 'Цикл',
        image: 'img/chapters/tortoise/t2.png',
        narrative: `<p>Твоя черепаха показалася — а потім знову затихла. Але черепахи — не камені. Вони дихають: повільно, глибоко й безперервно.</p>`,
        problem: `<p>Як зробити так, щоб твоя черепаха дихала <strong>безперервно</strong>?</p>`,
        concept: C.loop,
        merksatz: M.loop,
        diagram: D.loop(1500),
        guidedTask: {
          title: 'Серцебиття черепахи',
          steps: [
            { title: 'Відкрий свій проєкт',
              text: 'Відкрий свій проєкт з розділу 1.' },
            { title: 'Знайди блок dauerhaft',
              text: `Блок ${b('dauerhaft')} уже є в редакторі. Усе, що в ньому, повторюється без кінця.` },
            { title: 'Покажи велике серце',
              text: `Перетягни ${b('zeige LEDs')} у ${b('dauerhaft')}. Намалюй велике серце.` },
            { title: 'Пауза — вдих',
              text: `Додай ${b('pausiere (ms)')} і постав <strong>1500</strong>. Черепаха дихає повільно й глибоко.` },
            { title: 'Покажи маленьке серце',
              text: `Додай ще один ${b('zeige LEDs')}. Намалюй маленьке серце — це видих.` },
            { title: 'Пауза — видих',
              text: `Додай ще раз ${b('pausiere (ms) 1500')}.` },
            { title: 'Спостерігай',
              text: 'Запусти симулятор. Велике … мале … велике … мале … Твоя черепаха дихає!',
              textHw: 'Завантаж програму на свій Calliope mini. Велике … мале … велике … мале … Твоя черепаха дихає!' }
          ]
        }
      },

      /* ---- РОЗДІЛ 3: СПРИЙНЯТТЯ (Сенсори) — ОСНОВИ ---- */
      {
        id: 3,
        title: 'Сприйняття',
        conceptLabel: 'Введення та сенсори',
        conceptShort: 'Сенсори',
        image: 'img/chapters/tortoise/t3.png',
        narrative: `<p>Твоя черепаха дихає і вдень, і вночі. Але справжні черепахи чекають на сонце. У твого Calliope є <strong>сенсор світла</strong> — завдяки йому черепаха відчуває, чи світло. Вона прокидається лише тоді, коли стає по-справжньому світло.</p>`,
        problem: `<p>Твоя черепаха має дихати, лише коли <strong>світло</strong>. У темряві вона має відпочивати.</p>`,
        concept: C.sensor,
        merksatz: M.sensor,
        diagram: D.sensor(1500, 120),
        guidedTask: {
          title: 'Черепаха відчуває сонце',
          steps: [
            { title: 'Познайомся із сенсором',
              text: `У категорії <strong>Eingabe</strong> ти знайдеш ${b('Lichtstärke')}. Цей блок дає число.` },
            { title: 'Покажи яскравість світла',
              text: `Перетягни ${b('zeige Zahl')} у ${b('dauerhaft')} і встав у нього ${b('Lichtstärke')}. Перевір: як змінюється число?` },
            { title: 'Підготуй умову',
              text: `Прибери ${b('zeige Zahl')} звідти. Перетягни ${b('wenn … dann … sonst')} з категорії <strong>Logik</strong> у ${b('dauerhaft')}.` },
            { title: 'Встанови порогове значення',
              text: `Збери умову ${b('Lichtstärke > 120')}. Порівняння ти знайдеш у категорії <strong>Logik</strong>.` },
            { title: 'Додай анімацію неспання',
              text: 'Перенеси свою анімацію дихання (велике серце, пауза, мале серце, пауза) у частину <strong>dann</strong>.' },
            { title: 'Додай режим спокою',
              text: `У частину <strong>sonst</strong> додай ${b('zeige Zeichenfolge "z"')}. Черепаха відпочиває.` },
            { title: 'Перевір зі світлом і тінню',
              text: 'Постав у симуляторі низьку яскравість світла → черепаха відпочиває. Постав високу → вона прокидається.',
              textHw: 'Завантаж програму. Закрий сенсор → черепаха відпочиває. Багато світла → вона прокидається.' }
          ]
        }
      },

      /* ---- РОЗДІЛ 4: РІШЕННЯ (Якщо-Тоді) — ОСНОВИ ---- */
      {
        id: 4,
        title: 'Рішення',
        conceptLabel: 'Умови — Якщо-Тоді',
        conceptShort: 'Якщо-Тоді',
        image: 'img/chapters/tortoise/t4.png',
        narrative: `<p>Твоя черепаха прокидається, коли світить сонце. Тепер вона має реагувати на тебе: <strong>кнопка A</strong> означає погладити, <strong>кнопка B</strong> — погодувати. Черепаха спочатку трохи думає — потім відповідає.</p>`,
        problem: `<p>Твоя черепаха має показувати щось одне, коли її гладять (A), і щось інше, коли годують (B), — а між цим дихати далі.</p>`,
        concept: C.condition,
        merksatz: M.condition,
        diagram: D.buttons(true),
        guidedTask: {
          title: 'Черепаха вчиться розрізняти',
          steps: [
            { title: 'Кнопка A: погладити',
              text: `Перетягни ${b('wenn Knopf A gedrückt')} з категорії <strong>Eingabe</strong> на вільне місце.` },
            { title: 'Неквапна радість',
              text: `Спочатку вона думає: ${b('pausiere (ms) 1000')}. Потім LED-малюнок радості, ${b('pausiere (ms) 500')} і ${b('Bildschirminhalt löschen')}.` },
            { title: 'Кнопка B: погодувати',
              text: `Витягни ще один ${b('wenn Knopf A gedrückt')} і переключи його на <strong>B</strong>.` },
            { title: 'Покажи, як вона їсть',
              text: 'Тут вона теж спочатку думає. Потім обери інший малюнок, ніж для A. Пауза й очищення — як раніше.' },
            { title: 'Збережи дихання',
              text: `Твій блок ${b('dauerhaft')} лишається як є. Так черепаха дихає далі.` },
            { title: 'Перевір обидві кнопки',
              text: 'Натисни в симуляторі A і B. Вона міркує, радіє, їсть — а між цим дихає далі.',
              textHw: 'Завантаж програму й натисни A і B на своєму Calliope mini.' }
          ]
        }
      },

      /* ---- РОЗДІЛ 5: РУХ (Мотори + ультразвук) — ОСНОВИ ---- */
      {
        id: 5,
        title: 'Рух',
        conceptLabel: 'Мотори та ультразвук',
        conceptShort: 'Мотори',
        image: 'img/chapters/tortoise/t5.png',
        narrative: `<p>Твоя черепаха вміє дихати, бачити й реагувати — але сидить на місці. З <strong>Motion Kit</strong> вона отримує колеса й <strong>ультразвуковий сенсор</strong>, який вимірює відстані. Повільно, але невпинно!</p>`,
        problem: `<p>Твоя черепаха має рушати, коли світло, — але зупинятися, коли перед нею перешкода.</p>`,
        concept: C.nested,
        merksatz: M.nested,
        diagram: D.motors(80),
        guidedTask: {
          title: 'Черепаха вчиться рухатися',
          steps: [
            { title: 'Завантаж розширення MotionKit',
              text: 'Відкрий свій проєкт. Натисни <strong>Erweiterungen</strong> і обери <strong>MotionKit (V2)</strong>. Нові блоки ти знайдеш у категорії <strong>MotionKit</strong>. Його немає в списку? Встав посилання <a href="https://github.com/tinysuperlab/MotionKitV2" target="_blank" rel="noopener">github.com/tinysuperlab/MotionKitV2</a> у поле пошуку.' },
            { title: 'Зміни умову світла',
              text: `У ${b('dauerhaft')} уже є ${b('wenn Lichtstärke > 120 dann … sonst')}. Зміни число на <strong>10</strong>.` },
            { title: 'Рушай, коли світло',
              text: `Встав ${b('Motor beide Richtung vorwärts Tempo 80')} з категорії <strong>MotionKit</strong> у частину <strong>dann</strong>, над анімацією дихання.` },
            { title: 'Зупинись у темряві',
              text: `Встав ${b('Motor beide anhalten')} у частину <strong>sonst</strong>, до свого «z». Перевір: темно → черепаха зупиняється.` },
            { title: 'Додай другу умову',
              text: `Перетягни новий ${b('wenn … dann … sonst')} <strong>у частину dann</strong>. Умова: ${b('Ultraschallsensor cm > 5')} (з категорії <strong>MotionKit</strong>).` },
            { title: 'Розклади блоки',
              text: `Перенеси ${b('Motor beide … vorwärts')} і анімацію дихання у <strong>внутрішню частину dann</strong>. У <strong>внутрішню частину sonst</strong> піде ${b('Motor beide anhalten')}.` },
            { title: 'Перевір',
              text: 'Натисни <strong>Herunterladen</strong> і перетягни файл .hex у <a href="simulator.html" target="_blank" rel="noopener">симулятор саду</a>. Мало світла → вона відпочиває. Багато світла → вона їде. Живопліт перед нею → вона зупиняється.',
              textHw: 'Завантаж програму на свій Calliope. Увімкни світло → вона їде. Постав руку перед сенсором → вона зупиняється. Вимкни світло → вона відпочиває.' }
          ]
        }
      },

      /* ---- РОЗДІЛ 6: МОЯ ТВАРИНА (Події / Інтеграція) — БОНУС 1 ---- */
      {
        id: 6,
        title: 'Моя тварина',
        conceptLabel: 'Особистість — Інтеграція',
        conceptShort: 'Інтеграція',
        image: 'img/chapters/tortoise/t6.png',
        narrative: `<p>Досі ти працював(-ла) за інструкціями. Тепер ти робиш свою черепаху <em>своєю</em> твариною. На неї чекають нові відчуття: <strong>дотик</strong>, <strong>трясіння</strong> і <strong>звуки</strong>.</p>`,
        problem: `<p>Як реагує твоя черепаха, коли її торкаються, трясуть чи кричать на неї? Це вирішуєш ти — так, щоб пасувало спокійній, вдумливій черепасі.</p>`,
        concept: C.events,
        merksatz: M.events,
        diagram: D.events('zeige Symbol: schwindelig'),
        guidedTask: {
          title: 'Дай своїй черепасі характер',
          goal: 'Обери нові вміння й вбудуй їх у свою програму. Спочатку сплануй у зошиті, як має реагувати твоя черепаха.',
          abilities: [
            { icon: '👆', title: 'Сенсорні піни', short: 'Черепаха відчуває дотики.',
              detail: `<p>Блок: ${b('wenn Pin P1 berührt')} у категорії <strong>Eingabe</strong>.</p><p>Ідея: дотик зліва → вона плавно повертає праворуч.</p>` },
            { icon: '📳', title: 'Трясіння', short: 'Черепаха помічає, коли її трясуть.',
              detail: `<p>Блок: ${b('wenn geschüttelt')} у категорії <strong>Eingabe</strong>.</p><p>Ідея: вона ховається в панцир? Чекає, доки знову стане спокійно?</p>` },
            { icon: '🎤', title: 'Мікрофон', short: 'Черепаха чує, наскільки гучно.',
              detail: `<p>Блок: ${b('Lautstärke')} у категорії <strong>Eingabe</strong> — число, як і яскравість світла.</p><p>Ідея: якщо стає занадто гучно, вона злякано зупиняється.</p><p>Подумай: де має стояти умова, щоб Calliope перевіряв її знову і знову?</p>` },
          ],
          requirements: [
            'Вбудовано щонайменше <strong>два</strong> нових вміння.',
            'Раніше ти записав(-ла) у зошит: <em>подія → реакція</em>.',
            'Кожна реакція пасує до характеру твоєї черепахи.',
            'Дихання, світло, кнопки й рух і далі працюють.',
            'Покажи свою черепаху комусь: чи впізнає ця людина її характер?'
          ],
          hints: [
            `Нові блоки подій клади на вільне місце — не в ${b('dauerhaft')}.`
          ]
        }
      },

      /* ---- РОЗДІЛ 7: ПОЧУТТЯ (Змінні) — БОНУС 1 ---- */
      {
        id: 7,
        title: 'Почуття',
        conceptLabel: 'Стани та змінні',
        conceptShort: 'Змінні',
        image: 'img/chapters/tortoise/t7.png',
        narrative: `<p>Справжні тварини мають почуття: голодна, сита, сонна. Твоя черепаха має запам'ятовувати, скільки вона з'їла. Вона невибаглива — але забувати про неї не можна.</p>`,
        problem: `<p>Щоразу, коли ти годуєш свою черепаху (кнопка B), світиться ще на один RGB-світлодіод більше. Коли світяться всі <strong>3 світлодіоди</strong>, вона сита.</p>`,
        concept: C.variable,
        merksatz: M.variable,
        diagram: D.variable,
        guidedTask: {
          title: 'Черепаха отримує їжу',
          goal: `Твоя черепаха запам'ятовує у змінній, наскільки вона сита, і показує це за допомогою RGB-світлодіодів.`,
          requirements: [
            'Є змінна <code>futter</code>. На старті вона дорівнює 0 — жоден RGB-світлодіод не світиться.',
            'Кнопка B збільшує <code>futter</code> на 1. Тоді світиться ще один RGB-світлодіод.',
            'На 3 — кінець: черепаха більше не їсть і показує, що вона сита.'
          ],
          hints: [
            'Змінні ти створюєш у категорії <strong>Variablen</strong> → <strong>Variable erstellen</strong>. RGB-світлодіоди ти знайдеш у категорії <strong>RGB-LED</strong>.',
            'Щоб на 3 усе закінчувалося, твоя програма має <em>перед</em> годуванням перевіряти, чому дорівнює <code>futter</code>.'
          ]
        }
      },

      /* ---- РОЗДІЛ 8: НАВЧАННЯ (І / АБО) — БОНУС 2 ---- */
      {
        id: 8,
        title: 'Навчання',
        conceptLabel: 'Комбінування умов',
        conceptShort: 'І / АБО',
        image: 'img/chapters/tortoise/t8.png',
        narrative: `<p>Досі твоя черепаха вирішує, зважаючи на щось одне. Мудрі тварини зважують кілька речей: <em>Я голодна <strong>і</strong> світить сонце — отже, шукаю їжу.</em></p>`,
        problem: `<p>Твоя черепаха має приймати рішення, у яких вона враховує <strong>дві речі</strong> одночасно.</p>`,
        concept: C.andOr,
        merksatz: M.andOr,
        diagram: D.andOr,
        guidedTask: {
          title: 'Черепаха зважує',
          goal: 'Твоя черепаха отримує два почуття: <code>hunger</code> і <code>muedigkeit</code>. Потім вона вирішує, що робити.',
          requirements: [
            'Є змінні <code>hunger</code> і <code>muedigkeit</code>. Обидві з часом збільшуються.',
            'Якщо вона дуже голодна <strong>і</strong> світло, вона шукає їжу: повільно рушає з місця.',
            'Якщо вона дуже втомлена <strong>або</strong> темно, вона відпочиває: мотори вимкнені.',
            'Інакше вона дихає як завжди.',
            'Її можна нагодувати й дати їй відпочити — інакше значення зростатимуть без кінця.',
            'Порогові значення обираєш ти сам(-а) — так, щоб пасувало терплячій черепасі.'
          ],
          hints: [
            `Порядок важливий: у ${b('wenn … dann … sonst wenn …')} перемагає перша умова, що виконується.`
          ]
        }
      },

      /* ---- РОЗДІЛ 9: ЗУСТРІЧ (Алгоритми) — БОНУС 2 ---- */
      {
        id: 9,
        title: 'Зустріч',
        conceptLabel: 'Алгоритми як креслення',
        conceptShort: 'Алгоритми',
        image: 'img/chapters/tortoise/t9.png',
        narrative: `<p>Сьогодні твоя черепаха зустрічає зайця. Такий метушливий — що це з ним? Але потім вона помічає: він уміє точнісінько те саме, що й вона. Лише його числа інші.</p>`,
        problem: `<p>У черепахи й зайця майже однакова програма. Що саме відрізняється — і чи можуть вони працювати разом?</p>`,
        concept: C.algorithm,
        merksatz: M.algorithm,
        diagram: D.parameter(1500),
        guidedTask: {
          title: 'Черепаха зустрічає зайця',
          goal: 'Працюй разом з тим, хто програмував зайця.',
          requirements: [
            'Порівняйте свої програми. Запишіть, які блоки однакові, а які <strong>параметри</strong> відрізняються.',
            'Обміняйтеся параметрами: твоя черепаха отримує значення зайця. Яке враження вона тепер справляє?',
            `З'єднайте свої Calliope через <strong>Funk</strong> (радіо): заєць повідомляє про перешкоду, черепаха відповідає.`,
            'Придумайте завдання, яке вдається лише вдвох, — і запрограмуйте його.'
          ],
          hints: [
            `Обидва Calliope мають бути в одній і тій самій групі радіозв'язку (<strong>Funkgruppe</strong>).`
          ]
        }
      }
    ]
  };
})();
