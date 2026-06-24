import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  RotateCcw, 
  BookOpen, 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  Compass, 
  Languages, 
  HelpCircle, 
  Award, 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Keyboard, 
  ThumbsUp, 
  AlertTriangle,
  BookMarked,
  Layers,
  GraduationCap
} from 'lucide-react';

// Language configuration
interface TranslationSet {
  title: string;
  subtitle: string;
  chooseMode: string;
  gameAManyTitle: string;
  gameAManyDesc: string;
  gameBTitle: string;
  gameBDesc: string;
  theoryTitle: string;
  theoryDesc: string;
  statsTitle: string;
  streakTitle: string;
  accuracyTitle: string;
  progression: string;
  originalSentence: string;
  yourAnswer: string;
  placeholderText: string;
  checkBtn: string;
  revealBtn: string;
  nextBtn: string;
  wrongAnswer: string;
  perfectAnswer: string;
  almostAnswer: string;
  suggestedAccent: string;
  congratsDiploma: string;
  diplomaSubtitle: string;
  restartGame: string;
  pronoun: string;
  moodType: string;
  rulesHint: string;
  menuBtn: string;
  conjugateToolTitle: string;
  conjugateIntro: string;
  correctAnswerText: string;
  practiceMode: string;
  sequentialMode: string;
}

const translations: Record<'hy' | 'es', TranslationSet> = {
  hy: {
    title: "Իսպաներենի Հրամայական",
    subtitle: "Հրամայական եղանակի մարզիչ (El Imperativo)",
    chooseMode: "Ընտրեք ուսուցման ռեժիմը՝",
    gameAManyTitle: "1. Նախադասությունների փոխակերպում",
    gameAManyDesc: "Սուպեր-պրակտիկա․ փոխակերպեք սովորական նախադասությունը հրամայականի։ Գրեք պատասխանը ձեռքով՝ իսպաներեն շեշտադրումների աջակցությամբ։",
    gameBTitle: "2. Թեստ ընտրովի պատասխաններով",
    gameBDesc: "Ինտերակտիվ վիկտորինա՝ ակնթարթային բացատրություններով՝ կայուն ձևերն ու անձնական դերանուններն ամրապնդելու համար։",
    theoryTitle: "Համառոտ քերականություն",
    theoryDesc: "Վերջավորությունների և անկանոն իսպաներեն բայերի տեղեկատու՝ խոնարհումների հարմար ինտերակտիվ հաշվիչով։",
    statsTitle: "Ձեր վիճակագրությունը",
    streakTitle: "Ճիշտ պատասխանների շարք",
    accuracyTitle: "Ճշգրտություն",
    progression: "Առաջընթաց",
    originalSentence: "Սկզբնական նախադասություն՝",
    yourAnswer: "Ձեր թարգմանությունը հրամայական եղանակով՝",
    placeholderText: "Գրեք հրամայականի ձևը...",
    checkBtn: "Ստուգել",
    revealBtn: "Ցույց տալ պատասխանը",
    nextBtn: "Շարունակել",
    wrongAnswer: "Այնքան էл ճիշտ չէ, կրկին փորձե՛ք",
    perfectAnswer: "Հիանալի՜ է։ Կատարյալ պատասխան և ճիշտ շեշտադրում։ 🎉",
    almostAnswer: "Գրեթե ճիշտ է։ Ճիշտ հիմք է, բայց բաց է թողնվել անհրաժեշտ շեշտը (tilde) կամ տառերի ռեգիստրը։",
    suggestedAccent: "Ուշադրություն դարձրեք շեշտադրումներին և մեծատառերին՝",
    congratsDiploma: "Շնորհավորում ենք դասընթացն ավարտելու կապակցությամբ։",
    diplomaSubtitle: "Այս հավաստագիրը հաստատում է ձեր գերազանց հաջողությունները իսպաներենի Imperativo-ի յուրացման գործում։",
    restartGame: "Սկսել նորից",
    pronoun: "Դերանուն",
    moodType: "Տեսակ",
    rulesHint: "Քերականական կանոն՝",
    menuBtn: "Գլխավոր մենյու",
    conjugateToolTitle: "Ինտերակտիվ խոնարհիչ",
    conjugateIntro: "Ընտրեք հանրաճանաչ բայը ստորև՝ ակնթարթորեն տեսնելու դրա Imperativo Afirmativo / Negativo ձևերը՝",
    correctAnswerText: "Ճիշտ է՝",
    practiceMode: "Գործնական վահանակ (ընտրեք ցանկացած նախադասություն 20-ից)",
    sequentialMode: "Հաջորդական ռեժիմ (հերթով)"
  },
  es: {
    title: "Imperativo de Español",
    subtitle: "Entrenador interactivo del modo Imperativo",
    chooseMode: "Elige un modo de aprendizaje:",
    gameAManyTitle: "1. Transforma la frase",
    gameAManyDesc: "Práctica activa de conjugación: reescribe la oración en imperativo. Soporte para tildes y validación dinámica.",
    gameBTitle: "2. Test de opción múltiple",
    gameBDesc: "Evaluación interactiva para consolidar las formas del imperativo y la posición adecuada de pronombres.",
    theoryTitle: "Reglas de Gramática",
    theoryDesc: "Guía rápida de terminaciones, verbos irregulares y colocación de pronombres reflexivos con un conjugador interactivo.",
    statsTitle: "Estadísticas",
    streakTitle: "Racha actual",
    accuracyTitle: "Precisión",
    progression: "Progreso",
    originalSentence: "Frase original:",
    yourAnswer: "Tu respuesta en imperativo:",
    placeholderText: "Escribe la respuesta...",
    checkBtn: "Comprobar",
    revealBtn: "Revelar respuesta",
    nextBtn: "Siguiente",
    wrongAnswer: "¡No es del todo correcto, inténtalo de nuevo!",
    perfectAnswer: "¡Excelente! ¡Respuesta perfecta con acento correcto! 🎉",
    almostAnswer: "¡Casi correcto! Las letras coinciden, pero falta la tilde exacta o la mayúscula.",
    suggestedAccent: "Presta atención a las tildes y mayúsculas:",
    congratsDiploma: "¡Felicidades por completar la práctica!",
    diplomaSubtitle: "Este diploma certifica el dominio práctico de las estructuras del modo Imperativo en español.",
    restartGame: "Reiniciar práctica",
    pronoun: "Pronombre",
    moodType: "Tipo",
    rulesHint: "Regla gramatical:",
    menuBtn: "Volver al menú",
    conjugateToolTitle: "Conjugador Interactivo",
    conjugateIntro: "Selecciona un verbo para ver sus conjugaciones del imperativo afirmativo y negativo:",
    correctAnswerText: "Correcto:",
    practiceMode: "Tablero libre (elige cualquier frase de las 20)",
    sequentialMode: "Modo secuencial"
  }
};

// Data structures
interface TransformItem {
  id: number;
  original: string;
  target: string;
  pronoun: string;
  type: string; // "Afirmativo" | "Negativo"
  verb: string;
  hintHy: string;
  hintEs: string;
  options: string[];
}

interface QuizItem {
  id: number;
  original: string;
  options: string[];
  correct: string; // "A" | "B" | "C" | "D"
  explanationHy: string;
  explanationEs: string;
}

