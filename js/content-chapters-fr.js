/* =============================================
   CONTENU FRANÇAIS — content-chapters-fr.js
   9 chapitres par parcours (Lièvre / Tortue).
   À charger APRÈS content-translations.js :
   remplace CONTENT_FR.chapters par les chapitres complets.
   Les noms de blocs MakeCode (b('…')), les catégories
   (Basic, Input, Logic …) et les données des diagrammes
   restent en anglais pour correspondre à l'éditeur MakeCode.
   ============================================= */

window.CONTENT_FR = window.CONTENT_FR || {};

window.CONTENT_FR.chapters = (function () {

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

  /* ---------- Phrases à retenir (identiques pour les deux animaux) ---------- */
  const M = {
    sequence: 'Une <strong>séquence</strong> est une liste d\'instructions que le Calliope exécute l\'une après l\'autre, de haut en bas.',
    loop: 'Tout ce qui se trouve dans le bloc <strong>forever</strong> est répété encore et encore. C\'est une <strong>boucle infinie</strong>.',
    sensor: 'Un <strong>capteur</strong> mesure quelque chose dans le monde (par exemple la lumière) et donne un nombre au programme. C\'est une <strong>entrée</strong>.',
    condition: 'Avec <strong>if … then</strong>, le Calliope décide : seulement si la condition est vraie (par exemple le bouton A est appuyé), il exécute ces instructions.',
    nested: 'Une condition peut se trouver dans une autre (<strong>condition imbriquée</strong>). La condition intérieure n\'est vérifiée que si la condition extérieure est vraie.',
    events: 'Un programme peut réagir à de nombreux <strong>événements</strong>. Chaque événement a son propre bloc.',
    variable: 'Une <strong>variable</strong> est une boîte de rangement avec un nom. Le Calliope y retient une valeur qui peut changer.',
    andOr: 'Avec <strong>ET</strong> (and), les deux conditions doivent être vraies. Avec <strong>OU</strong> (or), il suffit qu\'une seule soit vraie.',
    algorithm: 'Un <strong>algorithme</strong> est un plan précis d\'étapes. Avec des <strong>paramètres</strong> (par exemple la durée de la pause), je change son comportement sans changer les étapes.'
  };

  /* ---------- Courtes explications pour la boîte à retenir ---------- */
  const C = {
    sequence: `<p>Le Calliope exécute tes blocs <strong>dans l'ordre</strong> – de haut en bas. Si tu échanges deux blocs, il se passe autre chose.</p>`,
    loop: `<p>Ce qui se trouve dans ${b('on start')} n'a lieu qu'une seule fois. Ce qui se trouve dans ${b('forever')} recommence tout en haut après le dernier bloc.</p>`,
    sensor: `<p>Le capteur de luminosité donne un nombre de <strong>0</strong> (noir complet) à <strong>255</strong> (très lumineux). Avec ${b('if … then … else')}, ton programme vérifie ce nombre.</p>`,
    condition: `<p>Le bloc ${b('on button A pressed')} attend. <strong>Si</strong> le bouton est appuyé, <strong>alors</strong> les instructions à l'intérieur s'exécutent. Le bloc ${b('if … then … else')} du chapitre 3 fonctionne de la même façon.</p>`,
    nested: `<p>Le capteur à ultrasons mesure la distance en cm – comme un sonar. D'abord, le Calliope vérifie la lumière. Seulement s'il fait clair, il vérifie aussi la distance.</p>`,
    events: `<p>Ton Calliope peut attendre beaucoup de choses en même temps : boutons, toucher, secousses. Chaque événement démarre son propre bloc dès qu'il se produit.</p>`,
    variable: `<p>Pour retenir quelque chose, le Calliope a besoin d'une <strong>variable</strong> : un tiroir avec une étiquette qui contient un nombre. Le diagramme montre un exemple : un compteur compte combien de fois le bouton A a été appuyé.</p>`,
    andOr: `<p>Avec ${b('… and …')} et ${b('… or …')} de <strong>Logic</strong>, tu relies deux conditions en une seule.</p>`,
    algorithm: `<p>Les nombres de ton programme – pauses, vitesse, seuils – s'appellent des <strong>paramètres</strong>. Mêmes étapes, autres paramètres : un autre caractère.</p>`
  };

  return {

    /* ==========================================
       LIÈVRE — 9 chapitres
       ========================================== */
    hare: [

      /* ---- CHAPITRE 1 : ÉVEIL (Séquence) ---- */
      {
        id: 1,
        title: 'Éveil',
        conceptLabel: 'Séquence — Instructions l\'une après l\'autre',
        conceptShort: 'Séquence',
        image: 'img/chapters/hare/h1.png',
        narrative: `<p>Une lumière clignote sur une petite carte. C'est un lièvre – pas fait de poils, mais de lumière et d'électricité. Il vient d'être allumé et veut montrer : <em>Me voilà !</em></p>`,
        problem: `<p>Comment peux-tu faire en sorte que le Calliope mini affiche différentes images LED <strong>l'une après l'autre</strong> ?</p>`,
        concept: C.sequence,
        merksatz: M.sequence,
        diagram: D.sequence(500, 'arrow ↑'),
        guidedTask: {
          title: 'Ton lièvre montre son premier signe de vie',
          steps: [
            { title: 'Ouvre l\'éditeur',
              text: `Va sur <a href="https://makecode.calliope.cc" target="_blank" rel="noopener">makecode.calliope.cc</a> et clique sur <strong>New Project</strong>. Donne-lui un nom.` },
            { title: 'Affiche un cœur',
              text: `Glisse ${b('show leds')} depuis <strong>Basic</strong> dans ${b('on start')}. Clique sur les LED jusqu'à voir un cœur.` },
            { title: 'Ajoute une pause',
              text: `Glisse ${b('pause (ms)')} depuis <strong>Basic</strong> en dessous. Mets-la à <strong>500</strong> – le lièvre est rapide !` },
            { title: 'Affiche une flèche',
              text: `Glisse ${b('show icon')} en dessous et choisis la flèche qui pointe vers le haut. Ajoute ensuite à nouveau ${b('pause (ms) 500')}.` },
            { title: 'Efface l\'écran',
              text: `Glisse ${b('clear screen')} tout en bas.` },
            { title: 'Teste ton programme',
              text: `Clique sur ▶ dans le simulateur. D'abord le cœur, puis la flèche, puis tout est sombre ? C'est ta <strong>séquence</strong> !`,
              textHw: `Clique sur <strong>Download</strong> et glisse le fichier sur ton Calliope mini. D'abord le cœur, puis la flèche, puis tout est sombre ? C'est ta <strong>séquence</strong> !` }
          ]
        }
      },

      /* ---- CHAPITRE 2 : RESPIRATION (Boucle infinie) ---- */
      {
        id: 2,
        title: 'Respiration',
        conceptLabel: 'Boucle infinie',
        conceptShort: 'Boucle',
        image: 'img/chapters/hare/h2.png',
        narrative: `<p>Ton lièvre s'est montré – et puis il est devenu silencieux. Mais les êtres vivants ne s'arrêtent pas comme ça. Ils respirent, encore et encore. Et un lièvre respire vite !</p>`,
        problem: `<p>Comment peux-tu faire en sorte que ton lièvre respire <strong>sans fin</strong> ?</p>`,
        concept: C.loop,
        merksatz: M.loop,
        diagram: D.loop(300),
        guidedTask: {
          title: 'Les battements de cœur du lièvre',
          steps: [
            { title: 'Ouvre ton projet',
              text: 'Ouvre ton projet du chapitre 1.' },
            { title: 'Trouve le bloc forever',
              text: `Le bloc ${b('forever')} est déjà dans l'éditeur. Tout ce qui s'y trouve se répète sans fin.` },
            { title: 'Affiche un grand cœur',
              text: `Glisse ${b('show leds')} dans ${b('forever')}. Dessine un grand cœur.` },
            { title: 'Pause – inspirer',
              text: `Ajoute ${b('pause (ms)')} et mets-la à <strong>300</strong>. Le lièvre respire vite !` },
            { title: 'Affiche un petit cœur',
              text: `Ajoute un autre ${b('show leds')}. Dessine un petit cœur – c'est l'expiration.` },
            { title: 'Pause – expirer',
              text: `Ajoute encore ${b('pause (ms) 300')}.` },
            { title: 'Observe',
              text: 'Lance le simulateur. Grand, petit, grand, petit … Ton lièvre respire !',
              textHw: 'Télécharge le programme sur ton Calliope mini. Grand, petit, grand, petit … Ton lièvre respire !' }
          ]
        }
      },

      /* ---- CHAPITRE 3 : PERCEPTION (Capteurs) ---- */
      {
        id: 3,
        title: 'Perception',
        conceptLabel: 'Entrées et capteurs',
        conceptShort: 'Capteurs',
        image: 'img/chapters/hare/h3.png',
        narrative: `<p>Ton lièvre respire jour et nuit. Mais les vrais lièvres dorment quand il fait noir. Ton Calliope a un <strong>capteur de luminosité</strong> – grâce à lui, le lièvre peut savoir s'il fait clair ou sombre. Un peu de lumière suffit au lièvre.</p>`,
        problem: `<p>Ton lièvre ne doit respirer que lorsqu'il fait <strong>clair</strong>. Dans le noir, il doit dormir.</p>`,
        concept: C.sensor,
        merksatz: M.sensor,
        diagram: D.sensor(300, 50),
        guidedTask: {
          title: 'Le lièvre voit la lumière',
          steps: [
            { title: 'Fais connaissance avec le capteur',
              text: `Sous <strong>Input</strong>, tu trouves ${b('light level')}. Ce bloc te donne un nombre.` },
            { title: 'Affiche la luminosité',
              text: `Glisse ${b('show number')} dans ${b('forever')} et place ${b('light level')} à l'intérieur. Teste : comment le nombre change-t-il ?` },
            { title: 'Prépare une condition',
              text: `Retire à nouveau ${b('show number')}. Glisse ${b('if … then … else')} depuis <strong>Logic</strong> dans ${b('forever')}.` },
            { title: 'Fixe le seuil',
              text: `Construis la condition ${b('light level > 50')}. Tu trouves la comparaison dans <strong>Logic</strong>.` },
            { title: 'Ajoute l\'animation d\'éveil',
              text: 'Déplace ton animation de respiration (grand cœur, pause, petit cœur, pause) dans la partie <strong>then</strong>.' },
            { title: 'Ajoute le mode sommeil',
              text: `Place ${b('show string "z"')} dans la partie <strong>else</strong>. Le lièvre dort.` },
            { title: 'Teste avec la lumière et l\'ombre',
              text: 'Mets la luminosité au plus bas dans le simulateur → le lièvre dort. Mets-la au plus haut → il se réveille.',
              textHw: 'Télécharge le programme. Couvre le capteur → le lièvre dort. Allume la lumière → il se réveille.' }
          ]
        }
      },

      /* ---- CHAPITRE 4 : DÉCISION (Si-Alors) ---- */
      {
        id: 4,
        title: 'Décision',
        conceptLabel: 'Conditions — Si-Alors',
        conceptShort: 'Si-Alors',
        image: 'img/chapters/hare/h4.png',
        narrative: `<p>Ton lièvre se réveille quand il fait clair. Maintenant, il doit réagir à toi : le <strong>bouton A</strong> veut dire caresser, le <strong>bouton B</strong> veut dire nourrir. Le lièvre réagit en un éclair.</p>`,
        problem: `<p>Ton lièvre doit montrer quelque chose de différent quand tu le caresses (A) et quand tu le nourris (B) – et continuer à respirer entre-temps.</p>`,
        concept: C.condition,
        merksatz: M.condition,
        diagram: D.buttons(false),
        guidedTask: {
          title: 'Le lièvre apprend à faire la différence',
          steps: [
            { title: 'Bouton A : caresser',
              text: `Glisse ${b('on button A pressed')} depuis <strong>Input</strong> vers un endroit libre.` },
            { title: 'Montre la joie',
              text: `Comment ton lièvre montre-t-il sa joie ? Place une image LED ou une icône à l'intérieur. Puis ${b('pause (ms) 500')} et ${b('clear screen')}.` },
            { title: 'Bouton B : nourrir',
              text: `Glisse un autre ${b('on button A pressed')} et change-le en <strong>B</strong>.` },
            { title: 'Montre qu\'il mange',
              text: 'Que montre ton lièvre quand il mange ? Choisis une autre image que pour A. Pause et effacement comme avant.' },
            { title: 'Continue à respirer',
              text: `Ton bloc ${b('forever')} reste tel quel. Ainsi, le lièvre continue à respirer.` },
            { title: 'Teste les deux boutons',
              text: 'Clique sur A et B dans le simulateur. Le lièvre est content, mange – et continue à respirer entre-temps.',
              textHw: 'Télécharge le programme et appuie sur A et B sur ton Calliope mini.' }
          ]
        }
      },

      /* ---- CHAPITRE 5 : MOUVEMENT (Moteurs + ultrasons) ---- */
      {
        id: 5,
        title: 'Mouvement',
        conceptLabel: 'Moteurs et ultrasons',
        conceptShort: 'Moteurs',
        image: 'img/chapters/hare/h5.png',
        narrative: `<p>Ton lièvre sait respirer, voir et réagir – mais il reste immobile. Avec le <strong>Motion Kit</strong>, il reçoit des roues et un <strong>capteur à ultrasons</strong> qui mesure les distances.</p>`,
        problem: `<p>Ton lièvre doit se mettre à rouler quand il fait clair – mais s'arrêter quand il y a un obstacle devant lui.</p>`,
        concept: C.nested,
        merksatz: M.nested,
        diagram: D.motors(200),
        guidedTask: {
          title: 'Le lièvre apprend à bouger',
          steps: [
            { title: 'Ajoute l\'extension MotionKit',
              text: 'Ouvre ton projet. Clique sur <strong>Extensions</strong> et choisis <strong>MotionKit (V2)</strong>. Les nouveaux blocs se trouvent dans la catégorie <strong>MotionKit</strong>. Elle n\'est pas dans la liste ? Colle le lien <a href="https://github.com/tinysuperlab/MotionKitV2" target="_blank" rel="noopener">github.com/tinysuperlab/MotionKitV2</a> dans la zone de recherche.' },
            { title: 'Change la condition de lumière',
              text: `Dans ${b('forever')}, tu as déjà ${b('if light level > 50 then … else')}. Change le nombre en <strong>10</strong>.` },
            { title: 'Roule quand il fait clair',
              text: `Place ${b('Motor both Direction forward Speed 200')} de <strong>MotionKit</strong> dans la partie <strong>then</strong>, au-dessus de ton animation de respiration.` },
            { title: 'Arrête-le dans le noir',
              text: `Place ${b('Motors both stop')} dans la partie <strong>else</strong>, à côté de ton « z ». Teste : noir → le lièvre s'arrête.` },
            { title: 'Ajoute une deuxième condition',
              text: `Glisse un nouveau ${b('if … then … else')} <strong>dans la partie then</strong>. Condition : ${b('Ultrasonic cm > 5')} (de <strong>MotionKit</strong>).` },
            { title: 'Trie les blocs',
              text: `Déplace ${b('Motor both … forward')} et l'animation de respiration dans le <strong>then intérieur</strong>. Place ${b('Motors both stop')} dans le <strong>else intérieur</strong>.` },
            { title: 'Teste',
              text: 'Clique sur <strong>Download</strong> et glisse le fichier .hex dans le <a href="simulator.html" target="_blank" rel="noopener">simulateur de jardin</a>. Peu de lumière → il dort. Beaucoup de lumière → il roule. Haie devant lui → il s\'arrête.',
              textHw: 'Télécharge le programme sur ton Calliope. Lumière allumée → il roule. Main devant le capteur → il s\'arrête. Lumière éteinte → il dort.' }
          ]
        }
      },

      /* ---- CHAPITRE 6 : MON ANIMAL (Événements / Intégration) — BONUS 1 ---- */
      {
        id: 6,
        title: 'Mon animal',
        conceptLabel: 'Personnalité — Intégration',
        conceptShort: 'Intégration',
        image: 'img/chapters/hare/h6.png',
        narrative: `<p>Jusqu'ici, tu as suivi des instructions. Maintenant, tu transformes ton lièvre en <em>ton</em> animal. De nouveaux sens l'attendent : le <strong>toucher</strong>, les <strong>secousses</strong> et les <strong>sons</strong>.</p>`,
        problem: `<p>Comment ton lièvre réagit-il quand quelqu'un le touche, le secoue ou lui crie dessus ? C'est toi qui décides – pour qu'il corresponde à un lièvre rapide et impatient.</p>`,
        concept: C.events,
        merksatz: M.events,
        diagram: D.events('show icon: dizzy'),
        guidedTask: {
          title: 'Donne une personnalité à ton lièvre',
          goal: 'Choisis de nouvelles capacités et ajoute-les à ton programme. Prévois d\'abord dans ton cahier comment ton lièvre doit réagir.',
          abilities: [
            { icon: '👆', title: 'Broches tactiles', short: 'Le lièvre sent le toucher.',
              detail: `<p>Bloc : ${b('on pin P1 touched')} dans <strong>Input</strong>.</p><p>Idée : toucher à gauche → le lièvre esquive vers la droite.</p>` },
            { icon: '📳', title: 'Secousses', short: 'Le lièvre remarque quand on le secoue.',
              detail: `<p>Bloc : ${b('on shake')} dans <strong>Input</strong>.</p><p>Idée : a-t-il peur ? A-t-il le vertige ? Saute-t-il de joie ?</p>` },
            { icon: '🎤', title: 'Microphone', short: 'Le lièvre entend s\'il y a du bruit.',
              detail: `<p>Bloc : ${b('sound level')} dans <strong>Input</strong> – un nombre, comme la luminosité.</p><p>Idée : si c'est trop bruyant, il se détourne avec ses moteurs.</p><p>Réfléchis : où la condition doit-elle se trouver pour que le Calliope la vérifie encore et encore ?</p>` },
          ],
          requirements: [
            'Au moins <strong>deux</strong> nouvelles capacités sont ajoutées.',
            'Tu l\'as d\'abord noté dans ton cahier : <em>événement → réaction</em>.',
            'Chaque réaction correspond au caractère de ton lièvre.',
            'La respiration, la lumière, les boutons et le déplacement fonctionnent toujours.',
            'Montre ton lièvre à quelqu\'un : peut-il deviner son caractère ?'
          ],
          hints: [
            `Place les nouveaux blocs d'événement à un endroit libre – pas dans ${b('forever')}.`
          ]
        }
      },

      /* ---- CHAPITRE 7 : ÉMOTIONS (Variables) — BONUS 1 ---- */
      {
        id: 7,
        title: 'Émotions',
        conceptLabel: 'États et variables',
        conceptShort: 'Variables',
        image: 'img/chapters/hare/h7.png',
        narrative: `<p>Les vrais animaux ont des émotions : faim, satiété, fatigue. Ton lièvre doit retenir combien il a mangé. Il est impatient – il veut de la nourriture tout le temps !</p>`,
        problem: `<p>Chaque fois que tu nourris ton lièvre (bouton B), une LED RVB de plus s'allume. Quand les <strong>3 LED</strong> sont allumées, il est rassasié.</p>`,
        concept: C.variable,
        merksatz: M.variable,
        diagram: D.variable,
        guidedTask: {
          title: 'Le lièvre reçoit à manger',
          goal: 'Ton lièvre retient dans une variable à quel point il est rassasié et le montre avec les LED RVB.',
          requirements: [
            'Il y a une variable <code>food</code>. Au début, elle vaut 0 – aucune LED RVB n\'est allumée.',
            'Le bouton B augmente <code>food</code> de 1. Alors une LED RVB de plus s\'allume.',
            'À 3, c\'est assez : le lièvre arrête de manger et montre qu\'il est rassasié.'
          ],
          hints: [
            'Tu crées des variables sous <strong>Variables</strong> → <strong>Make a Variable</strong>. Tu trouves les LED RVB sous <strong>RGB LED</strong>.',
            'Pour t\'arrêter à 3, ton programme doit vérifier la valeur de <code>food</code> <em>avant</em> de nourrir.'
          ]
        }
      },

      /* ---- CHAPITRE 8 : APPRENTISSAGE (ET / OU) — BONUS 2 ---- */
      {
        id: 8,
        title: 'Apprentissage',
        conceptLabel: 'Combinaison de conditions',
        conceptShort: 'ET / OU',
        image: 'img/chapters/hare/h8.png',
        narrative: `<p>Jusqu'ici, ton lièvre décide en regardant une seule chose. Les animaux malins pensent à plusieurs choses à la fois : <em>J'ai faim <strong>et</strong> il fait clair – alors je cherche de la nourriture.</em></p>`,
        problem: `<p>Ton lièvre doit prendre des décisions en regardant <strong>deux choses</strong> en même temps.</p>`,
        concept: C.andOr,
        merksatz: M.andOr,
        diagram: D.andOr,
        guidedTask: {
          title: 'Le lièvre réfléchit',
          goal: 'Ton lièvre reçoit deux sensations : <code>hunger</code> et <code>tiredness</code>. Il s\'en sert pour décider quoi faire.',
          requirements: [
            'Il y a les variables <code>hunger</code> et <code>tiredness</code>. Les deux augmentent avec le temps.',
            'S\'il a très faim <strong>et</strong> qu\'il fait clair, il cherche de la nourriture : il se met à rouler.',
            'S\'il est très fatigué <strong>ou</strong> s\'il fait sombre, il dort : moteurs éteints.',
            'Sinon, il respire normalement.',
            'Tu peux le nourrir et le laisser dormir – sinon les valeurs augmentent sans fin.',
            'Tu choisis toi-même les seuils – pour qu\'ils correspondent à un lièvre impatient.'
          ],
          hints: [
            `L'ordre compte : dans ${b('if … then … else if …')}, la première condition vraie l'emporte.`
          ]
        }
      },

      /* ---- CHAPITRE 9 : RENCONTRE (Algorithmes) — BONUS 2 ---- */
      {
        id: 9,
        title: 'Rencontre',
        conceptLabel: 'Algorithmes comme plans',
        conceptShort: 'Algorithmes',
        image: 'img/chapters/hare/h9.png',
        narrative: `<p>Aujourd'hui, ton lièvre rencontre une tortue. Si lente – que peut-elle faire ? Mais alors le lièvre remarque : elle peut faire exactement les mêmes choses. Seuls ses nombres sont différents.</p>`,
        problem: `<p>Le lièvre et la tortue ont presque le même programme. Qu'est-ce qui est exactement différent – et les deux peuvent-ils travailler ensemble ?</p>`,
        concept: C.algorithm,
        merksatz: M.algorithm,
        diagram: D.parameter(300),
        guidedTask: {
          title: 'Le lièvre rencontre la tortue',
          goal: 'Travaille avec quelqu\'un qui a programmé la tortue.',
          requirements: [
            'Comparez vos programmes. Notez quels blocs sont identiques et quels <strong>paramètres</strong> sont différents.',
            'Échangez les paramètres : ton lièvre reçoit les valeurs de la tortue. Comment se comporte-t-il maintenant ?',
            'Reliez vos Calliope par <strong>radio</strong> : le lièvre signale un obstacle, la tortue répond.',
            'Imaginez une tâche qui ne fonctionne qu\'à deux – et programmez-la.'
          ],
          hints: [
            'Les deux Calliope doivent être dans le même <strong>groupe radio</strong>.'
          ]
        }
      }
    ],

    /* ==========================================
       TORTUE — 9 chapitres
       ========================================== */
    tortoise: [

      /* ---- CHAPITRE 1 : ÉVEIL (Séquence) ---- */
      {
        id: 1,
        title: 'Éveil',
        conceptLabel: 'Séquence — Instructions l\'une après l\'autre',
        conceptShort: 'Séquence',
        image: 'img/chapters/tortoise/t1.png',
        narrative: `<p>Quelque chose bouge sur une petite carte. Une tortue se réveille – lentement, très lentement. Elle n'est jamais pressée. Elle n'a pas besoin d'être rapide, elle doit être précise.</p>`,
        problem: `<p>Comment peux-tu faire en sorte que le Calliope mini affiche différentes images LED <strong>l'une après l'autre</strong> ?</p>`,
        concept: C.sequence,
        merksatz: M.sequence,
        diagram: D.sequence(1500, 'diamond ◇'),
        guidedTask: {
          title: 'Ta tortue montre son premier signe de vie',
          steps: [
            { title: 'Ouvre l\'éditeur',
              text: `Va sur <a href="https://makecode.calliope.cc" target="_blank" rel="noopener">makecode.calliope.cc</a> et clique sur <strong>New Project</strong>. Donne-lui un nom.` },
            { title: 'Affiche un cœur',
              text: `Glisse ${b('show leds')} depuis <strong>Basic</strong> dans ${b('on start')}. Clique sur les LED jusqu'à voir un cœur.` },
            { title: 'Ajoute une pause',
              text: `Glisse ${b('pause (ms)')} depuis <strong>Basic</strong> en dessous. Mets-la à <strong>1500</strong> – la tortue prend son temps.` },
            { title: 'Affiche une icône',
              text: `Glisse ${b('show icon')} en dessous et choisis le losange (◇). Ajoute ensuite à nouveau ${b('pause (ms) 1500')}.` },
            { title: 'Efface l\'écran',
              text: `Glisse ${b('clear screen')} tout en bas.` },
            { title: 'Teste ton programme',
              text: `Clique sur ▶ dans le simulateur. D'abord le cœur, puis le losange, puis tout est sombre ? C'est ta <strong>séquence</strong> !`,
              textHw: `Clique sur <strong>Download</strong> et glisse le fichier sur ton Calliope mini. D'abord le cœur, puis le losange, puis tout est sombre ? C'est ta <strong>séquence</strong> !` }
          ]
        }
      },

      /* ---- CHAPITRE 2 : RESPIRATION (Boucle infinie) ---- */
      {
        id: 2,
        title: 'Respiration',
        conceptLabel: 'Boucle infinie',
        conceptShort: 'Boucle',
        image: 'img/chapters/tortoise/t2.png',
        narrative: `<p>Ta tortue s'est montrée – et puis elle est devenue silencieuse. Mais les tortues ne sont pas des pierres. Elles respirent : lentement, profondément, et sans arrêt.</p>`,
        problem: `<p>Comment peux-tu faire en sorte que ta tortue respire <strong>sans fin</strong> ?</p>`,
        concept: C.loop,
        merksatz: M.loop,
        diagram: D.loop(1500),
        guidedTask: {
          title: 'Les battements de cœur de la tortue',
          steps: [
            { title: 'Ouvre ton projet',
              text: 'Ouvre ton projet du chapitre 1.' },
            { title: 'Trouve le bloc forever',
              text: `Le bloc ${b('forever')} est déjà dans l'éditeur. Tout ce qui s'y trouve se répète sans fin.` },
            { title: 'Affiche un grand cœur',
              text: `Glisse ${b('show leds')} dans ${b('forever')}. Dessine un grand cœur.` },
            { title: 'Pause – inspirer',
              text: `Ajoute ${b('pause (ms)')} et mets-la à <strong>1500</strong>. La tortue respire lentement et profondément.` },
            { title: 'Affiche un petit cœur',
              text: `Ajoute un autre ${b('show leds')}. Dessine un petit cœur – c'est l'expiration.` },
            { title: 'Pause – expirer',
              text: `Ajoute encore ${b('pause (ms) 1500')}.` },
            { title: 'Observe',
              text: 'Lance le simulateur. Grand … petit … grand … petit … Ta tortue respire !',
              textHw: 'Télécharge le programme sur ton Calliope mini. Grand … petit … grand … petit … Ta tortue respire !' }
          ]
        }
      },

      /* ---- CHAPITRE 3 : PERCEPTION (Capteurs) ---- */
      {
        id: 3,
        title: 'Perception',
        conceptLabel: 'Entrées et capteurs',
        conceptShort: 'Capteurs',
        image: 'img/chapters/tortoise/t3.png',
        narrative: `<p>Ta tortue respire jour et nuit. Mais les vraies tortues attendent le soleil. Ton Calliope a un <strong>capteur de luminosité</strong> – grâce à lui, la tortue peut savoir s'il fait clair. Elle ne se réveille que lorsqu'il fait vraiment clair.</p>`,
        problem: `<p>Ta tortue ne doit respirer que lorsqu'il fait <strong>clair</strong>. Dans le noir, elle doit se reposer.</p>`,
        concept: C.sensor,
        merksatz: M.sensor,
        diagram: D.sensor(1500, 120),
        guidedTask: {
          title: 'La tortue sent le soleil',
          steps: [
            { title: 'Fais connaissance avec le capteur',
              text: `Sous <strong>Input</strong>, tu trouves ${b('light level')}. Ce bloc te donne un nombre.` },
            { title: 'Affiche la luminosité',
              text: `Glisse ${b('show number')} dans ${b('forever')} et place ${b('light level')} à l'intérieur. Teste : comment le nombre change-t-il ?` },
            { title: 'Prépare une condition',
              text: `Retire à nouveau ${b('show number')}. Glisse ${b('if … then … else')} depuis <strong>Logic</strong> dans ${b('forever')}.` },
            { title: 'Fixe le seuil',
              text: `Construis la condition ${b('light level > 120')}. Tu trouves la comparaison dans <strong>Logic</strong>.` },
            { title: 'Ajoute l\'animation d\'éveil',
              text: 'Déplace ton animation de respiration (grand cœur, pause, petit cœur, pause) dans la partie <strong>then</strong>.' },
            { title: 'Ajoute le mode repos',
              text: `Place ${b('show string "z"')} dans la partie <strong>else</strong>. La tortue se repose.` },
            { title: 'Teste avec la lumière et l\'ombre',
              text: 'Mets la luminosité au plus bas dans le simulateur → la tortue se repose. Mets-la au plus haut → elle se réveille.',
              textHw: 'Télécharge le programme. Couvre le capteur → la tortue se repose. Beaucoup de lumière → elle se réveille.' }
          ]
        }
      },

      /* ---- CHAPITRE 4 : DÉCISION (Si-Alors) ---- */
      {
        id: 4,
        title: 'Décision',
        conceptLabel: 'Conditions — Si-Alors',
        conceptShort: 'Si-Alors',
        image: 'img/chapters/tortoise/t4.png',
        narrative: `<p>Ta tortue se réveille quand le soleil brille. Maintenant, elle doit réagir à toi : le <strong>bouton A</strong> veut dire caresser, le <strong>bouton B</strong> veut dire nourrir. La tortue réfléchit d'abord un instant – puis elle répond.</p>`,
        problem: `<p>Ta tortue doit montrer quelque chose de différent quand tu la caresses (A) et quand tu la nourris (B) – et continuer à respirer entre-temps.</p>`,
        concept: C.condition,
        merksatz: M.condition,
        diagram: D.buttons(true),
        guidedTask: {
          title: 'La tortue apprend à faire la différence',
          steps: [
            { title: 'Bouton A : caresser',
              text: `Glisse ${b('on button A pressed')} depuis <strong>Input</strong> vers un endroit libre.` },
            { title: 'Une joie réfléchie',
              text: `D'abord, elle réfléchit : ${b('pause (ms) 1000')}. Puis une image LED pour la joie, ${b('pause (ms) 500')} et ${b('clear screen')}.` },
            { title: 'Bouton B : nourrir',
              text: `Glisse un autre ${b('on button A pressed')} et change-le en <strong>B</strong>.` },
            { title: 'Montre qu\'elle mange',
              text: 'Ici aussi, elle réfléchit d\'abord. Choisis ensuite une autre image que pour A. Pause et effacement comme avant.' },
            { title: 'Continue à respirer',
              text: `Ton bloc ${b('forever')} reste tel quel. Ainsi, la tortue continue à respirer.` },
            { title: 'Teste les deux boutons',
              text: 'Clique sur A et B dans le simulateur. Elle réfléchit, est contente, mange – et continue à respirer entre-temps.',
              textHw: 'Télécharge le programme et appuie sur A et B sur ton Calliope mini.' }
          ]
        }
      },

      /* ---- CHAPITRE 5 : MOUVEMENT (Moteurs + ultrasons) ---- */
      {
        id: 5,
        title: 'Mouvement',
        conceptLabel: 'Moteurs et ultrasons',
        conceptShort: 'Moteurs',
        image: 'img/chapters/tortoise/t5.png',
        narrative: `<p>Ta tortue sait respirer, voir et réagir – mais elle reste immobile. Avec le <strong>Motion Kit</strong>, elle reçoit des roues et un <strong>capteur à ultrasons</strong> qui mesure les distances. Lente, mais imparable !</p>`,
        problem: `<p>Ta tortue doit se mettre à rouler quand il fait clair – mais s'arrêter quand il y a un obstacle devant elle.</p>`,
        concept: C.nested,
        merksatz: M.nested,
        diagram: D.motors(80),
        guidedTask: {
          title: 'La tortue apprend à bouger',
          steps: [
            { title: 'Ajoute l\'extension MotionKit',
              text: 'Ouvre ton projet. Clique sur <strong>Extensions</strong> et choisis <strong>MotionKit (V2)</strong>. Les nouveaux blocs se trouvent dans la catégorie <strong>MotionKit</strong>. Elle n\'est pas dans la liste ? Colle le lien <a href="https://github.com/tinysuperlab/MotionKitV2" target="_blank" rel="noopener">github.com/tinysuperlab/MotionKitV2</a> dans la zone de recherche.' },
            { title: 'Change la condition de lumière',
              text: `Dans ${b('forever')}, tu as déjà ${b('if light level > 120 then … else')}. Change le nombre en <strong>10</strong>.` },
            { title: 'Roule quand il fait clair',
              text: `Place ${b('Motor both Direction forward Speed 80')} de <strong>MotionKit</strong> dans la partie <strong>then</strong>, au-dessus de ton animation de respiration.` },
            { title: 'Arrête-la dans le noir',
              text: `Place ${b('Motors both stop')} dans la partie <strong>else</strong>, à côté de ton « z ». Teste : noir → la tortue s'arrête.` },
            { title: 'Ajoute une deuxième condition',
              text: `Glisse un nouveau ${b('if … then … else')} <strong>dans la partie then</strong>. Condition : ${b('Ultrasonic cm > 5')} (de <strong>MotionKit</strong>).` },
            { title: 'Trie les blocs',
              text: `Déplace ${b('Motor both … forward')} et l'animation de respiration dans le <strong>then intérieur</strong>. Place ${b('Motors both stop')} dans le <strong>else intérieur</strong>.` },
            { title: 'Teste',
              text: 'Clique sur <strong>Download</strong> et glisse le fichier .hex dans le <a href="simulator.html" target="_blank" rel="noopener">simulateur de jardin</a>. Peu de lumière → elle se repose. Beaucoup de lumière → elle roule. Haie devant elle → elle s\'arrête.',
              textHw: 'Télécharge le programme sur ton Calliope. Lumière allumée → elle roule. Main devant le capteur → elle s\'arrête. Lumière éteinte → elle se repose.' }
          ]
        }
      },

      /* ---- CHAPITRE 6 : MON ANIMAL (Événements / Intégration) — BONUS 1 ---- */
      {
        id: 6,
        title: 'Mon animal',
        conceptLabel: 'Personnalité — Intégration',
        conceptShort: 'Intégration',
        image: 'img/chapters/tortoise/t6.png',
        narrative: `<p>Jusqu'ici, tu as suivi des instructions. Maintenant, tu transformes ta tortue en <em>ton</em> animal. De nouveaux sens l'attendent : le <strong>toucher</strong>, les <strong>secousses</strong> et les <strong>sons</strong>.</p>`,
        problem: `<p>Comment ta tortue réagit-elle quand quelqu'un la touche, la secoue ou lui crie dessus ? C'est toi qui décides – pour qu'elle corresponde à une tortue calme et réfléchie.</p>`,
        concept: C.events,
        merksatz: M.events,
        diagram: D.events('show icon: dizzy'),
        guidedTask: {
          title: 'Donne une personnalité à ta tortue',
          goal: 'Choisis de nouvelles capacités et ajoute-les à ton programme. Prévois d\'abord dans ton cahier comment ta tortue doit réagir.',
          abilities: [
            { icon: '👆', title: 'Broches tactiles', short: 'La tortue sent le toucher.',
              detail: `<p>Bloc : ${b('on pin P1 touched')} dans <strong>Input</strong>.</p><p>Idée : toucher à gauche → elle se dirige doucement vers la droite.</p>` },
            { icon: '📳', title: 'Secousses', short: 'La tortue remarque quand on la secoue.',
              detail: `<p>Bloc : ${b('on shake')} dans <strong>Input</strong>.</p><p>Idée : se retire-t-elle dans sa carapace ? Attend-elle que tout soit de nouveau calme ?</p>` },
            { icon: '🎤', title: 'Microphone', short: 'La tortue entend s\'il y a du bruit.',
              detail: `<p>Bloc : ${b('sound level')} dans <strong>Input</strong> – un nombre, comme la luminosité.</p><p>Idée : si c'est trop bruyant, elle s'arrête de peur.</p><p>Réfléchis : où la condition doit-elle se trouver pour que le Calliope la vérifie encore et encore ?</p>` },
          ],
          requirements: [
            'Au moins <strong>deux</strong> nouvelles capacités sont ajoutées.',
            'Tu l\'as d\'abord noté dans ton cahier : <em>événement → réaction</em>.',
            'Chaque réaction correspond au caractère de ta tortue.',
            'La respiration, la lumière, les boutons et le déplacement fonctionnent toujours.',
            'Montre ta tortue à quelqu\'un : peut-il deviner son caractère ?'
          ],
          hints: [
            `Place les nouveaux blocs d'événement à un endroit libre – pas dans ${b('forever')}.`
          ]
        }
      },

      /* ---- CHAPITRE 7 : ÉMOTIONS (Variables) — BONUS 1 ---- */
      {
        id: 7,
        title: 'Émotions',
        conceptLabel: 'États et variables',
        conceptShort: 'Variables',
        image: 'img/chapters/tortoise/t7.png',
        narrative: `<p>Les vrais animaux ont des émotions : faim, satiété, fatigue. Ta tortue doit retenir combien elle a mangé. Il ne lui en faut pas beaucoup – mais tu ne dois pas l'oublier.</p>`,
        problem: `<p>Chaque fois que tu nourris ta tortue (bouton B), une LED RVB de plus s'allume. Quand les <strong>3 LED</strong> sont allumées, elle est rassasiée.</p>`,
        concept: C.variable,
        merksatz: M.variable,
        diagram: D.variable,
        guidedTask: {
          title: 'La tortue reçoit à manger',
          goal: 'Ta tortue retient dans une variable à quel point elle est rassasiée et le montre avec les LED RVB.',
          requirements: [
            'Il y a une variable <code>food</code>. Au début, elle vaut 0 – aucune LED RVB n\'est allumée.',
            'Le bouton B augmente <code>food</code> de 1. Alors une LED RVB de plus s\'allume.',
            'À 3, c\'est assez : la tortue arrête de manger et montre qu\'elle est rassasiée.'
          ],
          hints: [
            'Tu crées des variables sous <strong>Variables</strong> → <strong>Make a Variable</strong>. Tu trouves les LED RVB sous <strong>RGB LED</strong>.',
            'Pour t\'arrêter à 3, ton programme doit vérifier la valeur de <code>food</code> <em>avant</em> de nourrir.'
          ]
        }
      },

      /* ---- CHAPITRE 8 : APPRENTISSAGE (ET / OU) — BONUS 2 ---- */
      {
        id: 8,
        title: 'Apprentissage',
        conceptLabel: 'Combinaison de conditions',
        conceptShort: 'ET / OU',
        image: 'img/chapters/tortoise/t8.png',
        narrative: `<p>Jusqu'ici, ta tortue décide en regardant une seule chose. Les animaux sages pèsent plusieurs choses : <em>J'ai faim <strong>et</strong> le soleil brille – alors je cherche de la nourriture.</em></p>`,
        problem: `<p>Ta tortue doit prendre des décisions en regardant <strong>deux choses</strong> en même temps.</p>`,
        concept: C.andOr,
        merksatz: M.andOr,
        diagram: D.andOr,
        guidedTask: {
          title: 'La tortue pèse le pour et le contre',
          goal: 'Ta tortue reçoit deux sensations : <code>hunger</code> et <code>tiredness</code>. Elle s\'en sert pour décider quoi faire.',
          requirements: [
            'Il y a les variables <code>hunger</code> et <code>tiredness</code>. Les deux augmentent avec le temps.',
            'Si elle a très faim <strong>et</strong> qu\'il fait clair, elle cherche de la nourriture : elle se met lentement à rouler.',
            'Si elle est très fatiguée <strong>ou</strong> s\'il fait sombre, elle se repose : moteurs éteints.',
            'Sinon, elle respire normalement.',
            'Tu peux la nourrir et la laisser se reposer – sinon les valeurs augmentent sans fin.',
            'Tu choisis toi-même les seuils – pour qu\'ils correspondent à une tortue patiente.'
          ],
          hints: [
            `L'ordre compte : dans ${b('if … then … else if …')}, la première condition vraie l'emporte.`
          ]
        }
      },

      /* ---- CHAPITRE 9 : RENCONTRE (Algorithmes) — BONUS 2 ---- */
      {
        id: 9,
        title: 'Rencontre',
        conceptLabel: 'Algorithmes comme plans',
        conceptShort: 'Algorithmes',
        image: 'img/chapters/tortoise/t9.png',
        narrative: `<p>Aujourd'hui, ta tortue rencontre un lièvre. Si agité – qu'est-ce que c'est que ça ? Mais alors la tortue remarque : il peut faire exactement les mêmes choses. Seuls ses nombres sont différents.</p>`,
        problem: `<p>La tortue et le lièvre ont presque le même programme. Qu'est-ce qui est exactement différent – et les deux peuvent-ils travailler ensemble ?</p>`,
        concept: C.algorithm,
        merksatz: M.algorithm,
        diagram: D.parameter(1500),
        guidedTask: {
          title: 'La tortue rencontre le lièvre',
          goal: 'Travaille avec quelqu\'un qui a programmé le lièvre.',
          requirements: [
            'Comparez vos programmes. Notez quels blocs sont identiques et quels <strong>paramètres</strong> sont différents.',
            'Échangez les paramètres : ta tortue reçoit les valeurs du lièvre. Comment se comporte-t-elle maintenant ?',
            'Reliez vos Calliope par <strong>radio</strong> : le lièvre signale un obstacle, la tortue répond.',
            'Imaginez une tâche qui ne fonctionne qu\'à deux – et programmez-la.'
          ],
          hints: [
            'Les deux Calliope doivent être dans le même <strong>groupe radio</strong>.'
          ]
        }
      }
    ]
  };
})();
