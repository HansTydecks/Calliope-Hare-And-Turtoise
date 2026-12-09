/* =============================================
   SPANISH CHAPTERS — content-chapters-es.js
   Loaded after content-translations.js. Replaces the chapters of
   window.CONTENT_ES completely (same structure as content-en.js).
   MakeCode block names (b('…')), menu categories and flowchart
   strings stay in English so they match the English editor.
   ============================================= */

window.CONTENT_ES = window.CONTENT_ES || {};

window.CONTENT_ES.chapters = (function () {

  /* Helper: highlight a MakeCode block */
  const b = (t) => `<span class="calliope-block">${t}</span>`;

  /* ---------- Flowcharts (Basics show the task program) ---------- */
  const breathe = (ms) => [
    { a: 'show leds: big heart' },
    { a: `pause ${ms} ms`, t: 'wait' },
    { a: 'show leds: small heart' },
    { a: `pause ${ms} ms`, t: 'wait' }
  ];

  const D = {
    sequence: (ms, symbol) => [
      { event: 'on start', body: [
        { a: 'show leds: heart' },
        { a: `pause ${ms} ms`, t: 'wait' },
        { a: `show icon: ${symbol}` },
        { a: `pause ${ms} ms`, t: 'wait' },
        { a: 'clear screen' }
      ] }
    ],
    loop: (ms) => [
      { event: 'forever', loop: true, body: breathe(ms) }
    ],
    sensor: (ms, threshold) => [
      { event: 'forever', loop: true, body: [
        { if: `light level > ${threshold}`, then: breathe(ms), else: [{ a: 'show string "z"' }] }
      ] }
    ],
    buttons: (think) => {
      const react = (what) => [
        ...(think ? [{ a: 'pause 1000 ms (thinking)', t: 'wait' }] : []),
        { a: `show icon: ${what}` },
        { a: 'pause 500 ms', t: 'wait' },
        { a: 'clear screen' }
      ];
      return [
        { event: 'on button A pressed', body: react('joy') },
        { event: 'on button B pressed', body: react('eating') },
        { event: 'forever', loop: true, body: [{ a: 'breathe / sleep (as before)' }] }
      ];
    },
    motors: (speed) => [
      { event: 'forever', loop: true, body: [
        { if: 'light level > 10',
          then: [
            { if: 'distance (cm) > 5',
              then: [{ a: `Motor both forward Speed ${speed}`, t: 'motor' }, { a: 'breathing animation' }],
              else: [{ a: 'Motors both stop', t: 'motor' }] }
          ],
          else: [{ a: 'Motors both stop', t: 'motor' }, { a: 'show string "z"' }] }
      ] }
    ],
    /* Bonus: general examples, not the solution */
    events: (shake) => [
      { event: 'on pin P1 touched', body: [{ a: 'show icon: surprised' }] },
      { event: 'on shake', body: [{ a: shake }] },
      { event: 'forever', loop: true, body: [
        { if: 'sound level > 100', then: [{ a: 'motor: turn away', t: 'motor' }] }
      ] }
    ],
    variable: [
      { event: 'forever', loop: true, body: [
        { if: 'button A is pressed', then: [
          { a: 'set RGB LED to color red' },
          { a: 'change counter by 1', t: 'var' },
          { a: 'wait until button A released', t: 'wait' },
          { a: 'turn built-in RGB LED off' }
        ] },
        { if: 'button B is pressed', then: [{ a: 'show number counter' }] }
      ] },
      { event: 'on start', body: [{ a: 'set counter to 0', t: 'var' }] }
    ],
    andOr: [
      { event: 'forever', loop: true, body: [
        { if: 'light level > 50 AND distance (cm) > 10',
          then: [{ a: 'Motor both forward', t: 'motor' }],
          else: [{ a: 'Motors both stop', t: 'motor' }] }
      ] }
    ],
    parameter: (ms) => [
      { event: 'on start', body: [{ a: `set delay to ${ms}`, t: 'var' }] },
      { event: 'forever', loop: true, body: [
        { a: 'show leds: big heart' },
        { a: 'pause (delay) ms', t: 'wait' },
        { a: 'show leds: small heart' },
        { a: 'pause (delay) ms', t: 'wait' }
      ] }
    ]
  };

  /* ---------- Frases clave (iguales para ambos animales) ---------- */
  const M = {
    sequence: 'Una <strong>secuencia</strong> es una lista de instrucciones que el Calliope ejecuta una tras otra, de arriba hacia abajo.',
    loop: 'Todo lo que está dentro del bloque <strong>forever</strong> se repite una y otra vez. Esto es un <strong>bucle infinito</strong>.',
    sensor: 'Un <strong>sensor</strong> mide algo del mundo (por ejemplo la luz) y le da al programa un número. Esto es una <strong>entrada</strong>.',
    condition: 'Con <strong>if … then</strong> el Calliope decide: solo si la condición es verdadera (por ejemplo, se pulsa el botón A), ejecuta estas instrucciones.',
    nested: 'Una condición puede estar dentro de otra (<strong>condición anidada</strong>). La de dentro solo se comprueba si la de fuera es verdadera.',
    events: 'Un programa puede reaccionar a muchos <strong>eventos</strong>. Cada evento tiene su propio bloque.',
    variable: 'Una <strong>variable</strong> es una caja con un nombre. En ella el Calliope recuerda un valor que puede cambiar.',
    andOr: 'Con <strong>AND</strong>, las dos condiciones deben ser verdaderas. Con <strong>OR</strong>, basta con que una sea verdadera.',
    algorithm: 'Un <strong>algoritmo</strong> es un plan exacto de pasos. Con los <strong>parámetros</strong> (por ejemplo la duración de la pausa) cambio cómo se comporta sin cambiar los pasos.'
  };

  /* ---------- Explicaciones cortas para la caja para recordar ---------- */
  const C = {
    sequence: `<p>El Calliope ejecuta tus bloques <strong>en orden</strong>, de arriba hacia abajo. Si cambias dos bloques de lugar, ocurre algo diferente.</p>`,
    loop: `<p>Lo que está en ${b('on start')} ocurre solo una vez. Lo que está en ${b('forever')} vuelve a empezar desde arriba después del último bloque.</p>`,
    sensor: `<p>El sensor de luz da un número de <strong>0</strong> (oscuridad total) a <strong>255</strong> (muy brillante). Con ${b('if … then … else')} tu programa comprueba este número.</p>`,
    condition: `<p>El bloque ${b('on button A pressed')} espera. Solo <strong>si</strong> se pulsa el botón, <strong>entonces</strong> se ejecutan las instrucciones de dentro. El bloque ${b('if … then … else')} del Capítulo 3 funciona igual.</p>`,
    nested: `<p>El sensor de ultrasonido mide la distancia en cm, como un sonar. Primero el Calliope comprueba la luz. Solo si hay luz, comprueba también la distancia.</p>`,
    events: `<p>Tu Calliope puede esperar muchas cosas al mismo tiempo: botones, contacto, sacudidas. Cada evento inicia su propio bloque en cuanto ocurre.</p>`,
    variable: `<p>Para recordar algo, el Calliope necesita una <strong>variable</strong>: un cajón con una etiqueta que guarda un número. El diagrama muestra un ejemplo: un contador cuenta cuántas veces se pulsó el botón A.</p>`,
    andOr: `<p>Con ${b('… and …')} y ${b('… or …')} de <strong>Logic</strong> unes dos condiciones en una.</p>`,
    algorithm: `<p>Los números de tu programa (pausas, velocidad, umbrales) se llaman <strong>parámetros</strong>. Mismos pasos, otros parámetros: otro carácter.</p>`
  };

  return {

    /* ==========================================
       LIEBRE — 9 capítulos
       ========================================== */
    hare: [

      /* ---- CAPÍTULO 1: DESPERTAR (Secuencia) — BASICS ---- */
      {
        id: 1,
        title: 'Despertar',
        conceptLabel: 'Secuencia — Instrucciones en orden',
        conceptShort: 'Secuencia',
        image: 'img/chapters/hare/h1.png',
        narrative: `<p>Una luz parpadea en una placa pequeña. Es una liebre, no de pelo, sino de luz y electricidad. Acaba de encenderse y quiere mostrar: <em>¡Aquí estoy!</em></p>`,
        problem: `<p>¿Cómo puedes hacer que el Calliope mini muestre distintas imágenes de LED <strong>una tras otra</strong>?</p>`,
        concept: C.sequence,
        merksatz: M.sequence,
        diagram: D.sequence(500, 'arrow ↑'),
        guidedTask: {
          title: 'Tu liebre muestra su primera señal de vida',
          steps: [
            { title: 'Abre el editor',
              text: `Ve a <a href="https://makecode.calliope.cc" target="_blank" rel="noopener">makecode.calliope.cc</a> y haz clic en <strong>New Project</strong>. Ponle un nombre.` },
            { title: 'Muestra un corazón',
              text: `Arrastra ${b('show leds')} desde <strong>Basic</strong> dentro de ${b('on start')}. Haz clic en los LED hasta ver un corazón.` },
            { title: 'Añade una pausa',
              text: `Arrastra ${b('pause (ms)')} desde <strong>Basic</strong> debajo. Ponlo en <strong>500</strong>: ¡la liebre es rápida!` },
            { title: 'Muestra una flecha',
              text: `Arrastra ${b('show icon')} debajo y elige la flecha hacia arriba. Luego añade otra vez ${b('pause (ms) 500')}.` },
            { title: 'Borra la pantalla',
              text: `Arrastra ${b('clear screen')} hasta el final.` },
            { title: 'Prueba tu programa',
              text: `Haz clic en ▶ en el simulador. ¿Primero el corazón, luego la flecha y después todo oscuro? ¡Esa es tu <strong>secuencia</strong>!`,
              textHw: `Haz clic en <strong>Download</strong> y arrastra el archivo a tu Calliope mini. ¿Primero el corazón, luego la flecha y después todo oscuro? ¡Esa es tu <strong>secuencia</strong>!` }
          ]
        }
      },

      /* ---- CAPÍTULO 2: RESPIRAR (Bucle infinito) — BASICS ---- */
      {
        id: 2,
        title: 'Respirar',
        conceptLabel: 'Bucle infinito',
        conceptShort: 'Bucle',
        image: 'img/chapters/hare/h2.png',
        narrative: `<p>Tu liebre se mostró y luego se quedó quieta. Pero los seres vivos no se detienen sin más. Respiran, una y otra vez. ¡Y una liebre respira rápido!</p>`,
        problem: `<p>¿Cómo puedes hacer que tu liebre siga respirando <strong>para siempre</strong>?</p>`,
        concept: C.loop,
        merksatz: M.loop,
        diagram: D.loop(300),
        guidedTask: {
          title: 'El latido de la liebre',
          steps: [
            { title: 'Abre tu proyecto',
              text: 'Abre tu proyecto del Capítulo 1.' },
            { title: 'Encuentra el bloque forever',
              text: `El bloque ${b('forever')} ya está en el editor. Todo lo que hay dentro se repite sin parar.` },
            { title: 'Muestra un corazón grande',
              text: `Arrastra ${b('show leds')} dentro de ${b('forever')}. Dibuja un corazón grande.` },
            { title: 'Pausa: inspirar',
              text: `Añade ${b('pause (ms)')} y ponlo en <strong>300</strong>. ¡La liebre respira rápido!` },
            { title: 'Muestra un corazón pequeño',
              text: `Añade otro ${b('show leds')}. Dibuja un corazón pequeño: eso es espirar.` },
            { title: 'Pausa: espirar',
              text: `Añade otra vez ${b('pause (ms) 300')}.` },
            { title: 'Observa',
              text: 'Inicia el simulador. Grande, pequeño, grande, pequeño … ¡Tu liebre está respirando!',
              textHw: 'Descarga el programa en tu Calliope mini. Grande, pequeño, grande, pequeño … ¡Tu liebre está respirando!' }
          ]
        }
      },

      /* ---- CAPÍTULO 3: PERCIBIR (Sensores) — BASICS ---- */
      {
        id: 3,
        title: 'Percibir',
        conceptLabel: 'Entradas y sensores',
        conceptShort: 'Sensores',
        image: 'img/chapters/hare/h3.png',
        narrative: `<p>Tu liebre respira de día y de noche. Pero las liebres de verdad duermen cuando está oscuro. Tu Calliope tiene un <strong>sensor de luz</strong>: con él la liebre puede saber si hay luz o está oscuro. A la liebre le basta con un poco de luz.</p>`,
        problem: `<p>Tu liebre solo debe respirar cuando hay <strong>luz</strong>. En la oscuridad debe dormir.</p>`,
        concept: C.sensor,
        merksatz: M.sensor,
        diagram: D.sensor(300, 50),
        guidedTask: {
          title: 'La liebre ve la luz',
          steps: [
            { title: 'Conoce el sensor',
              text: `En <strong>Input</strong> encontrarás ${b('light level')}. Este bloque te da un número.` },
            { title: 'Muestra el nivel de luz',
              text: `Arrastra ${b('show number')} dentro de ${b('forever')} y pon ${b('light level')} dentro. Prueba: ¿cómo cambia el número?` },
            { title: 'Prepara una condición',
              text: `Saca otra vez ${b('show number')}. Arrastra ${b('if … then … else')} desde <strong>Logic</strong> dentro de ${b('forever')}.` },
            { title: 'Fija el umbral',
              text: `Construye la condición ${b('light level > 50')}. La comparación la encontrarás en <strong>Logic</strong>.` },
            { title: 'Añade la animación de despierta',
              text: 'Mueve tu animación de respiración (corazón grande, pausa, corazón pequeño, pausa) a la parte <strong>then</strong>.' },
            { title: 'Añade el modo dormir',
              text: `Pon ${b('show string "z"')} en la parte <strong>else</strong>. La liebre está dormida.` },
            { title: 'Prueba con luz y sombra',
              text: 'Pon el nivel de luz bajo en el simulador → la liebre duerme. Ponlo alto → se despierta.',
              textHw: 'Descarga el programa. Tapa el sensor → la liebre duerme. Enciende la luz → se despierta.' }
          ]
        }
      },

      /* ---- CAPÍTULO 4: DECIDIR (Si-Entonces) — BASICS ---- */
      {
        id: 4,
        title: 'Decidir',
        conceptLabel: 'Condiciones — Si-Entonces',
        conceptShort: 'Si-Entonces',
        image: 'img/chapters/hare/h4.png',
        narrative: `<p>Tu liebre se despierta cuando hay luz. Ahora debe reaccionar a ti: el <strong>botón A</strong> significa acariciar, el <strong>botón B</strong> significa dar de comer. La liebre reacciona en un instante.</p>`,
        problem: `<p>Tu liebre debe mostrar algo distinto cuando la acaricias (A) que cuando le das de comer (B), y seguir respirando entre una cosa y otra.</p>`,
        concept: C.condition,
        merksatz: M.condition,
        diagram: D.buttons(false),
        guidedTask: {
          title: 'La liebre aprende a distinguir',
          steps: [
            { title: 'Botón A: acariciar',
              text: `Arrastra ${b('on button A pressed')} desde <strong>Input</strong> a un espacio vacío.` },
            { title: 'Muestra alegría',
              text: `¿Cómo muestra alegría tu liebre? Pon dentro una imagen de LED o un icono. Después ${b('pause (ms) 500')} y ${b('clear screen')}.` },
            { title: 'Botón B: dar de comer',
              text: `Arrastra otro ${b('on button A pressed')} y cámbialo a <strong>B</strong>.` },
            { title: 'Muestra que come',
              text: '¿Qué muestra tu liebre cuando come? Elige una imagen distinta a la de A. Haz la pausa y borra la pantalla como antes.' },
            { title: 'Sigue respirando',
              text: `Tu bloque ${b('forever')} se queda como está. Así la liebre sigue respirando.` },
            { title: 'Prueba los dos botones',
              text: 'Haz clic en A y B en el simulador. La liebre se alegra, come y sigue respirando entre una cosa y otra.',
              textHw: 'Descarga el programa y pulsa A y B en tu Calliope mini.' }
          ]
        }
      },

      /* ---- CAPÍTULO 5: MOVER (Motores + Ultrasonido) — BASICS ---- */
      {
        id: 5,
        title: 'Mover',
        conceptLabel: 'Motores y ultrasonido',
        conceptShort: 'Motores',
        image: 'img/chapters/hare/h5.png',
        narrative: `<p>Tu liebre sabe respirar, ver y reaccionar, pero se queda quieta. Con el <strong>Motion Kit</strong> consigue ruedas y un <strong>sensor de ultrasonido</strong> que mide distancias.</p>`,
        problem: `<p>Tu liebre debe empezar a avanzar cuando hay luz, pero detenerse cuando hay un obstáculo delante.</p>`,
        concept: C.nested,
        merksatz: M.nested,
        diagram: D.motors(200),
        guidedTask: {
          title: 'La liebre aprende a moverse',
          steps: [
            { title: 'Añade la extensión MotionKit',
              text: 'Abre tu proyecto. Haz clic en <strong>Extensions</strong> y elige <strong>MotionKit (V2)</strong>. Los bloques nuevos están en la categoría <strong>MotionKit</strong>. ¿No aparece en la lista? Pega el enlace <a href="https://github.com/tinysuperlab/MotionKitV2" target="_blank" rel="noopener">github.com/tinysuperlab/MotionKitV2</a> en el cuadro de búsqueda.' },
            { title: 'Cambia la condición de luz',
              text: `En ${b('forever')} ya tienes ${b('if light level > 50 then … else')}. Cambia el número a <strong>10</strong>.` },
            { title: 'Avanza cuando hay luz',
              text: `Pon ${b('Motor both Direction forward Speed 200')} de <strong>MotionKit</strong> en la parte <strong>then</strong>, encima de tu animación de respiración.` },
            { title: 'Para en la oscuridad',
              text: `Pon ${b('Motors both stop')} en la parte <strong>else</strong>, junto a tu "z". Prueba: oscuridad → la liebre se detiene.` },
            { title: 'Añade una segunda condición',
              text: `Arrastra un nuevo ${b('if … then … else')} <strong>dentro de la parte then</strong>. Condición: ${b('Ultrasonic cm > 5')} (de <strong>MotionKit</strong>).` },
            { title: 'Ordena los bloques',
              text: `Mueve ${b('Motor both … forward')} y la animación de respiración al <strong>then interior</strong>. Pon ${b('Motors both stop')} en el <strong>else interior</strong>.` },
            { title: 'Prueba',
              text: 'Haz clic en <strong>Download</strong> y arrastra el archivo .hex al <a href="simulator.html" target="_blank" rel="noopener">simulador del jardín</a>. Poca luz → duerme. Mucha luz → avanza. Seto delante → se detiene.',
              textHw: 'Descarga el programa en tu Calliope. Luz encendida → avanza. Mano delante del sensor → se detiene. Luz apagada → duerme.' }
          ]
        }
      },

      /* ---- CAPÍTULO 6: MI ANIMAL (Eventos / Integración) — BONUS 1 ---- */
      {
        id: 6,
        title: 'Mi animal',
        conceptLabel: 'Personalidad — Integración',
        conceptShort: 'Integración',
        image: 'img/chapters/hare/h6.png',
        narrative: `<p>Hasta ahora seguías instrucciones. Ahora conviertes a tu liebre en <em>tu</em> animal. Nuevos sentidos la esperan: el <strong>tacto</strong>, las <strong>sacudidas</strong> y los <strong>sonidos</strong>.</p>`,
        problem: `<p>¿Cómo reacciona tu liebre cuando alguien la toca, la sacude o le grita? Tú decides, para que encaje con una liebre rápida e impaciente.</p>`,
        concept: C.events,
        merksatz: M.events,
        diagram: D.events('show icon: dizzy'),
        guidedTask: {
          title: 'Dale una personalidad a tu liebre',
          goal: 'Elige nuevas habilidades y añádelas a tu programa. Primero planea en tu cuaderno cómo debe reaccionar tu liebre.',
          abilities: [
            { icon: '👆', title: 'Pines táctiles', short: 'La liebre siente el contacto.',
              detail: `<p>Bloque: ${b('on pin P1 touched')} en <strong>Input</strong>.</p><p>Idea: un toque a la izquierda → la liebre esquiva hacia la derecha.</p>` },
            { icon: '📳', title: 'Sacudidas', short: 'La liebre nota cuando la sacuden.',
              detail: `<p>Bloque: ${b('on shake')} en <strong>Input</strong>.</p><p>Idea: ¿Se asusta? ¿Se marea? ¿Salta de alegría?</p>` },
            { icon: '🎤', title: 'Micrófono', short: 'La liebre oye cuánto ruido hay.',
              detail: `<p>Bloque: ${b('sound level')} en <strong>Input</strong>, un número, igual que el nivel de luz.</p><p>Idea: si hay demasiado ruido, se aleja con sus motores.</p><p>Piensa: ¿Dónde debe estar la condición para que el Calliope la compruebe una y otra vez?</p>` },
          ],
          requirements: [
            'Se añaden al menos <strong>dos</strong> habilidades nuevas.',
            'Lo escribiste primero en tu cuaderno: <em>evento → reacción</em>.',
            'Cada reacción encaja con el carácter de tu liebre.',
            'Respirar, la luz, los botones y avanzar siguen funcionando.',
            'Muéstrale tu liebre a alguien: ¿puede adivinar su carácter?'
          ],
          hints: [
            `Pon los nuevos bloques de eventos en un espacio vacío, no dentro de ${b('forever')}.`
          ]
        }
      },

      /* ---- CAPÍTULO 7: SENTIR (Variables) — BONUS 1 ---- */
      {
        id: 7,
        title: 'Sentir',
        conceptLabel: 'Estados y variables',
        conceptShort: 'Variables',
        image: 'img/chapters/hare/h7.png',
        narrative: `<p>Los animales de verdad tienen sentimientos: hambre, saciedad, cansancio. Tu liebre debe recordar cuánto ha comido. ¡Es impaciente y quiere comida todo el tiempo!</p>`,
        problem: `<p>Cada vez que le das de comer a tu liebre (botón B), se enciende un LED RGB más. Cuando están encendidos los <strong>3 LED</strong>, está llena.</p>`,
        concept: C.variable,
        merksatz: M.variable,
        diagram: D.variable,
        guidedTask: {
          title: 'La liebre recibe comida',
          goal: 'Tu liebre recuerda en una variable lo llena que está y lo muestra con los LED RGB.',
          requirements: [
            'Hay una variable <code>food</code>. Al principio vale 0: ningún LED RGB está encendido.',
            'El botón B aumenta <code>food</code> en 1. Entonces se enciende un LED RGB más.',
            'Con 3 es suficiente: la liebre deja de comer y muestra que está llena.'
          ],
          hints: [
            'Las variables se crean en <strong>Variables</strong> → <strong>Make a Variable</strong>. Los LED RGB están en <strong>RGB LED</strong>.',
            'Para parar en 3, tu programa debe comprobar cuánto vale <code>food</code> <em>antes</em> de dar de comer.'
          ]
        }
      },

      /* ---- CAPÍTULO 8: APRENDER (AND / OR) — BONUS 2 ---- */
      {
        id: 8,
        title: 'Aprender',
        conceptLabel: 'Combinación de condiciones',
        conceptShort: 'Y / O',
        image: 'img/chapters/hare/h8.png',
        narrative: `<p>Hasta ahora tu liebre decide mirando una sola cosa. Los animales listos piensan en varias cosas a la vez: <em>Tengo hambre <strong>y</strong> hay luz, así que busco comida.</em></p>`,
        problem: `<p>Tu liebre debe tomar decisiones en las que mire <strong>dos cosas</strong> al mismo tiempo.</p>`,
        concept: C.andOr,
        merksatz: M.andOr,
        diagram: D.andOr,
        guidedTask: {
          title: 'La liebre piensa',
          goal: 'Tu liebre tiene dos sentimientos: <code>hunger</code> y <code>tiredness</code>. Los usa para decidir qué hacer.',
          requirements: [
            'Existen las variables <code>hunger</code> y <code>tiredness</code>. Las dos crecen con el tiempo.',
            'Si tiene mucha hambre <strong>y</strong> hay luz, busca comida: empieza a avanzar.',
            'Si está muy cansada <strong>o</strong> está oscuro, duerme: motores apagados.',
            'En cualquier otro caso, respira con normalidad.',
            'Puedes darle de comer y dejarla dormir; si no, los valores crecen para siempre.',
            'Tú eliges los umbrales, para que encajen con una liebre impaciente.'
          ],
          hints: [
            `El orden importa: en ${b('if … then … else if …')} gana la primera condición que sea verdadera.`
          ]
        }
      },

      /* ---- CAPÍTULO 9: ENCUENTRO (Algoritmos) — BONUS 2 ---- */
      {
        id: 9,
        title: 'Encuentro',
        conceptLabel: 'Algoritmos como planos',
        conceptShort: 'Algoritmos',
        image: 'img/chapters/hare/h9.png',
        narrative: `<p>Hoy tu liebre conoce a una tortuga. ¡Qué lenta! ¿Qué puede hacer? Pero entonces la liebre se da cuenta: la tortuga puede hacer exactamente lo mismo. Solo sus números son distintos.</p>`,
        problem: `<p>La liebre y la tortuga tienen casi el mismo programa. ¿Qué es exactamente lo que cambia, y pueden trabajar juntas?</p>`,
        concept: C.algorithm,
        merksatz: M.algorithm,
        diagram: D.parameter(300),
        guidedTask: {
          title: 'La liebre conoce a la tortuga',
          goal: 'Trabaja junto con alguien que haya programado la tortuga.',
          requirements: [
            'Comparad vuestros programas. Anota qué bloques son iguales y qué <strong>parámetros</strong> son distintos.',
            'Intercambiad los parámetros: tu liebre recibe los valores de la tortuga. ¿Cómo parece ahora?',
            'Conecta vuestros Calliopes por <strong>radio</strong>: la liebre avisa de un obstáculo y la tortuga responde.',
            'Inventad una tarea que solo funcione en pareja y programadla.'
          ],
          hints: [
            'Los dos Calliopes deben estar en el mismo <strong>grupo de radio</strong>.'
          ]
        }
      }
    ],

    /* ==========================================
       TORTUGA — 9 capítulos
       ========================================== */
    tortoise: [

      /* ---- CAPÍTULO 1: DESPERTAR (Secuencia) — BASICS ---- */
      {
        id: 1,
        title: 'Despertar',
        conceptLabel: 'Secuencia — Instrucciones en orden',
        conceptShort: 'Secuencia',
        image: 'img/chapters/tortoise/t1.png',
        narrative: `<p>Algo se mueve en una placa pequeña. Una tortuga se despierta, despacio, muy despacio. Nunca tiene prisa. No necesita ser rápida, necesita ser exacta.</p>`,
        problem: `<p>¿Cómo puedes hacer que el Calliope mini muestre distintas imágenes de LED <strong>una tras otra</strong>?</p>`,
        concept: C.sequence,
        merksatz: M.sequence,
        diagram: D.sequence(1500, 'diamond ◇'),
        guidedTask: {
          title: 'Tu tortuga muestra su primera señal de vida',
          steps: [
            { title: 'Abre el editor',
              text: `Ve a <a href="https://makecode.calliope.cc" target="_blank" rel="noopener">makecode.calliope.cc</a> y haz clic en <strong>New Project</strong>. Ponle un nombre.` },
            { title: 'Muestra un corazón',
              text: `Arrastra ${b('show leds')} desde <strong>Basic</strong> dentro de ${b('on start')}. Haz clic en los LED hasta ver un corazón.` },
            { title: 'Añade una pausa',
              text: `Arrastra ${b('pause (ms)')} desde <strong>Basic</strong> debajo. Ponlo en <strong>1500</strong>: la tortuga se toma su tiempo.` },
            { title: 'Muestra un icono',
              text: `Arrastra ${b('show icon')} debajo y elige el rombo (◇). Luego añade otra vez ${b('pause (ms) 1500')}.` },
            { title: 'Borra la pantalla',
              text: `Arrastra ${b('clear screen')} hasta el final.` },
            { title: 'Prueba tu programa',
              text: `Haz clic en ▶ en el simulador. ¿Primero el corazón, luego el rombo y después todo oscuro? ¡Esa es tu <strong>secuencia</strong>!`,
              textHw: `Haz clic en <strong>Download</strong> y arrastra el archivo a tu Calliope mini. ¿Primero el corazón, luego el rombo y después todo oscuro? ¡Esa es tu <strong>secuencia</strong>!` }
          ]
        }
      },

      /* ---- CAPÍTULO 2: RESPIRAR (Bucle infinito) — BASICS ---- */
      {
        id: 2,
        title: 'Respirar',
        conceptLabel: 'Bucle infinito',
        conceptShort: 'Bucle',
        image: 'img/chapters/tortoise/t2.png',
        narrative: `<p>Tu tortuga se mostró y luego se quedó quieta. Pero las tortugas no son piedras. Respiran: despacio, profundo y sin parar.</p>`,
        problem: `<p>¿Cómo puedes hacer que tu tortuga siga respirando <strong>para siempre</strong>?</p>`,
        concept: C.loop,
        merksatz: M.loop,
        diagram: D.loop(1500),
        guidedTask: {
          title: 'El latido de la tortuga',
          steps: [
            { title: 'Abre tu proyecto',
              text: 'Abre tu proyecto del Capítulo 1.' },
            { title: 'Encuentra el bloque forever',
              text: `El bloque ${b('forever')} ya está en el editor. Todo lo que hay dentro se repite sin parar.` },
            { title: 'Muestra un corazón grande',
              text: `Arrastra ${b('show leds')} dentro de ${b('forever')}. Dibuja un corazón grande.` },
            { title: 'Pausa: inspirar',
              text: `Añade ${b('pause (ms)')} y ponlo en <strong>1500</strong>. La tortuga respira despacio y profundo.` },
            { title: 'Muestra un corazón pequeño',
              text: `Añade otro ${b('show leds')}. Dibuja un corazón pequeño: eso es espirar.` },
            { title: 'Pausa: espirar',
              text: `Añade otra vez ${b('pause (ms) 1500')}.` },
            { title: 'Observa',
              text: 'Inicia el simulador. Grande … pequeño … grande … pequeño … ¡Tu tortuga está respirando!',
              textHw: 'Descarga el programa en tu Calliope mini. Grande … pequeño … grande … pequeño … ¡Tu tortuga está respirando!' }
          ]
        }
      },

      /* ---- CAPÍTULO 3: PERCIBIR (Sensores) — BASICS ---- */
      {
        id: 3,
        title: 'Percibir',
        conceptLabel: 'Entradas y sensores',
        conceptShort: 'Sensores',
        image: 'img/chapters/tortoise/t3.png',
        narrative: `<p>Tu tortuga respira de día y de noche. Pero las tortugas de verdad esperan al sol. Tu Calliope tiene un <strong>sensor de luz</strong>: con él la tortuga puede saber si hay luz. Solo se despierta cuando hay mucha luz.</p>`,
        problem: `<p>Tu tortuga solo debe respirar cuando hay <strong>luz</strong>. En la oscuridad debe descansar.</p>`,
        concept: C.sensor,
        merksatz: M.sensor,
        diagram: D.sensor(1500, 120),
        guidedTask: {
          title: 'La tortuga siente el sol',
          steps: [
            { title: 'Conoce el sensor',
              text: `En <strong>Input</strong> encontrarás ${b('light level')}. Este bloque te da un número.` },
            { title: 'Muestra el nivel de luz',
              text: `Arrastra ${b('show number')} dentro de ${b('forever')} y pon ${b('light level')} dentro. Prueba: ¿cómo cambia el número?` },
            { title: 'Prepara una condición',
              text: `Saca otra vez ${b('show number')}. Arrastra ${b('if … then … else')} desde <strong>Logic</strong> dentro de ${b('forever')}.` },
            { title: 'Fija el umbral',
              text: `Construye la condición ${b('light level > 120')}. La comparación la encontrarás en <strong>Logic</strong>.` },
            { title: 'Añade la animación de despierta',
              text: 'Mueve tu animación de respiración (corazón grande, pausa, corazón pequeño, pausa) a la parte <strong>then</strong>.' },
            { title: 'Añade el modo descanso',
              text: `Pon ${b('show string "z"')} en la parte <strong>else</strong>. La tortuga está descansando.` },
            { title: 'Prueba con luz y sombra',
              text: 'Pon el nivel de luz bajo en el simulador → la tortuga descansa. Ponlo alto → se despierta.',
              textHw: 'Descarga el programa. Tapa el sensor → la tortuga descansa. Mucha luz → se despierta.' }
          ]
        }
      },

      /* ---- CAPÍTULO 4: DECIDIR (Si-Entonces) — BASICS ---- */
      {
        id: 4,
        title: 'Decidir',
        conceptLabel: 'Condiciones — Si-Entonces',
        conceptShort: 'Si-Entonces',
        image: 'img/chapters/tortoise/t4.png',
        narrative: `<p>Tu tortuga se despierta cuando brilla el sol. Ahora debe reaccionar a ti: el <strong>botón A</strong> significa acariciar, el <strong>botón B</strong> significa dar de comer. La tortuga piensa un momento primero y luego responde.</p>`,
        problem: `<p>Tu tortuga debe mostrar algo distinto cuando la acaricias (A) que cuando le das de comer (B), y seguir respirando entre una cosa y otra.</p>`,
        concept: C.condition,
        merksatz: M.condition,
        diagram: D.buttons(true),
        guidedTask: {
          title: 'La tortuga aprende a distinguir',
          steps: [
            { title: 'Botón A: acariciar',
              text: `Arrastra ${b('on button A pressed')} desde <strong>Input</strong> a un espacio vacío.` },
            { title: 'Alegría pensativa',
              text: `Primero piensa: ${b('pause (ms) 1000')}. Después una imagen de LED de alegría, ${b('pause (ms) 500')} y ${b('clear screen')}.` },
            { title: 'Botón B: dar de comer',
              text: `Arrastra otro ${b('on button A pressed')} y cámbialo a <strong>B</strong>.` },
            { title: 'Muestra que come',
              text: 'Aquí también piensa primero. Después elige una imagen distinta a la de A. Haz la pausa y borra la pantalla como antes.' },
            { title: 'Sigue respirando',
              text: `Tu bloque ${b('forever')} se queda como está. Así la tortuga sigue respirando.` },
            { title: 'Prueba los dos botones',
              text: 'Haz clic en A y B en el simulador. Piensa, se alegra, come y sigue respirando entre una cosa y otra.',
              textHw: 'Descarga el programa y pulsa A y B en tu Calliope mini.' }
          ]
        }
      },

      /* ---- CAPÍTULO 5: MOVER (Motores + Ultrasonido) — BASICS ---- */
      {
        id: 5,
        title: 'Mover',
        conceptLabel: 'Motores y ultrasonido',
        conceptShort: 'Motores',
        image: 'img/chapters/tortoise/t5.png',
        narrative: `<p>Tu tortuga sabe respirar, ver y reaccionar, pero se queda quieta. Con el <strong>Motion Kit</strong> consigue ruedas y un <strong>sensor de ultrasonido</strong> que mide distancias. ¡Lenta, pero imparable!</p>`,
        problem: `<p>Tu tortuga debe empezar a avanzar cuando hay luz, pero detenerse cuando hay un obstáculo delante.</p>`,
        concept: C.nested,
        merksatz: M.nested,
        diagram: D.motors(80),
        guidedTask: {
          title: 'La tortuga aprende a moverse',
          steps: [
            { title: 'Añade la extensión MotionKit',
              text: 'Abre tu proyecto. Haz clic en <strong>Extensions</strong> y elige <strong>MotionKit (V2)</strong>. Los bloques nuevos están en la categoría <strong>MotionKit</strong>. ¿No aparece en la lista? Pega el enlace <a href="https://github.com/tinysuperlab/MotionKitV2" target="_blank" rel="noopener">github.com/tinysuperlab/MotionKitV2</a> en el cuadro de búsqueda.' },
            { title: 'Cambia la condición de luz',
              text: `En ${b('forever')} ya tienes ${b('if light level > 120 then … else')}. Cambia el número a <strong>10</strong>.` },
            { title: 'Avanza cuando hay luz',
              text: `Pon ${b('Motor both Direction forward Speed 80')} de <strong>MotionKit</strong> en la parte <strong>then</strong>, encima de tu animación de respiración.` },
            { title: 'Para en la oscuridad',
              text: `Pon ${b('Motors both stop')} en la parte <strong>else</strong>, junto a tu "z". Prueba: oscuridad → la tortuga se detiene.` },
            { title: 'Añade una segunda condición',
              text: `Arrastra un nuevo ${b('if … then … else')} <strong>dentro de la parte then</strong>. Condición: ${b('Ultrasonic cm > 5')} (de <strong>MotionKit</strong>).` },
            { title: 'Ordena los bloques',
              text: `Mueve ${b('Motor both … forward')} y la animación de respiración al <strong>then interior</strong>. Pon ${b('Motors both stop')} en el <strong>else interior</strong>.` },
            { title: 'Prueba',
              text: 'Haz clic en <strong>Download</strong> y arrastra el archivo .hex al <a href="simulator.html" target="_blank" rel="noopener">simulador del jardín</a>. Poca luz → descansa. Mucha luz → avanza. Seto delante → se detiene.',
              textHw: 'Descarga el programa en tu Calliope. Luz encendida → avanza. Mano delante del sensor → se detiene. Luz apagada → descansa.' }
          ]
        }
      },

      /* ---- CAPÍTULO 6: MI ANIMAL (Eventos / Integración) — BONUS 1 ---- */
      {
        id: 6,
        title: 'Mi animal',
        conceptLabel: 'Personalidad — Integración',
        conceptShort: 'Integración',
        image: 'img/chapters/tortoise/t6.png',
        narrative: `<p>Hasta ahora seguías instrucciones. Ahora conviertes a tu tortuga en <em>tu</em> animal. Nuevos sentidos la esperan: el <strong>tacto</strong>, las <strong>sacudidas</strong> y los <strong>sonidos</strong>.</p>`,
        problem: `<p>¿Cómo reacciona tu tortuga cuando alguien la toca, la sacude o le grita? Tú decides, para que encaje con una tortuga tranquila y reflexiva.</p>`,
        concept: C.events,
        merksatz: M.events,
        diagram: D.events('show icon: dizzy'),
        guidedTask: {
          title: 'Dale una personalidad a tu tortuga',
          goal: 'Elige nuevas habilidades y añádelas a tu programa. Primero planea en tu cuaderno cómo debe reaccionar tu tortuga.',
          abilities: [
            { icon: '👆', title: 'Pines táctiles', short: 'La tortuga siente el contacto.',
              detail: `<p>Bloque: ${b('on pin P1 touched')} en <strong>Input</strong>.</p><p>Idea: un toque a la izquierda → gira con suavidad hacia la derecha.</p>` },
            { icon: '📳', title: 'Sacudidas', short: 'La tortuga nota cuando la sacuden.',
              detail: `<p>Bloque: ${b('on shake')} en <strong>Input</strong>.</p><p>Idea: ¿Se esconde en su caparazón? ¿Espera hasta que todo vuelva a estar en calma?</p>` },
            { icon: '🎤', title: 'Micrófono', short: 'La tortuga oye cuánto ruido hay.',
              detail: `<p>Bloque: ${b('sound level')} en <strong>Input</strong>, un número, igual que el nivel de luz.</p><p>Idea: si hay demasiado ruido, se detiene del susto.</p><p>Piensa: ¿Dónde debe estar la condición para que el Calliope la compruebe una y otra vez?</p>` },
          ],
          requirements: [
            'Se añaden al menos <strong>dos</strong> habilidades nuevas.',
            'Lo escribiste primero en tu cuaderno: <em>evento → reacción</em>.',
            'Cada reacción encaja con el carácter de tu tortuga.',
            'Respirar, la luz, los botones y avanzar siguen funcionando.',
            'Muéstrale tu tortuga a alguien: ¿puede adivinar su carácter?'
          ],
          hints: [
            `Pon los nuevos bloques de eventos en un espacio vacío, no dentro de ${b('forever')}.`
          ]
        }
      },

      /* ---- CAPÍTULO 7: SENTIR (Variables) — BONUS 1 ---- */
      {
        id: 7,
        title: 'Sentir',
        conceptLabel: 'Estados y variables',
        conceptShort: 'Variables',
        image: 'img/chapters/tortoise/t7.png',
        narrative: `<p>Los animales de verdad tienen sentimientos: hambre, saciedad, cansancio. Tu tortuga debe recordar cuánto ha comido. No necesita mucho, pero tú no debes olvidarlo.</p>`,
        problem: `<p>Cada vez que le das de comer a tu tortuga (botón B), se enciende un LED RGB más. Cuando están encendidos los <strong>3 LED</strong>, está llena.</p>`,
        concept: C.variable,
        merksatz: M.variable,
        diagram: D.variable,
        guidedTask: {
          title: 'La tortuga recibe comida',
          goal: 'Tu tortuga recuerda en una variable lo llena que está y lo muestra con los LED RGB.',
          requirements: [
            'Hay una variable <code>food</code>. Al principio vale 0: ningún LED RGB está encendido.',
            'El botón B aumenta <code>food</code> en 1. Entonces se enciende un LED RGB más.',
            'Con 3 es suficiente: la tortuga deja de comer y muestra que está llena.'
          ],
          hints: [
            'Las variables se crean en <strong>Variables</strong> → <strong>Make a Variable</strong>. Los LED RGB están en <strong>RGB LED</strong>.',
            'Para parar en 3, tu programa debe comprobar cuánto vale <code>food</code> <em>antes</em> de dar de comer.'
          ]
        }
      },

      /* ---- CAPÍTULO 8: APRENDER (AND / OR) — BONUS 2 ---- */
      {
        id: 8,
        title: 'Aprender',
        conceptLabel: 'Combinación de condiciones',
        conceptShort: 'Y / O',
        image: 'img/chapters/tortoise/t8.png',
        narrative: `<p>Hasta ahora tu tortuga decide mirando una sola cosa. Los animales sabios sopesan varias cosas: <em>Tengo hambre <strong>y</strong> brilla el sol, así que busco comida.</em></p>`,
        problem: `<p>Tu tortuga debe tomar decisiones en las que mire <strong>dos cosas</strong> al mismo tiempo.</p>`,
        concept: C.andOr,
        merksatz: M.andOr,
        diagram: D.andOr,
        guidedTask: {
          title: 'La tortuga sopesa',
          goal: 'Tu tortuga tiene dos sentimientos: <code>hunger</code> y <code>tiredness</code>. Los usa para decidir qué hacer.',
          requirements: [
            'Existen las variables <code>hunger</code> y <code>tiredness</code>. Las dos crecen con el tiempo.',
            'Si tiene mucha hambre <strong>y</strong> hay luz, busca comida: empieza a avanzar despacio.',
            'Si está muy cansada <strong>o</strong> está oscuro, descansa: motores apagados.',
            'En cualquier otro caso, respira con normalidad.',
            'Puedes darle de comer y dejarla descansar; si no, los valores crecen para siempre.',
            'Tú eliges los umbrales, para que encajen con una tortuga paciente.'
          ],
          hints: [
            `El orden importa: en ${b('if … then … else if …')} gana la primera condición que sea verdadera.`
          ]
        }
      },

      /* ---- CAPÍTULO 9: ENCUENTRO (Algoritmos) — BONUS 2 ---- */
      {
        id: 9,
        title: 'Encuentro',
        conceptLabel: 'Algoritmos como planos',
        conceptShort: 'Algoritmos',
        image: 'img/chapters/tortoise/t9.png',
        narrative: `<p>Hoy tu tortuga conoce a una liebre. ¡Qué agitada! ¿Qué le pasa? Pero entonces la tortuga se da cuenta: la liebre puede hacer exactamente lo mismo. Solo sus números son distintos.</p>`,
        problem: `<p>La tortuga y la liebre tienen casi el mismo programa. ¿Qué es exactamente lo que cambia, y pueden trabajar juntas?</p>`,
        concept: C.algorithm,
        merksatz: M.algorithm,
        diagram: D.parameter(1500),
        guidedTask: {
          title: 'La tortuga conoce a la liebre',
          goal: 'Trabaja junto con alguien que haya programado la liebre.',
          requirements: [
            'Comparad vuestros programas. Anota qué bloques son iguales y qué <strong>parámetros</strong> son distintos.',
            'Intercambiad los parámetros: tu tortuga recibe los valores de la liebre. ¿Cómo parece ahora?',
            'Conecta vuestros Calliopes por <strong>radio</strong>: la liebre avisa de un obstáculo y la tortuga responde.',
            'Inventad una tarea que solo funcione en pareja y programadla.'
          ],
          hints: [
            'Los dos Calliopes deben estar en el mismo <strong>grupo de radio</strong>.'
          ]
        }
      }
    ]
  };
})();