// 20 sentences from Russian user prompt
const transformItems: TransformItem[] = [
  {
    id: 1,
    original: "Tú estudias la lección.",
    target: "Estudia la lección.",
    pronoun: "Tú",
    type: "Afirmativo",
    verb: "estudiar",
    hintHy: "Կանոնավոր բայի Tú հաստատական հրամայականի ձևը համընկնում է ներկա ժամանակի եզակի թվի 3-րդ դեմքի հետ:",
    hintEs: "El imperativo afirmativo de Tú coincide con la 3ª persona del singular del presente de indicativo (estudia).",
    options: ["Estudias la lección.", "Estudia la lección.", "No estudies la lección.", "Estudie la lección."]
  },
  {
    id: 2,
    original: "Tú no miras el móvil en clase.",
    target: "No mires el móvil en clase.",
    pronoun: "Tú",
    type: "Negativo",
    verb: "mirar",
    hintHy: "Ժխտական հրամայականը միշտ օգտագործում է Presente de Subjuntivo-ի ձևերը (-ar բայերի համար Tú-ի վերջավորությունն է -es):",
    hintEs: "El imperativo negativo se conjuga con el presente de subjuntivo (no mires).",
    options: ["No miras el móvil en clase.", "No mira el móvil en clase.", "No mires el móvil en clase.", "No miréis el móvil en clase."]
  },
  {
    id: 3,
    original: "Usted escucha al profesor.",
    target: "Escuche al profesor.",
    pronoun: "Usted",
    type: "Afirmativo",
    verb: "escuchar",
    hintHy: "Usted ձևի համար հրամայական եղանակը օգտագործում է Subjuntivo: -ar բայերի համար վերջավորությունն է -e:",
    hintEs: "La forma de Usted del imperativo toma el presente de subjuntivo (escuche).",
    options: ["Escucha al profesor.", "Escuche al profesor.", "Escuchen al profesor.", "Escuchas al profesor."]
  },
  {
    id: 4,
    original: "Vosotros abrís los libros.",
    target: "Abrid los libros.",
    pronoun: "Vosotros",
    type: "Afirmativo",
    verb: "abrir",
    hintHy: "Vosotros-ի համար դեն նետեք անորոշ դերբայի վերջին -r տառը և ավելացրեք -d (abrir -> abrid): Բացառություններ չկան:",
    hintEs: "Para Vosotros, sustituye la -r final del infinitivo por una -d (abrir -> abrid). ¡No hay excepciones!",
    options: ["Abre los libros.", "Abrid los libros.", "No abráis los libros.", "Abren los libros."]
  },
  {
    id: 5,
    original: "Ustedes leen el texto.",
    target: "Lean el texto.",
    pronoun: "Ustedes",
    type: "Afirmativo",
    verb: "leer",
    hintHy: "Ustedes-ի համար օգտագործվում է Subjuntivo ձևը (-er/-ir բայերի համար վերջավորությունն է -an):",
    hintEs: "Para Ustedes se aplica la terminación del presente de subjuntivo (lean).",
    options: ["Lean el texto.", "Leen el texto.", "Leed el texto.", "Leas el texto."]
  },
  {
    id: 6,
    original: "Tú haces la cama.",
    target: "Haz la cama.",
    pronoun: "Tú",
    type: "Afirmativo",
    verb: "hacer",
    hintHy: "Hacer բայից Tú-ի համար հրամայականի անկանոն կրճատված ձևն է՝ haz:",
    hintEs: "Forma de imperativo irregular y abreviada de Tú para el verbo hacer (haz).",
    options: ["Hace la cama.", "Haz la cama.", "Hagas la cama.", "Haced la cama."]
  },
  {
    id: 7,
    original: "Usted dice su nombre.",
    target: "Diga su nombre.",
    pronoun: "Usted",
    type: "Afirmativo",
    verb: "decir",
    hintHy: "Decir բայը փոխում է հիմքը dig--ի: Usted-ի համար վերցվում է սուբյունկտիվի ձևը՝ diga:",
    hintEs: "El verbo decir cambia su raíz a dig- en el subjuntivo de Usted (diga).",
    options: ["Dice su nombre.", "Di su nombre.", "Diga su nombre.", "Digas su nombre."]
  },
  {
    id: 8,
    original: "Vosotros vais al museo.",
    target: "Id al museo.",
    pronoun: "Vosotros",
    type: "Afirmativo",
    verb: "ir",
    hintHy: "Vosotros-ի համար ir բայի վերջավորությունը -d-ով է՝ id:",
    hintEs: "La forma regular de Vosotros para el verbo ir se obtiene cambiando -r por -d (id).",
    options: ["Vayan al museo.", "Va al museo.", "Id al museo.", "Vais al museo."]
  },
  {
    id: 9,
    original: "Ustedes ponen la mesa.",
    target: "Pongan la mesa.",
    pronoun: "Ustedes",
    type: "Afirmativo",
    verb: "poner",
    hintHy: "Poner-ի հիմքը փոխվում է pong--ի: Օգտագործվում է սուբյունկտիվի վերջավորությունը ustedes-ի համար՝ pongan:",
    hintEs: "Usa la raíz pong- adaptada al presente de subjuntivo para la forma de Ustedes (pongan).",
    options: ["Pongan la mesa.", "Poneis la mesa.", "Poned la mesa.", "Ponen la mesa."]
  },
  {
    id: 10,
    original: "Tú sales de casa temprano.",
    target: "Sal de casa temprano.",
    pronoun: "Tú",
    type: "Afirmativo",
    verb: "salir",
    hintHy: "Salir բայի համար Tú-ի անկանոն կրճատված ձևն է՝ sal:",
    hintEs: "El imperativo de Tú para salir adopta la forma irregular simplificada (sal).",
    options: ["Sale de casa temprano.", "Salgas de casa temprano.", "Saled de casa temprano.", "Sal de casa temprano."]
  },
  {
    id: 11,
    original: "Tú tienes cuidado.",
    target: "Ten cuidado.",
    pronoun: "Tú",
    type: "Afirmativo",
    verb: "tener",
    hintHy: "Tener բայի համար Tú-ի անկանոն կրճատված ձևն է՝ ten:",
    hintEs: "Conjugación irregular directa de Tú para tener (ten).",
    options: ["Tenga cuidado.", "Ten cuidado.", "Tened cuidado.", "Tienes cuidado."]
  },
  {
    id: 12,
    original: "Usted viene mañana.",
    target: "Venga mañana.",
    pronoun: "Usted",
    type: "Afirmativo",
    verb: "venir",
    hintHy: "Venir-ի հիմքը փոխակերպվում է veng--ի: Usted-ի սուբյունկտիվի ձևը՝ venga:",
    hintEs: "El verbo venir tiene raíz pong/veng-, y para la tercera persona formal de Usted genera venga.",
    options: ["Viene mañana.", "Venga mañana.", "Vengan mañana.", "Ven mañana."]
  },
  {
    id: 13,
    original: "Vosotros no habláis durante el examen.",
    target: "No habléis durante el examen.",
    pronoun: "Vosotros",
    type: "Negativo",
    verb: "hablar",
    hintHy: "Vosotros-ի ժխտական հրամայականն օգտագործում է սուբյունկտիվ՝ -ar բայերը ստանում են -éis վերջավորությունը:",
    hintEs: "Imperativo negativo para Vosotros. El verbo cambia su terminación regular a -éis (no habléis).",
    options: ["No habláis durante el examen.", "No hablad durante el examen.", "No hablen durante el examen.", "No habléis durante el examen."]
  },
  {
    id: 14,
    original: "Ustedes no comen en clase.",
    target: "No coman en clase.",
    pronoun: "Ustedes",
    type: "Negativo",
    verb: "comer",
    hintHy: "Ustedes-ի ժխտական հրամայականն օգտագործում է սուբյունկտիվ՝ -er բայերը ստանում են -an վերջավորությունը No մասնիկով:",
    hintEs: "Para Ustedes en negativo se utiliza el subjuntivo precedido de 'No' (no coman).",
    options: ["No coméis en clase.", "No comed en clase.", "No comen en clase.", "No coman en clase."]
  },
  {
    id: 15,
    original: "Tú te levantas a las siete.",
    target: "Levántate a las siete.",
    pronoun: "Tú",
    type: "Afirmativo",
    verb: "levantarse",
    hintHy: "Հաստատական հրամայական եղանակում անդրադարձ դերանունը (te) գրվում է միասին վերջում: Դրվում է շեշտ (tilde) վերջից երրորդ վանկի վրա՝ շեշտը պահպանելու համար:",
    hintEs: "En el imperativo afirmativo, los pronombres reflexivos van unidos detrás del verbo. Requiere tilde (levántate).",
    options: ["Levántate a las siete.", "Te levantas a las siete.", "Levántese a las siete.", "No te levantes a las siete."]
  },
  {
    id: 16,
    original: "Usted se sienta aquí.",
    target: "Siéntese aquí.",
    pronoun: "Usted",
    type: "Afirmativo",
    verb: "sentarse",
    hintHy: "Անդրադարձ դերանունը (se) կցվում է բայի վերջում (siente + se): Ուժեղ վանկը պահանջում է գրավոր շեշտադրում:",
    hintEs: "Unión obligatoria del pronombre 'se' al final de la forma del subjuntivo. Lleva tilde en la vocal fuerte (siéntese).",
    options: ["Se sienta aquí.", "Siéntate aquí.", "Siéntese aquí.", "Sentaos aquí."]
  },
  {
    id: 17,
    original: "Vosotros os laváis las manos.",
    target: "Lavaos las manos.",
    pronoun: "Vosotros",
    type: "Afirmativo",
    verb: "lavarse",
    hintHy: "Vosotros-ի համար հաստատական անդրադարձ բայում վերջին -d տառը դուրս է ընկնում -os դերանունից առաջ (lavad + os -> lavaos): Բացառություն՝ idos:",
    hintEs: "Para Vosotros, se fusiona el pronombre 'os' perdiendo la -d final (lavad + os -> lavaos).",
    options: ["Os laváis las manos.", "Lavaos las manos.", "Lávate las manos.", "Lávense las manos."]
  },
  {
    id: 18,
    original: "Ustedes se preparan.",
    target: "Prepárense.",
    pronoun: "Ustedes",
    type: "Afirmativo",
    verb: "prepararse",
    hintHy: "Se դերանունը միանում է preparen ձևին -> prepárense: Շեշտը (tilde) պարտադիր է:",
    hintEs: "Combinación de preparen + se formando palabra esdrújula, por tanto siempre con tilde (prepárense).",
    options: ["Se preparan.", "Prepárense.", "Prepárate.", "Preparaos."]
  },
  {
    id: 19,
    original: "Tú escribes una carta.",
    target: "Escribe una carta.",
    pronoun: "Tú",
    type: "Afirmativo",
    verb: "escribir",
    hintHy: "Կանոնավոր -ir բայի համար Tú հաստատական հրամայականի ձևը վերջանում է -e-ով (escribe):",
    hintEs: "Forma estándar afirmativa para Tú del verbo escribir (escribe).",
    options: ["Escribas una carta.", "Escriba una carta.", "Escribe una carta.", "Escribid una carta."]
  },
  {
    id: 20,
    original: "Usted no hace la tarea.",
    target: "No haga la tarea.",
    pronoun: "Usted",
    type: "Negativo",
    verb: "hacer",
    hintHy: "Hacer բայը Usted-ի ժխտական հրամայականում խոնարհվում է ըղձական եղանակով (haga) No ժխտմամբ:",
    hintEs: "Forma de cortesía Usted en negativo que requiere el presente de subjuntivo de hacer (no haga).",
    options: ["No hace la tarea.", "No haz la tarea.", "No haga la tarea.", "No hagas la tarea."]
  }
];

const quizItems: QuizItem[] = [
  {
    id: 1,
    original: "Tú dices la verdad.",
    options: [
      "A) Dices la verdad.",
      "B) Di la verdad.",
      "C) Dice la verdad.",
      "D) Diga la verdad."
    ],
    correct: "B",
    explanationHy: "Ճիշտ պատասխանն է B: Decir բայի Tú դերանվան համար հաստատական հրամայականի ձևն անկանոն է՝ di:",
    explanationEs: "Correcto B: El verbo decir tiene un imperativo de tú muy corto e irregular: 'di'."
  },
  {
    id: 2,
    original: "Tú vas a clase.",
    options: [
      "A) Va a clase.",
      "B) Vas a clase.",
      "C) Ve a clase.",
      "D) Vaya a clase."
    ],
    correct: "C",
    explanationHy: "Ճիշտ պատասխանն է C: Ir բայի Tú դերանվան համար հաստատական ձևը կրճատվում է՝ ve:",
    explanationEs: "Correcto C: El imperativo afirmativo para tú de ir es 've'."
  },
  {
    id: 3,
    original: "Usted abre la ventana.",
    options: [
      "A) Abre la ventana.",
      "B) Abra la ventana.",
      "C) Abras la ventana.",
      "D) Abrid la ventana."
    ],
    correct: "B",
    explanationHy: "Ճիշտ պատասխանն է B: Usted-ի խոնարհումը միշտ վերցվում է Presente de Subjuntivo-ից, -ir-ով ավարտվող abrir բայի վերջավորությունը կլինի -a՝ abra:",
    explanationEs: "Correcto B: El imperativo formal de Usted utiliza la desinencia del subjuntivo acabado en -a (abra)."
  },
  {
    id: 4,
    original: "Vosotros coméis fruta.",
    options: [
      "A) Come fruta.",
      "B) Coma fruta.",
      "C) Comed fruta.",
      "D) Coméis fruta."
    ],
    correct: "C",
    explanationHy: "Ճիշտ պատասխանն է C: Հաստատական Vosotros-ի համար -r տառը փոխարինվում է -d-ով անորոշ դերբայի վերջում՝ comer -> comed:",
    explanationEs: "Correcto C: Vosotros afirmativo siempre se forma cambiando la -r del infinitivo por -d."
  },
  {
    id: 5,
    original: "Ustedes escuchan al profesor.",
    options: [
      "A) Escucha al profesor.",
      "B) Escuchen al profesor.",
      "C) Escuchad al profesor.",
      "D) Escuchan al profesor."
    ],
    correct: "B",
    explanationHy: "Ճիշտ պատասխանն է B: 'Ustedes' խոնարհումն օգտագործում է սուբյունկտիվ (subjuntivo)՝ -en վերջավորությամբ՝ escuchen:",
    explanationEs: "Correcto B: El imperativo afirmativo de Ustedes utiliza la terminación -en para verbos del primer grupo."
  },
  {
    id: 6,
    original: "Tú no hablas en clase.",
    options: [
      "A) No habla en clase.",
      "B) No hables en clase.",
      "C) No hablar en clase.",
      "D) No hable en clase."
    ],
    correct: "B",
    explanationHy: "Ճիշտ պատասխանն է B: Tú-ի ժխտական հրամայական ձևն օգտագործում է Presente de Subjuntivo՝ no hables:",
    explanationEs: "Correcto B: La prohibición (imperativo negativo) para Tú siempre toma el subjuntivo -es para verbos en -ar."
  },
  {
    id: 7,
    original: "Tú pones el libro en la mesa.",
    options: [
      "A) Pon el libro en la mesa.",
      "B) Pone el libro en la mesa.",
      "C) Pones el libro en la mesa.",
      "D) Ponga el libro en la mesa."
    ],
    correct: "A",
    explanationHy: "Ճիշտ պատասխանն է A: Poner բայն ունի կարճ անկանոն ձև Tú-ի համար՝ pon:",
    explanationEs: "Correcto A: El verbo poner es irregular abreviado en la segunda persona: 'pon'."
  },
  {
    id: 8,
    original: "Usted no hace ruido.",
    options: [
      "A) No haces ruido.",
      "B) No haga ruido.",
      "C) No hace ruido.",
      "D) No hagas ruido."
    ],
    correct: "B",
    explanationHy: "Ճիշտ պատասխանն է B: Usted-ի ժխտական ձևն օգտագործում է սուբյունկտիվ՝ no haga:",
    explanationEs: "Correcto B: Para Usted se adopta la forma de subjuntivo con raíz modificada 'haga'."
  },
  {
    id: 9,
    original: "Vosotros salís de casa temprano.",
    options: [
      "A) Salid de casa temprano.",
      "B) Sal de casa temprano.",
      "C) Salga de casa temprano.",
      "D) Salís de casa temprano."
    ],
    correct: "A",
    explanationHy: "Ճիշտ պատասխանն է A: Vosotros-ի համար -r-ը փոխարինում ենք -d-ով՝ salir -> salid:",
    explanationEs: "Correcto A: En Vosotros afirmativo, se cambia la -r por -d para dar la orden 'salid'."
  },
  {
    id: 10,
    original: "Ustedes se levantan temprano.",
    options: [
      "A) Levantaos temprano.",
      "B) Levántate temprano.",
      "C) Levántense temprano.",
      "D) Se levantan temprano."
    ],
    correct: "C",
    explanationHy: "Ճիշտ պատասխանն է C: Ustedes-ի համար 'se' դերանունը կցվում է վերջում՝ levanten + se -> levántense: Վանկը ստանում է գրավոր շեշտադրում 'á'-ի վրա:",
    explanationEs: "Correcto C: Se añade el pronombre enclítico 'se' al final del verbo conjugado en subjuntivo (levántense)."
  }
];

// Irregular verb charts for grammar section
interface VerbConjugation {
  verb: string;
  translation: string;
  tuAf: string;
  tuNeg: string;
  ustAf: string;
  ustNeg: string;
  vosAf: string;
  vosNeg: string;
  ustsAf: string;
  ustsNeg: string;
}

const verbLibrary: VerbConjugation[] = [
  {
    verb: "hacer",
    translation: "делать (делать кровать, домашнюю работу)",
    tuAf: "haz",
    tuNeg: "no hagas",
    ustAf: "haga",
    ustNeg: "no haga",
    vosAf: "haced",
    vosNeg: "no hagáis",
    ustsAf: "hagan",
    ustsNeg: "no hagan"
  },
  {
    verb: "decir",
    translation: "говорить, сказать",
    tuAf: "di",
    tuNeg: "no digas",
    ustAf: "diga",
    ustNeg: "no diga",
    vosAf: "decid",
    vosNeg: "no digáis",
    ustsAf: "digan",
    ustsNeg: "no digan"
  },
  {
    verb: "ir",
    translation: "идти, ехать",
    tuAf: "ve",
    tuNeg: "no vayas",
    ustAf: "vaya",
    ustNeg: "no vaya",
    vosAf: "id",
    vosNeg: "no vayáis",
    ustsAf: "vayan",
    ustsNeg: "no vayan"
  },
  {
    verb: "poner",
    translation: "класть, ставить (накрывать на стол)",
    tuAf: "pon",
    tuNeg: "no pongas",
    ustAf: "ponga",
    ustNeg: "no ponga",
    vosAf: "poned",
    vosNeg: "no pongáis",
    ustsAf: "pongan",
    ustsNeg: "no pongan"
  },
  {
    verb: "salir",
    translation: "выходить",
    tuAf: "sal",
    tuNeg: "no salgas",
    ustAf: "salga",
    ustNeg: "no salga",
    vosAf: "salid",
    vosNeg: "no salgáis",
    ustsAf: "salgan",
    ustsNeg: "no salgan"
  },
  {
    verb: "tener",
    translation: "иметь (иметь осторожность)",
    tuAf: "ten",
    tuNeg: "no tengas",
    ustAf: "tenga",
    ustNeg: "no tenga",
    vosAf: "tened",
    vosNeg: "no tengáis",
    ustsAf: "tengan",
    ustsNeg: "no tengan"
  },
  {
    verb: "venir",
    translation: "приходить",
    tuAf: "ven",
    tuNeg: "no vengas",
    ustAf: "venga",
    ustNeg: "no venga",
    vosAf: "venid",
    vosNeg: "no vengáis",
    ustsAf: "vengan",
    ustsNeg: "no vengan"
  }
];

export default function App() {
  const [lang, setLang] = useState<'hy' | 'es'>('hy');
  const [activeTab, setActiveTab] = useState<'menu' | 'transform' | 'quiz' | 'theory'>('menu');
  
  // Stats
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [transformCompletedCount, setTransformCompletedCount] = useState<number>(0);
  const [quizCompletedCount, setQuizCompletedCount] = useState<number>(0);

  // Game 1: Transformation state
  const [transformIndex, setTransformIndex] = useState<number>(0);
  const [userInputValue, setUserInputValue] = useState<string>('');
  const [isAnswerChecked, setIsAnswerChecked] = useState<boolean>(false);
  const [transformStates, setTransformStates] = useState<Record<number, {
    userTyped: string;
    isCorrect: boolean;
    isAlmost: boolean;
    revealed: boolean;
  }>>({});
  const [transformViewMode, setTransformViewMode] = useState<'sequential' | 'board'>('board');

  // Game 2: Multiple Choice Quiz state
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(null);
  const [quizAnswersSubmitted, setQuizAnswersSubmitted] = useState<Record<number, {
    selected: string;
    isCorrect: boolean;
  }>>({});
  const [showQuizExplanation, setShowQuizExplanation] = useState<boolean>(false);

  // Interactive Conjugator selector
  const [selectedConjugatorVerb, setSelectedConjugatorVerb] = useState<string>("hacer");

  // Audio TTS status
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Student name for diploma
  const [studentName, setStudentName] = useState<string>('');
  const [showDiplomaInput, setShowDiplomaInput] = useState<boolean>(true);

  // Focus reference for text input
  const inputRef = useRef<HTMLInputElement>(null);

  // Effect to handle streak tracker
  useEffect(() => {
    if (streak > maxStreak) {
      setMaxStreak(streak);
    }
  }, [streak]);

  const toggleLanguage = () => {
    setLang(prev => prev === 'hy' ? 'es' : 'hy');
  };

  const handleTTS = (text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    
    // Attempt to locate a high-quality Spanish speech voice
    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find(v => v.lang.startsWith("es-ES") || v.lang.startsWith("es"));
    if (spanishVoice) {
      utterance.voice = spanishVoice;
    }
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  // Helper characters for quick input insertion
  const spanishAccents = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'Á', 'É', 'Í', 'Ó', 'Ú', 'Ñ', '¡', '¿'];
  
  const insertAccent = (char: string) => {
    if (inputRef.current) {
      const start = inputRef.current.selectionStart ?? userInputValue.length;
      const end = inputRef.current.selectionEnd ?? userInputValue.length;
      const newValue = userInputValue.substring(0, start) + char + userInputValue.substring(end);
      setUserInputValue(newValue);
      
      // Keep input focused and move caret position
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
          const targetIndex = start + char.length;
          inputRef.current.setSelectionRange(targetIndex, targetIndex);
        }
      }, 0);
    } else {
      setUserInputValue(prev => prev + char);
    }
  };

  // Validation functions
  const normalizeForRelaxedCheck = (text: string): string => {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // removes Spanish accents/tildes
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()¿?¡]/g, "") // removes punctuations
      .replace(/\s+/g, " ")
      .trim();
  };

  const normalizeForStrictAccentCheck = (text: string): string => {
    return text
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()¿?¡]/g, "") // keep accents but remove punctuation
      .replace(/\s+/g, " ")
      .trim();
  };

  const checkAnswer = () => {
    if (!userInputValue.trim()) return;

    const currentItem = transformItems[transformIndex];
    const userStrict = normalizeForStrictAccentCheck(userInputValue);
    const targetStrict = normalizeForStrictAccentCheck(currentItem.target);
    
    const userRelaxed = normalizeForRelaxedCheck(userInputValue);
    const targetRelaxed = normalizeForRelaxedCheck(currentItem.target);

    let isCorrect = false;
    let isAlmost = false;

    if (userStrict === targetStrict) {
      isCorrect = true;
      setStreak(prev => prev + 1);
    } else if (userRelaxed === targetRelaxed) {
      isAlmost = true;
      setStreak(prev => prev + 1); // We still award a streak for correct grammar sequence but warn
    } else {
      setStreak(0);
    }

    setTransformStates(prev => ({
      ...prev,
      [transformIndex]: {
        userTyped: userInputValue,
        isCorrect: isCorrect || isAlmost,
        isAlmost: isAlmost,
        revealed: false
      }
    }));

    setIsAnswerChecked(true);

    // Increment completed count if not completed already
    if (!transformStates[transformIndex]) {
      setTransformCompletedCount(prev => prev + 1);
    }

    // Auto voice output on check as audio aid
    if (isCorrect || isAlmost) {
      handleTTS(currentItem.target);
    }
  };

  const revealAnswer = () => {
    const currentItem = transformItems[transformIndex];
    setUserInputValue(currentItem.target);
    setTransformStates(prev => ({
      ...prev,
      [transformIndex]: {
        userTyped: currentItem.target,
        isCorrect: false,
        isAlmost: false,
        revealed: true
      }
    }));
    setIsAnswerChecked(true);
    setStreak(0);

    if (!transformStates[transformIndex]) {
      setTransformCompletedCount(prev => prev + 1);
    }
    handleTTS(currentItem.target);
  };

  const handleNextTransform = () => {
    setIsAnswerChecked(false);
    setUserInputValue('');
    if (transformViewMode === 'sequential') {
      if (transformIndex < transformItems.length - 1) {
        setTransformIndex(prev => prev + 1);
      } else {
        // Go back to the dashboard/board when all 20 are complete
        setTransformViewMode('board');
      }
    } else {
      // Return to board mode
      setTransformIndex(0);
    }
  };

  // Multiple choice check
  const selectQuizOption = (optionLetter: string) => {
    if (quizAnswersSubmitted[quizIndex]) return; // already answered
    
    const currentItem = quizItems[quizIndex];
    setSelectedQuizOption(optionLetter);
    const isCorrect = optionLetter === currentItem.correct;
    
    if (isCorrect) {
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }

    setQuizAnswersSubmitted(prev => ({
      ...prev,
      [quizIndex]: {
        selected: optionLetter,
        isCorrect
      }
    }));

    if (!quizAnswersSubmitted[quizIndex]) {
      setQuizCompletedCount(prev => prev + 1);
    }

    setShowQuizExplanation(true);
    
    // Play correct option text
    const cleanLabelOption = currentItem.options.find(o => o.startsWith(optionLetter)) || '';
    const optionTextToSpeak = cleanLabelOption.substring(3).trim(); // remove "A) "
    handleTTS(optionTextToSpeak);
  };

  const handleNextQuiz = () => {
    setSelectedQuizOption(null);
    setShowQuizExplanation(false);
    if (quizIndex < quizItems.length - 1) {
      setQuizIndex(prev => prev + 1);
    }
  };

  const resetAllGames = () => {
    setStreak(0);
    setTransformCompletedCount(0);
    setQuizCompletedCount(0);
    setTransformIndex(0);
    setUserInputValue('');
    setIsAnswerChecked(false);
    setTransformStates({});
    setQuizIndex(0);
    setSelectedQuizOption(null);
    setQuizAnswersSubmitted({});
    setShowQuizExplanation(false);
    setTransformViewMode('board');
    setActiveTab('menu');
  };

  // Calculate dynamic stats
  const totalTransformItems = transformItems.length;
  const totalQuizItems = quizItems.length;

  const getTransformScore = () => {
    return transformItems.filter((_, idx) => {
      const state = transformStates[idx];
      return state && (state.isCorrect || state.isAlmost);
    }).length;
  };

  const getQuizScore = () => {
    return quizItems.filter((_, idx) => {
      const state = quizAnswersSubmitted[idx];
      return state && state.isCorrect;
    }).length;
  };

  const overallAccuracy = () => {
    const attemptedTransform = transformItems.filter((_, idx) => transformStates[idx] !== undefined).length;
    const attemptedQuiz = quizItems.filter((_, idx) => quizAnswersSubmitted[idx] !== undefined).length;
    const totalAttempted = attemptedTransform + attemptedQuiz;
    if (totalAttempted === 0) return 0;

    const correctTransform = transformItems.filter((_, idx) => transformStates[idx]?.isCorrect).length;
    const correctQuiz = quizItems.filter((_, idx) => quizAnswersSubmitted[idx]?.isCorrect).length;
    
    return Math.round(((correctTransform + correctQuiz) / totalAttempted) * 100);
  };

  const isTransformSufficient = getTransformScore() >= 10;
  const isQuizSufficient = getQuizScore() >= 5;

  const activeTranslation = translations[lang];

  return (
    <div className="min-h-screen bg-transparent text-slate-800 selection:bg-sky-100">
      
      {/* Sleek top bento color indicator */}
      <div className="h-1.5 bg-gradient-to-r from-sky-400 via-sky-500 to-amber-400 w-full" />
      
      {/* Absolute top helper panel */}
      <header className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between border-b border-slate-200">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('menu')}>
          <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-sm hover:scale-105 transition-transform">
            ¡I!
          </div>
          <div>
            <h1 className="font-sans font-extrabold text-xl md:text-2xl text-slate-950 tracking-tight">
              {lang === 'hy' ? 'Հրամայական' : 'Imperativo'}{' '}
              <span className="text-sky-500 font-medium">
                {lang === 'hy' ? 'Վարպետ' : 'Maestro'}
              </span>
            </h1>
            <p className="text-[11px] text-slate-500 font-sans font-medium tracking-wide">
              {activeTranslation.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Audio Engine Notice */}
          <button 
            onClick={() => handleTTS("Hola, bienvenido al entrenador de imperativo.")} 
            className="p-2 text-slate-600 hover:text-sky-500 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center gap-1.5 transition-all shadow-sm"
            title="Probar sonido / Audio check"
          >
            <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-bounce text-sky-500' : ''}`} />
            <span className="hidden md:inline font-bold">Test Voces</span>
          </button>

          {/* Russian / Spanish toggle */}
          <button
            onClick={toggleLanguage}
            className="py-2 px-3 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center gap-2 transition-all shadow-sm font-bold text-slate-700"
            id="lang-toggle-btn"
          >
            <Languages className="w-4 h-4 text-sky-500" />
            <span>{lang === 'hy' ? 'Հայերեն 🇦🇲' : 'Español 🇪🇸'}</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Bento Grid Dynamic Score Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{activeTranslation.streakTitle}</p>
              <p className="text-2xl font-extrabold font-mono text-sky-500">{streak} <span className="text-[11px] font-sans text-slate-400 font-medium">/ max: {maxStreak}</span></p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{activeTranslation.accuracyTitle}</p>
              <p className="text-2xl font-extrabold font-mono text-emerald-600">{overallAccuracy()}%</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-500">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Фразы (1)</p>
              <p className="text-2xl font-extrabold font-mono text-slate-900">{getTransformScore()} <span className="text-[11px] font-sans text-slate-400 font-medium">/ 20</span></p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Тест (2)</p>
              <p className="text-2xl font-extrabold font-mono text-slate-900">{getQuizScore()} <span className="text-[11px] font-sans text-slate-400 font-medium">/ 10</span></p>
            </div>
          </div>
        </div>

        {/* MAIN ROUTER CONTAINER */}
        <AnimatePresence mode="wait">
          
          {/* MENU VIEW */}
          {activeTab === 'menu' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
              id="menu-panel"
            >
              
              <div className="text-center max-w-2xl mx-auto space-y-4 py-6">
                <span className="px-3 py-1 bg-sky-50 text-sky-700 border border-sky-200 text-xs font-bold rounded-full uppercase tracking-widest">
                  ¡Aprende Español Maestro!
                </span>
                <h2 className="text-3xl md:text-4xl font-sans font-extrabold text-slate-900 tracking-tight">
                  {lang === 'hy' ? 'Իսպաներենի հրամայական եղանակի գործնական պարապմունք' : 'Práctica del modo Imperativo'}
                </h2>
                <p className="text-slate-500 leading-relaxed text-sm md:text-base font-medium">
                  {lang === 'hy' 
                    ? 'Յուրացրե՛ք հրամայականի բոլոր 4 հիմնական ձևերը (Tú, Usted, Vosotros, Ustedes) հաստատման և ժխտման մեջ՝ ինտերակտիվ առաջադրանքների, ձայնային արտասանության և սխալների տեսողական վերլուծության օգնությամբ:' 
                    : 'Domina las conjugaciones regulares e irregulares de forma interactiva con explicaciones, audio nativo integrado y corrección ortográfica de tildes.'
                  }
                </p>
              </div>

              {/* Grid of Interactive Modes */}
              <div className="grid md:grid-cols-3 gap-6">
                
                {/* Mode 1: Transformation Game */}
                <div 
                  onClick={() => {
                    setActiveTab('transform');
                    setTransformViewMode('board');
                  }}
                  id="mode-card-transform"
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-indigo-400 cursor-pointer flex flex-col justify-between transition-all group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 group-hover:bg-sky-500 text-sky-500 group-hover:text-white flex items-center justify-center transition-all border border-sky-100">
                      <GraduationCap className="w-6 h-6 animate-pulse" />
                    </div>
                    <h3 className="font-sans font-bold text-xl text-slate-900 group-hover:text-sky-500 transition-colors">
                      {activeTranslation.gameAManyTitle}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                      {activeTranslation.gameAManyDesc}
                    </p>
                  </div>
                  
                  <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-xl border border-sky-100">
                      <span>20 Oraciones</span>
                    </div>
                    <span className="text-xs font-extrabold text-slate-400 group-hover:text-sky-500 flex items-center gap-1 transition-all">
                      {lang === 'hy' ? 'Խաղալ' : 'Jugar'} <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Mode 2: Multiple Choice Test */}
                <div 
                  onClick={() => {
                    setActiveTab('quiz');
                    setQuizIndex(0);
                  }}
                  id="mode-card-quiz"
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-indigo-400 cursor-pointer flex flex-col justify-between transition-all group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 group-hover:bg-sky-500 text-sky-500 group-hover:text-white flex items-center justify-center transition-all border border-sky-100">
                      <Layers className="w-6 h-6" />
                    </div>
                    <h3 className="font-sans font-bold text-xl text-slate-900 group-hover:text-sky-500 transition-colors">
                      {activeTranslation.gameBTitle}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                      {activeTranslation.gameBDesc}
                    </p>
                  </div>
                  
                  <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-xl border border-sky-100">
                      <span>10 Preguntas</span>
                    </div>
                    <span className="text-xs font-extrabold text-slate-400 group-hover:text-sky-500 flex items-center gap-1 transition-all">
                      {lang === 'hy' ? 'Սկսել' : 'Empezar'} <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Mode 3: Cheatsheet & Conjugator */}
                <div 
                  onClick={() => setActiveTab('theory')}
                  id="mode-card-theory"
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-indigo-400 cursor-pointer flex flex-col justify-between transition-all group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 group-hover:bg-sky-500 text-sky-500 group-hover:text-white flex items-center justify-center transition-all border border-sky-100">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <h3 className="font-sans font-bold text-xl text-slate-900 group-hover:text-sky-500 transition-colors">
                      {activeTranslation.theoryTitle}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                      {activeTranslation.theoryDesc}
                    </p>
                  </div>
                  
                  <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-xl border border-sky-100">
                      <span>Gramática</span>
                    </div>
                    <span className="text-xs font-extrabold text-slate-400 group-hover:text-sky-500 flex items-center gap-1 transition-all">
                      {lang === 'hy' ? 'Սովորել' : 'Estudiar'} <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

              </div>

              {/* Progress and Level check */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <h4 className="font-sans text-lg font-extrabold text-slate-900">
                      {lang === 'hy' ? 'Ստացեք Imperativo-ի մասնագետի հավաստագիր' : 'Consigue tu Diploma Académico'}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium max-w-xl leading-relaxed">
                      {lang === 'hy' 
                        ? 'Чтобы разблокировать именной диплом, правильно трансформируйте как минимум 10 предложений в первом задании и дайте верные ответы на 5 вопросов в тесте.' 
                        : 'Para desbloquear el diploma honorífico, resuelve al menos 10 frases del primer modo og responde correctamente 5 preguntas del test interactivo.'
                      }
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    {/* Transform Game Progress Indicator */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-center min-w-[100px]">
                      <p className="text-[9px] text-slate-400 uppercase font-bold tracking-widest leading-none mb-1">{lang === 'hy' ? 'Բաժին 1' : 'Sección 1'}</p>
                      <p className="text-sm font-extrabold text-slate-800 font-mono">
                        {getTransformScore()} / 10 {isTransformSufficient ? '✅' : '⏳'}
                      </p>
                    </div>

                    {/* Quiz Index Progress Indicator */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-center min-w-[100px]">
                      <p className="text-[9px] text-slate-400 uppercase font-bold tracking-widest leading-none mb-1">{lang === 'hy' ? 'Թեստ' : 'Test'}</p>
                      <p className="text-sm font-extrabold text-slate-800 font-mono">
                        {getQuizScore()} / 5 {isQuizSufficient ? '✅' : '⏳'}
                      </p>
                    </div>

                    {/* Unlock Certificate Button */}
                    {isTransformSufficient && isQuizSufficient ? (
                      <button
                        onClick={() => {
                          // Scroll to certificate or trigger it
                          setActiveTab('theory');
                          setTimeout(() => {
                            const dynSection = document.getElementById('diploma-anchor');
                            if (dynSection) {
                              dynSection.scrollIntoView({ behavior: 'smooth' });
                            }
                          }, 100);
                        }}
                        className="py-3 px-6 bg-sky-500 text-white rounded-2xl font-bold text-xs shadow-lg shadow-sky-100 hover:bg-sky-700 flex items-center gap-2 transition-all cursor-pointer"
                      >
                        <Award className="w-4 h-4 animate-pulse" />
                        <span>{lang === 'hy' ? 'Ցույց տալ դիպլոմը' : 'Ver mi Diploma'}</span>
                      </button>
                    ) : (
                      <div className="py-2.5 px-4 bg-slate-100 text-slate-400 border border-slate-200 rounded-2xl text-xs font-bold flex items-center gap-2">
                        <Award className="w-4 h-4 text-slate-300" />
                        <span>{lang === 'hy' ? 'Արգելափակված է' : 'Bloqueado'}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Spanish quick reference rules snippet */}
              <div className="grid md:grid-cols-2 gap-6 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                <div className="space-y-3 p-4 rounded-2xl bg-sky-50/50 border border-sky-100/40">
                  <div className="flex items-center gap-2 text-sky-700">
                    <BookMarked className="w-5 h-5 shrink-0" />
                    <h4 className="font-bold text-sm tracking-tight">{lang === 'hy' ? 'Արագ կենտրոնացում՝ «TÚ» ձևը' : 'Enfoque rápido: Forma "TÚ"'}</h4>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                    <li>• <strong>{lang === 'hy' ? 'Հաստատական (Afirmativo)՝' : 'Afirmativo:'}</strong> {lang === 'hy' ? 'համընկնում է ներկա ժամանակի Usted ձևի հետ: estudiar → estudia, comer → come.' : 'igual a presente indicativo.'}</li>
                    <li>• <strong>{lang === 'hy' ? 'Անկանոն բացառություններ՝' : 'Irregulares:'}</strong> <em className="font-semibold text-sky-700">di, haz, ve, pon, sal, sé, ten, ven.</em></li>
                    <li>• <strong>{lang === 'hy' ? 'Ժխտական (Negativo)՝' : 'Negativo:'}</strong> {lang === 'hy' ? 'միշտ օգտագործում է ըղձական եղանակ (subjuntivo)՝ no estudies, no comas.' : 'siempre presente de subjuntivo.'}</li>
                  </ul>
                </div>

                <div className="space-y-3 p-4 rounded-2xl bg-amber-50/50 border border-amber-100/40">
                  <div className="flex items-center gap-2 text-amber-800">
                    <HelpCircle className="w-5 h-5 shrink-0" />
                    <h4 className="font-bold text-sm tracking-tight">{lang === 'hy' ? 'Անդրադարձ բայեր (Reflexivos)' : 'Verbos Reflexivos'}</h4>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                    <li>• <strong>{lang === 'hy' ? 'Հաստատականում՝' : 'Afirmativo:'}</strong> {lang === 'hy' ? 'դերանունը գրվում է ՄԻԱՍԻՆ վերջում: Օրինակ՝ levántate, lavaos:' : 'Pronombre enclítico fundido detrás. Ej: levántate, lavaos.'}</li>
                    <li>• <strong>{lang === 'hy' ? 'Ժխտականում՝' : 'Negativo:'}</strong> {lang === 'hy' ? 'գրվում է ԱՌԱՆՁԻՆ բայից առաջ: Օրինակ՝ no te levantes:' : 'Pronombre separado delante. Ej: no te levantes.'}</li>
                    <li>• <strong>{lang === 'hy' ? 'Շեշտեր՝' : 'Acentos:'}</strong> {lang === 'hy' ? 'միացման ժամանակ հաճախ պահանջվում է tilde նշանը՝ սկզբնական հնչողությունը պահպանելու համար:' : 'Se añade tilde para evitar que cambie el golpe prosódico.'}</li>
                  </ul>
                </div>
              </div>

            </motion.div>
          )}

          {/* GAME 1: SENTENCES TRANSFORMATION */}
          {activeTab === 'transform' && (
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
              id="game-transform-panel"
            >
              
              {/* Back navigation */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setActiveTab('menu')}
                  className="px-4 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-2 transition-all border border-stone-200"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{activeTranslation.menuBtn}</span>
                </button>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setTransformViewMode('board');
                      setIsAnswerChecked(false);
                      setUserInputValue('');
                    }}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${transformViewMode === 'board' ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-white text-stone-600 border border-stone-200'}`}
                  >
                    {activeTranslation.practiceMode}
                  </button>
                  <button
                    onClick={() => {
                      setTransformViewMode('sequential');
                      setTransformIndex(0);
                      setIsAnswerChecked(false);
                      setUserInputValue('');
                    }}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${transformViewMode === 'sequential' ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-white text-stone-600 border border-stone-200'}`}
                  >
                    {activeTranslation.sequentialMode}
                  </button>
                </div>
              </div>

              {/* Practice Board View */}
              {transformViewMode === 'board' && (
                <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-6">
                  <div className="text-center md:text-left space-y-1">
                    <h3 className="font-serif font-bold text-xl text-stone-800">
                      {lang === 'hy' ? 'Ընտրեք նախադասություն փոխակերպման համար (20 տարբերակ)' : 'Selecciona una oración para practicar'}
                    </h3>
                    <p className="text-xs text-stone-400">
                      {lang === 'hy' ? 'Յուրաքանչյուր տարբերակ առաջարկում է նախադասություն հրամայականի թարգմանելու համար: Փորձե՛ք բոլորը:' : 'Haz clic en cualquier número para resolverlo en la caja de abajo.'}
                    </p>
                  </div>

                  {/* Grid of 20 squares */}
                  <div className="grid grid-cols-5 sm:grid-cols-10 gap-3">
                    {transformItems.map((item, idx) => {
                      const state = transformStates[idx];
                      let bgClass = "bg-stone-50 border-stone-200 text-stone-700 hover:border-stone-400";
                      
                      if (state) {
                        if (state.revealed) {
                          bgClass = "bg-amber-100 border-amber-300 text-amber-950";
                        } else if (state.isCorrect) {
                          bgClass = "bg-emerald-100 border-emerald-300 text-emerald-950 font-bold";
                        } else {
                          bgClass = "bg-rose-100 border-rose-300 text-rose-950";
                        }
                      }
                      
                      if (transformIndex === idx) {
                        bgClass += " ring-2 ring-amber-500 ring-offset-2";
                      }

                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setTransformIndex(idx);
                            setIsAnswerChecked(!!transformStates[idx]);
                            setUserInputValue(transformStates[idx]?.userTyped || '');
                          }}
                          className={`h-11 rounded-lg border text-xs font-mono transition-all flex flex-col items-center justify-center p-1 cursor-pointer ${bgClass}`}
                        >
                          <span className="font-bold">{idx + 1}</span>
                          <span className="text-[8px] text-stone-600 block leading-tight font-sans">
                            {item.pronoun} {item.type === 'Negativo' ? 'No' : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Main Conjugation Card Display */}
              <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 shadow-md space-y-6">
                
                {/* Header indicators */}
                <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200 px-2.5 py-1 rounded">
                      Pregunta {transformIndex + 1} / 20
                    </span>
                    <span className="text-xs font-sans font-medium bg-teal-50 text-teal-800 border border-teal-150 px-2.5 py-1 rounded">
                      Verbo: <strong className="font-semibold italic">{transformItems[transformIndex].verb}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-stone-400">
                      {activeTranslation.pronoun}: <strong className="text-stone-700 font-bold">{transformItems[transformIndex].pronoun}</strong>
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${transformItems[transformIndex].type === 'Negativo' ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'}`}>
                      {transformItems[transformIndex].type}
                    </span>
                  </div>
                </div>

                {/* Original sentence block */}
                <div className="space-y-2 bg-stone-50 border border-stone-150 rounded-xl p-5 relative overflow-hidden">
                  <div className="absolute right-4 top-4 flex items-center gap-1.5">
                    <button
                      onClick={() => handleTTS(transformItems[transformIndex].original)}
                      className="p-1 px-2.5 rounded bg-white border border-stone-200 hover:bg-stone-100 text-stone-600 flex items-center gap-1 transition-all text-xs"
                      title="Pronunciación frase original"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{lang === 'hy' ? 'Նախադասություն' : 'Oración'}</span>
                    </button>
                  </div>

                  <p className="text-[11px] font-bold text-stone-400 uppercase tracking-widest">
                    {activeTranslation.originalSentence}
                  </p>
                  <p className="text-xl md:text-2xl font-serif text-stone-800 font-medium">
                    {transformItems[transformIndex].original}
                  </p>
                </div>

                {/* TARGET SECTION */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-stone-700">
                      {activeTranslation.yourAnswer}
                    </p>
                  </div>

                  {/* GRID OF 4 OPTIONS */}
                  <div className="grid md:grid-cols-2 gap-4">
                    {transformItems[transformIndex].options.map((option, oIdx) => {
                      const optionLetters = ["A", "B", "C", "D"];
                      const currentLetter = optionLetters[oIdx];
                      const isSelected = userInputValue === option;
                      const isCorrectAnswer = option === transformItems[transformIndex].target;
                      
                      let buttonStyle = "bg-stone-50 hover:bg-stone-100 border-stone-250 text-stone-850 cursor-pointer";
                      let badgeStyle = "bg-stone-200 text-stone-700";

                      if (isAnswerChecked) {
                        if (isCorrectAnswer) {
                          buttonStyle = "bg-emerald-50 border-emerald-400 text-emerald-950 font-bold ring-2 ring-emerald-500/20";
                          badgeStyle = "bg-emerald-600 text-white";
                        } else if (isSelected) {
                          buttonStyle = "bg-rose-50 border-rose-300 text-rose-950 line-through";
                          badgeStyle = "bg-rose-600 text-white";
                        } else {
                          buttonStyle = "opacity-60 bg-stone-50 border-stone-150 text-stone-400 cursor-not-allowed";
                          badgeStyle = "bg-stone-200 text-stone-300";
                        }
                      } else if (isSelected) {
                        buttonStyle = "ring-2 ring-amber-500 bg-amber-50 border-amber-300 text-amber-950 cursor-pointer";
                        badgeStyle = "bg-amber-500 text-white";
                      }

                      return (
                        <button
                          key={option}
                          onClick={() => setUserInputValue(option)}
                          className={`text-left p-4 rounded-xl border text-sm flex items-center gap-4.5 transition-all shadow-sm ${buttonStyle}`}
                          disabled={isAnswerChecked}
                        >
                          <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0 ${badgeStyle}`}>
                            {currentLetter}
                          </span>
                          <span className="font-medium font-serif text-base">{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={revealAnswer}
                      className="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-orange-105 text-sky-700 text-xs font-bold transition-all border border-amber-200 text-center"
                    >
                      {activeTranslation.revealBtn}
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    {!isAnswerChecked ? (
                      <button
                        onClick={checkAnswer}
                        disabled={!userInputValue.trim()}
                        className={`px-6 py-2.5 rounded-xl font-bold text-xs shadow-sm transition-all text-center flex items-center gap-1.5 ${userInputValue.trim() ? 'bg-amber-400 hover:bg-amber-500 text-amber-950 font-bold border border-amber-300 cursor-pointer' : 'bg-stone-150 text-stone-400 cursor-not-allowed'}`}
                      >
                        <Check className="w-4 h-4" />
                        <span>{activeTranslation.checkBtn}</span>
                      </button>
                    ) : (
                      <button
                        onClick={handleNextTransform}
                        className="px-6 py-2.5 rounded-xl bg-stone-850 hover:bg-stone-900 border border-stone-800 text-white font-bold text-xs shadow-sm transition-all text-center flex items-center gap-1.5"
                      >
                        <span>{activeTranslation.nextBtn}</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* VISUAL ERROR HIGHLIGHT FEEDBACK OVERLAY */}
                {isAnswerChecked && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="border-t border-stone-150 pt-5 space-y-4"
                  >
                    {/* Perfect case */}
                    {transformStates[transformIndex]?.isCorrect && !transformStates[transformIndex]?.isAlmost && !transformStates[transformIndex]?.revealed && (
                      <div className="bg-emerald-50 border border-emerald-250 text-emerald-950 p-4 rounded-xl flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-bold text-xs">{activeTranslation.perfectAnswer}</p>
                          <p className="text-xs opacity-90 font-serif italic">"{transformItems[transformIndex].target}"</p>
                        </div>
                      </div>
                    )}

                    {/* Almost correct (Tilde issue) */}
                    {transformStates[transformIndex]?.isAlmost && (
                      <div className="bg-amber-50 border border-amber-300 text-amber-950 p-4 rounded-xl flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                        <div className="space-y-2">
                          <p className="font-bold text-xs">{activeTranslation.almostAnswer}</p>
                          <div className="text-xs bg-white rounded border border-amber-200 p-2 font-mono">
                            <span className="text-stone-400 block pb-1">{activeTranslation.suggestedAccent}</span>
                            <div className="flex items-center gap-4">
                              <div>
                                <span className="text-[10px] text-stone-500 uppercase font-sans">Ты ввел:</span>
                                <span className="line-through text-rose-700 block text-sm font-serif">"{transformStates[transformIndex].userTyped}"</span>
                              </div>
                              <div className="text-emerald-700">➜</div>
                              <div>
                                <span className="text-[10px] text-stone-500 uppercase font-sans">Ожидалось:</span>
                                <span className="text-emerald-800 font-bold block text-sm font-serif">"{transformItems[transformIndex].target}"</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Incorrect error feedback */}
                    {!transformStates[transformIndex]?.isCorrect && !transformStates[transformIndex]?.revealed && (
                      <div className="bg-rose-50 border border-rose-200 text-rose-950 p-4 rounded-xl flex items-start gap-3">
                        <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                        <div className="space-y-2 w-full">
                          <p className="font-bold text-xs">{activeTranslation.wrongAnswer}</p>
                          
                          <div className="grid md:grid-cols-2 gap-4 text-xs font-mono bg-white rounded border border-rose-150 p-3">
                            <div>
                              <span className="text-stone-400 block text-[9px] uppercase font-sans">Твой ввод / Tu respuesta:</span>
                              <span className="text-rose-700 block font-serif text-sm">"{transformStates[transformIndex].userTyped || '—'}"</span>
                            </div>
                            <div>
                              <span className="text-stone-400 block text-[9px] uppercase font-sans">Правильный ответ / Correcto:</span>
                              <span className="text-emerald-700 font-bold block font-serif text-sm">"{transformItems[transformIndex].target}"</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Revealed Answer state */}
                    {transformStates[transformIndex]?.revealed && (
                      <div className="bg-amber-50 border border-amber-200 text-amber-950 p-4 rounded-xl flex items-start gap-3">
                        <HelpCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-bold text-xs">{lang === 'hy' ? 'Ճիշտ պատասխանը բացվել է՝' : 'Respuesta correcta revelada:'}</p>
                          <p className="text-sm font-serif text-amber-950 font-bold">"{transformItems[transformIndex].target}"</p>
                        </div>
                      </div>
                    )}

                    {/* Explanations */}
                    <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-1.5">
                      <p className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-sky-600" />
                        <span>{activeTranslation.rulesHint}</span>
                      </p>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {lang === 'hy' ? transformItems[transformIndex].hintHy : transformItems[transformIndex].hintEs}
                      </p>
                    </div>

                    {/* Speak final imperative */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleTTS(transformItems[transformIndex].target)}
                        className="py-1.5 px-3 bg-stone-100 hover:bg-stone-200 rounded-lg text-stone-700 text-xs font-semibold flex items-center gap-1.5 transition-all text-center"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{lang === 'hy' ? 'Լսել արտասանությունը' : 'Escuchar pronunciación'}</span>
                      </button>
                    </div>

                  </motion.div>
                )}

              </div>

            </motion.div>
          )}

          {/* GAME 2: MULTIPLE CHOICE TEST */}
          {activeTab === 'quiz' && (
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
              id="game-quiz-panel"
            >
              
              {/* Back navigation */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setActiveTab('menu')}
                  className="px-4 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-2 transition-all border border-stone-200"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{activeTranslation.menuBtn}</span>
                </button>
                
                <span className="text-xs font-mono font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200 px-3 py-1 rounded">
                  {lang === 'hy' ? 'Թեստ՝ ' : 'Test: '} {quizIndex + 1} / 10
                </span>
              </div>

              {/* Step indicator header */}
              <div className="flex items-center gap-2 bg-white rounded-xl p-3 border border-stone-200 justify-between">
                <p className="text-xs text-stone-400 font-bold uppercase tracking-wider pl-1">{activeTranslation.progression}:</p>
                <div className="flex items-center gap-1.5 flex-1 max-w-md justify-end">
                  {quizItems.map((_, idx) => {
                    const state = quizAnswersSubmitted[idx];
                    let indicatorBg = "bg-stone-200";
                    if (state) {
                      indicatorBg = state.isCorrect ? "bg-emerald-500" : "bg-rose-500";
                    }
                    if (quizIndex === idx) {
                      indicatorBg += " ring-2 ring-teal-500 ring-offset-1";
                    }
                    return (
                      <div 
                        key={idx} 
                        onClick={() => {
                          setQuizIndex(idx);
                          setSelectedQuizOption(quizAnswersSubmitted[idx]?.selected || null);
                          setShowQuizExplanation(!!quizAnswersSubmitted[idx]);
                        }}
                        className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${indicatorBg}`}
                        title={`Pregunta ${idx + 1}`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Main Quiz Card */}
              <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 shadow-md space-y-6">
                
                <div className="space-y-2">
                  <span className="px-2.5 py-1 text-[10px] uppercase font-bold tracking-widest bg-stone-100 text-stone-600 rounded">
                    Transforma la frase de forma interactiva:
                  </span>
                  <h3 className="text-stone-850 font-serif text-xl md:text-2xl font-bold">
                    {lang === 'hy' ? 'Ընտրեք նախադասության ճիշտ հրամայական ձևը՝' : 'Selecciona el imperativo correcto para la oración:'}
                  </h3>
                  <div className="bg-amber-50/60 p-4 border border-amber-250/70 rounded-xl flex items-center justify-between">
                    <span className="font-serif italic font-semibold text-amber-900 text-lg">
                      "{quizItems[quizIndex].original}"
                    </span>
                    <button
                      onClick={() => handleTTS(quizItems[quizIndex].original)}
                      className="p-1 px-2.5 bg-white border border-stone-200 hover:bg-stone-50 rounded text-stone-600 text-xs flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span className="hidden md:inline">Escuchar</span>
                    </button>
                  </div>
                </div>

                {/* Grid of 4 options */}
                <div className="grid md:grid-cols-2 gap-4">
                  {quizItems[quizIndex].options.map(option => {
                    const currentLetter = option.substring(0, 1); // "A", "B", "C", "D"
                    const state = quizAnswersSubmitted[quizIndex];
                    const isSelected = selectedQuizOption === currentLetter || state?.selected === currentLetter;
                    const isCorrectAnswer = currentLetter === quizItems[quizIndex].correct;
                    const alreadyAnswered = !!state;

                    let buttonStyle = "bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-850";
                    let badgeStyle = "bg-stone-200 text-stone-700";

                    if (alreadyAnswered) {
                      if (isCorrectAnswer) {
                        buttonStyle = "bg-emerald-50 border-emerald-400 text-emerald-950 font-bold ring-2 ring-emerald-500/20";
                        badgeStyle = "bg-emerald-600 text-white";
                      } else if (isSelected) {
                        buttonStyle = "bg-rose-50 border-rose-300 text-rose-950 line-through";
                        badgeStyle = "bg-rose-600 text-white";
                      } else {
                        buttonStyle = "opacity-60 bg-stone-50 border-stone-150 text-stone-400";
                        badgeStyle = "bg-stone-200 text-stone-300";
                      }
                    } else if (isSelected) {
                      buttonStyle = "ring-2 ring-teal-500 bg-teal-50/50 border-teal-300 text-teal-950";
                      badgeStyle = "bg-teal-600 text-white";
                    }

                    return (
                      <button
                        key={option}
                        onClick={() => selectQuizOption(currentLetter)}
                        className={`text-left p-4 rounded-xl border text-sm flex items-center gap-4.5 transition-all shadow-sm ${buttonStyle}`}
                        disabled={alreadyAnswered}
                      >
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0 ${badgeStyle}`}>
                          {currentLetter}
                        </span>
                        <span className="font-medium">{option.substring(3)}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Submited state feedback explanations */}
                {showQuizExplanation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="border-t border-stone-150 pt-5 space-y-4"
                  >
                    
                    <div className="flex items-start gap-3 bg-stone-50 border border-stone-200 rounded-xl p-4">
                      <HelpCircle className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-stone-700">
                          {lang === 'hy' ? 'Ամբողջական քերականական բացատրություն՝' : 'Explicación del ejercicio:'}
                        </h4>
                        <p className="text-xs text-stone-600 leading-relaxed">
                          {lang === 'hy' ? quizItems[quizIndex].explanationHy : quizItems[quizIndex].explanationEs}
                        </p>
                      </div>
                    </div>

                    {/* Play correct voice */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          const currentItem = quizItems[quizIndex];
                          const selectedOptionFullStr = currentItem.options.find(o => o.startsWith(currentItem.correct)) || '';
                          handleTTS(selectedOptionFullStr.substring(3).trim());
                        }}
                        className="py-1.5 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all text-center border border-emerald-200"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{lang === 'hy' ? 'Լսել ճիշտ պատասխանը' : 'Escuchar respuesta correcta'}</span>
                      </button>

                      {quizIndex < quizItems.length - 1 && (
                        <button
                          onClick={handleNextQuiz}
                          className="py-1.5 px-4 bg-stone-900 hover:bg-black text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ml-auto"
                        >
                          <span>{lang === 'hy' ? 'Հաջորդ հարցը' : 'Siguiente pregunta'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                  </motion.div>
                )}

              </div>

            </motion.div>
          )}

          {/* THEORY COMPANION */}
          {activeTab === 'theory' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="space-y-8"
              id="theory-panel"
            >
              
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setActiveTab('menu')}
                  className="px-4 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-2 transition-all border border-stone-200"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{activeTranslation.menuBtn}</span>
                </button>
                
                <span className="text-xs bg-amber-100 text-amber-900 border border-amber-300 font-bold px-3 py-1 rounded">
                  Guía de Referencia
                </span>
              </div>

              {/* Gramática / Endings grid rules */}
              <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 shadow-md space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-2xl text-stone-950 tracking-tight">
                    {lang === 'hy' ? 'Իսպաներենի հրամայականի խոնարհումը' : 'Terminaciones generales de Imperativo'}
                  </h3>
                  <p className="text-xs text-stone-400 mt-1">
                    {lang === 'hy' ? 'Վերջավորությունների ամփոփիչ աղյուսակը ըստ բայերի տեսակների և դերանունների՝' : 'Tabla-resumen para verbos corrientes acabado en -AR, -ER, -IR:'}
                  </p>
                </div>

                <div className="overflow-x-auto border border-stone-150 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="bg-stone-50 text-stone-500 font-bold border-b border-stone-200">
                        <th className="p-3 font-serif">Pronombre</th>
                        <th className="p-3">-AR (ej. hablar)</th>
                        <th className="p-3">-ER (ej. comer)</th>
                        <th className="p-3">-IR (ej. vivir)</th>
                        <th className="p-3">{lang === 'hy' ? 'Նշումներ' : 'Notas rápidas'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 text-stone-700 font-mono">
                      <tr>
                        <td className="p-3 font-bold font-sans">Tú <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1 rounded">Afir.</span></td>
                        <td className="p-3">habl-<strong>a</strong></td>
                        <td className="p-3">com-<strong>e</strong></td>
                        <td className="p-3">viv-<strong>e</strong></td>
                        <td className="p-3 font-sans text-stone-400 text-[11px]">{lang === 'hy' ? 'Համընկնում է ներկա ժամանակի 3-րդ դեմքի հետ' : 'Coincide con Presente Indicativo.'}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold font-sans">Tú <span className="text-[10px] text-rose-500 bg-rose-50 px-1 rounded">Negat.</span></td>
                        <td className="p-3">no habl-<strong>es</strong></td>
                        <td className="p-3">no com-<strong>as</strong></td>
                        <td className="p-3">no viv-<strong>as</strong></td>
                        <td className="p-3 font-sans text-stone-400 text-[11px]">{lang === 'hy' ? 'Խոնարհվում է Subjuntivo-ով' : 'Usa formas de subjuntivo.'}</td>
                      </tr>
                      <tr className="bg-stone-50/40">
                        <td className="p-3 font-bold font-sans">Usted <span className="text-[10px] text-stone-500 bg-stone-100 px-1 rounded">Ambos</span></td>
                        <td className="p-3">habl-<strong>e</strong> / no ...</td>
                        <td className="p-3">com-<strong>a</strong> / no ...</td>
                        <td className="p-3">viv-<strong>a</strong> / no ...</td>
                        <td className="p-3 font-sans text-stone-400 text-[11px]">{lang === 'hy' ? 'Նույնն է +/- ձևերում Subjuntivo-ով' : 'Subjuntivo idéntico en afir/neg.'}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold font-sans">Vosotros <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1 rounded">Afir.</span></td>
                        <td className="p-3">habl-<strong>ad</strong></td>
                        <td className="p-3">com-<strong>ed</strong></td>
                        <td className="p-3">viv-<strong>id</strong></td>
                        <td className="p-3 font-sans text-stone-400 text-[11px]">{lang === 'hy' ? 'Անորոշ դերբայից հեռացնում ենք R-ը, դնում D' : 'Sustituye -r del infinitivo por -d.'}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold font-sans">Vosotros <span className="text-[10px] text-rose-500 bg-rose-50 px-1 rounded">Neg.</span></td>
                        <td className="p-3">no habl-<strong>éis</strong></td>
                        <td className="p-3">no com-<strong>áis</strong></td>
                        <td className="p-3">no viv-<strong>áis</strong></td>
                        <td className="p-3 font-sans text-stone-400 text-[11px]">{lang === 'hy' ? 'Presente de Subjuntivo շեշտադրումով' : 'Subjuntivo con tilde obligatoria.'}</td>
                      </tr>
                      <tr className="bg-stone-50/40">
                        <td className="p-3 font-bold font-sans">Ustedes <span className="text-[10px] text-stone-500 bg-stone-100 px-1 rounded">Ambos</span></td>
                        <td className="p-3">habl-<strong>en</strong></td>
                        <td className="p-3">com-<strong>an</strong></td>
                        <td className="p-3">viv-<strong>an</strong></td>
                        <td className="p-3 font-sans text-stone-400 text-[11px]">{lang === 'hy' ? 'Օգտագործում է Subjuntivo Ustedes-ի համար' : 'Formas del subjuntivo del plural.'}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* CHRONIC CONJUGATOR BOARD COMPONENT */}
              <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 shadow-md space-y-6">
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-xl text-stone-800 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
                    <span>{activeTranslation.conjugateToolTitle}</span>
                  </h4>
                  <p className="text-xs text-stone-500">
                    {activeTranslation.conjugateIntro}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {verbLibrary.map(item => (
                    <button
                      key={item.verb}
                      onClick={() => setSelectedConjugatorVerb(item.verb)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${selectedConjugatorVerb === item.verb ? 'bg-amber-500 text-white' : 'bg-stone-150 text-stone-700 hover:bg-stone-200'}`}
                    >
                      {item.verb}
                    </button>
                  ))}
                </div>

                {/* Selected Verb Conjugation Box */}
                {(() => {
                  const data = verbLibrary.find(v => v.verb === selectedConjugatorVerb);
                  if (!data) return null;
                  return (
                    <div className="bg-stone-55 rounded-xl p-5 border border-stone-200 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
                      
                      <div className="bg-white p-3.5 rounded-lg border border-stone-200">
                        <div className="flex items-center justify-between pb-2 border-b border-stone-100 mb-2">
                          <span className="font-bold font-sans">Tú</span>
                          <button onClick={() => handleTTS(`${data.tuAf}. ${data.tuNeg}`)} className="p-1 hover:bg-stone-100 rounded text-stone-500">
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-emerald-700 font-bold text-sm">Af: {data.tuAf}</p>
                        <p className="text-rose-700 font-bold mt-1">Neg: {data.tuNeg}</p>
                      </div>

                      <div className="bg-white p-3.5 rounded-lg border border-stone-200">
                        <div className="flex items-center justify-between pb-2 border-b border-stone-100 mb-2">
                          <span className="font-bold font-sans">Usted</span>
                          <button onClick={() => handleTTS(`${data.ustAf}. ${data.ustNeg}`)} className="p-1 hover:bg-stone-100 rounded text-stone-500">
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-emerald-700 font-bold text-sm">Af: {data.ustAf}</p>
                        <p className="text-rose-700 font-bold mt-1">Neg: {data.ustNeg}</p>
                      </div>

                      <div className="bg-white p-3.5 rounded-lg border border-stone-200">
                        <div className="flex items-center justify-between pb-2 border-b border-stone-100 mb-2">
                          <span className="font-bold font-sans">Vosotros</span>
                          <button onClick={() => handleTTS(`${data.vosAf}. ${data.vosNeg}`)} className="p-1 hover:bg-stone-100 rounded text-stone-500">
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-emerald-700 font-bold text-sm">Af: {data.vosAf}</p>
                        <p className="text-rose-700 font-bold mt-1">Neg: {data.vosNeg}</p>
                      </div>

                      <div className="bg-white p-3.5 rounded-lg border border-stone-200">
                        <div className="flex items-center justify-between pb-2 border-b border-stone-100 mb-2">
                          <span className="font-bold font-sans">Ustedes</span>
                          <button onClick={() => handleTTS(`${data.ustsAf}. ${data.ustsNeg}`)} className="p-1 hover:bg-stone-100 rounded text-stone-500">
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-emerald-700 font-bold text-sm">Af: {data.ustsAf}</p>
                        <p className="text-rose-700 font-bold mt-1">Neg: {data.ustsNeg}</p>
                      </div>

                    </div>
                  );
                })()}

              </div>

              {/* DIPLOMA CORNER - UNLOCKED AT COMPLETED GOALS */}
              <div id="diploma-anchor" className="scroll-mt-8">
                {isTransformSufficient && isQuizSufficient ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 md:p-12 rounded-3xl bg-amber-50 border-4 border-double border-amber-300 relative text-center overflow-hidden space-y-6 shadow-lg max-w-3xl mx-auto"
                  >
                    
                    {/* Background decorations */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-stone-150/15 font-serif font-bold text-[180px] pointer-events-none select-none select-all-disabled z-0">
                      ✓
                    </div>

                    <div className="space-y-2 relative z-10">
                      <span className="px-3 py-1 bg-white border border-amber-200 text-[10px] text-amber-900 rounded-full font-bold uppercase tracking-widest inline-block">
                        Académico Español
                      </span>
                      <h3 className="font-serif font-black text-3xl md:text-5xl text-stone-900 tracking-tight">
                        DIPLOMA DE EXCELENCIA
                      </h3>
                      <p className="text-xs font-mono uppercase tracking-widest text-amber-800">
                        {activeTranslation.diplomaSubtitle}
                      </p>
                    </div>

                    {showDiplomaInput ? (
                      <div className="max-w-md mx-auto bg-white p-5 rounded-xl border border-stone-200 relative z-10 space-y-4">
                        <label className="text-xs font-bold text-stone-600 block text-left">
                          {lang === 'hy' ? 'Մուտքագրեք ձեր անունը դիպլոմ ստանալու համար՝' : 'Inserta tu nombre para firmar el diploma:'}
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. Maria Ivanona / Alejandro"
                            className="flex-1 px-3 py-2 text-sm border border-stone-300 rounded focus:ring-1 focus:ring-amber-500 focus:outline-none"
                            value={studentName}
                            onChange={(e) => setStudentName(e.target.value)}
                          />
                          <button
                            onClick={() => {
                              if (studentName.trim()) setShowDiplomaInput(false);
                            }}
                            className="bg-stone-900 text-white font-bold text-xs px-4 py-2 rounded hover:bg-black transition-colors"
                          >
                            Ok
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="relative z-10 py-6 space-y-4">
                        <p className="text-2xl font-serif italic text-stone-800 border-b border-amber-300 max-w-md mx-auto pb-1.5 font-bold">
                          {studentName}
                        </p>
                        
                        <div className="grid grid-cols-3 max-w-sm mx-auto text-[10px] uppercase font-bold tracking-wider text-stone-500 font-mono">
                          <div>
                            <p>Ошибки / Errores</p>
                            <p className="text-base font-bold text-stone-800">0</p>
                          </div>
                          <div>
                            <p>Точность / Precisión</p>
                            <p className="text-base font-bold text-emerald-750">{overallAccuracy()}%</p>
                          </div>
                          <div>
                            <p>Дата / Fecha</p>
                            <p className="text-base font-bold text-stone-800">{new Date().toLocaleDateString()}</p>
                          </div>
                        </div>

                        <div className="pt-4">
                          <button
                            onClick={() => setShowDiplomaInput(true)}
                            className="text-stone-400 hover:text-stone-600 text-xs font-medium cursor-pointer underline"
                          >
                            {lang === 'hy' ? 'Փոխել անունը' : 'Cambiar nombre asignado'}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="pt-6 relative z-10 flex justify-center gap-4">
                      <button
                        onClick={resetAllGames}
                        className="py-2 px-4 bg-white border border-stone-300 hover:bg-stone-100 rounded-lg text-xs font-bold text-stone-700 transition-colors"
                      >
                        {lang === 'hy' ? 'Անցնել մարզիչը նորից' : 'Reiniciar todo el curso'}
                      </button>
                    </div>

                  </motion.div>
                ) : (
                  <div className="bg-stone-55 border border-stone-200 rounded-2xl p-6 text-center text-stone-500 text-xs max-w-md mx-auto space-y-2">
                    <AlertTriangle className="w-7 h-7 text-stone-400 mx-auto" />
                    <p className="font-bold block">
                      {lang === 'hy' ? 'Դիպլոմը կողպված է' : 'Diploma bajo llave'}
                    </p>
                    <p className="opacity-80">
                      {lang === 'hy' 
                        ? 'Завершите как минимум 10 трансформаций и 5 верных ответов в тестах, чтобы вписать имя!' 
                        : '¡Concluye tus puntajes requeridos para que tu diploma de Imperativo se desbloquee aquí!'}
                    </p>
                  </div>
                )}
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* footer text */}
      <footer className="mt-16 border-t border-stone-200 py-6 text-center text-xs text-stone-400 font-sans tracking-wide">
        <p>© {new Date().getFullYear()} Spanish Imperative Academy. All educational rights reserved.</p>
        <p className="mt-1">{lang === 'hy' ? 'Պատրաստված է El Imperativo-ն արդյունավետ և առանց ավելորդ դժվարությունների սովորելու համար:' : 'Desarrollado para la instrucción impecable de la gramática española.'}</p>
      </footer>
    </div>
  );
}