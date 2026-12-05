import {teacherRank, type ClassInfo, type SiteContent} from "../lib/site-content";
import type {Language} from "../lib/site-language";

type ClassCopy = Required<Omit<ClassInfo, "id">>;
type Translation = Omit<SiteContent, "classes"|"teachers"|"programs"|"gallery"> & {
 classes: Record<string, ClassCopy>;
 programmes: Record<string, [name: string, description: string]>;
 roles: Record<string, string>;
 bios: Record<string, string>;
 photos: Record<string, [alt: string, caption: string]>;
};

const en: Translation = {
 schoolName: "Sarang Korean School",
 heroTitle: "Connected through Korean",
 heroText: "A Sunday Korean school in Montréal where we learn to speak, read and write together.",
 aboutTitle: "A caring place to learn",
 aboutText: "Sarang Korean School is part of Montréal Sarang Church. We help learners at different starting points get comfortable with the Korean language and culture and express their own ideas in Korean.",
 affiliation: "Part of Montréal Sarang Church", location: "Montréal Sarang Church building",
 schedule: "Sundays, 9:50–10:40 a.m.", yearStructure: "First term · Winter break · Second term · Summer break",
 pageText: {
  classesTitle: "Find the right class for you",
  classesIntro: "From playful introductions to Korean to advanced reading and essay writing, our classes match learners’ current skills and goals. Adult classes are offered separately for beginners and returning learners.",
  teachersTitle: "Meet the people behind our school", teachersIntro: "Get to know our principal, vice-principal and classroom teachers.",
  programsTitle: "Keep learning in the afternoon",
  programsIntro: "These after-school classes are listed in the fall 2026 registration form. Offerings and programme details may vary by term.",
  galleryTitle: "Learning together in pictures", galleryIntro: "See moments of learning, making and laughing together at Sarang Korean School.",
  scheduleTitle: "Classes and terms", scheduleIntro: "We learn Korean in the morning and explore a variety of activities in the afternoon.",
  footerText: "Learning Korean together, with care.",
 },
 classes: {
  "class-0": {
   name: "Level 0", focus: "Discover Korean through play",
   description: "A preparatory class for young learners who are new to Korean. Songs, picture books, word games and hands-on activities introduce familiar words, sounds and letter shapes.",
   skills: ["Listening and speaking", "Korean sounds", "Picture books and songs", "Tracing lines and letter shapes"],
   goals: "Learners listen to and repeat short phrases, use familiar words and expressions, and build confidence participating in class through play.",
   activities: "Action songs, shared picture-book reading, picture and word cards, finding one’s name, tracing and colouring",
  },
  "class-1": {
   name: "Level 1", focus: "First steps in Hangul",
   description: "Young beginners learn Korean consonants and vowels through games and sound-based activities and begin reading and writing short words and sentences.",
   skills: ["Consonants and vowels", "Connecting letters and sounds", "Basic vocabulary", "Short sentences"],
   goals: "Learners distinguish consonant and vowel sounds, combine them to read words and build confidence describing familiar objects and routines orally and in writing.",
   activities: "Matching pictures to words, forming letters, reading aloud and copying short sentences",
  },
  "class-2": {
   name: "Level 2", focus: "Reading and sentence basics",
   description: "Learners move beyond familiar words, build vocabulary and practise expressing what they hear and experience in short sentences.",
   skills: ["Reading aloud fluently", "Dictation", "Basic grammar", "Everyday writing"],
   goals: "Learners read sentences smoothly and understand their meaning. They use appropriate vocabulary to recount their experiences in order.",
   activities: "Reading short stories, dictation and sentence correction, sharing experiences and short everyday writing",
  },
  "class-3": {
   name: "Level 3", focus: "Advanced reading",
   description: "Learners identify main ideas and details across different texts, summarize what they read, ask questions and broaden their vocabulary and sentence structures.",
   skills: ["Reading strategies", "Finding the main idea", "Summarizing", "Building vocabulary"],
   goals: "Learners distinguish the main idea from supporting details, work out word meanings from context and explain interpretations using evidence from the text and their own inferences.",
   activities: "Reading stories and informational texts, identifying each paragraph’s key point, writing questions, summarizing and sharing responses",
  },
  "class-4": {
   name: "Level 4", focus: "Essay writing and advanced composition",
   description: "Learners read critically, organize their arguments, support their opinions with evidence and write for different purposes and audiences.",
   skills: ["Structured writing", "Claims and evidence", "Discussion", "Writing in different formats"],
   goals: "Learners distinguish claims from evidence, compare viewpoints, build outlines, connect paragraphs and revise their work to communicate their ideas clearly.",
   activities: "Reading opinion pieces, discussing topics, outlining, writing evidence-based essays, and giving feedback and revising",
  },
  adult: {
   name: "Adult classes", focus: "Korean tailored to adult learners",
   description: "Whether you’re learning Hangul for the first time or building your reading, writing and speaking skills, classes are adapted to your level and goals.",
   skills: ["Introduction to Hangul", "Everyday conversation", "Reading and writing", "Learning at your level"],
   goals: "Beginners learn the alphabet, pronunciation and common expressions. More experienced learners expand their conversation, reading and writing skills around their own goals.",
   activities: "Reading Hangul, practising pronunciation, everyday role-play, reading short texts and sharing experiences and opinions",
  },
 },
 programmes: {
  "preschool-art": ["Preschool visual arts", "Explore different art materials in a class for preschoolers"],
  "elementary-art": ["Elementary visual arts", "Use different art materials to express ideas and tell stories"],
  "elementary-math": ["Elementary mathematics", "Build understanding of elementary maths concepts through problem solving"],
  "secondary-math": ["Secondary mathematics", "Build understanding of secondary maths concepts through problem solving"],
  flute: ["Flute", "Bring your own flute and a tablet."],
  "folk-and-childrens-songs": ["Folk songs and children’s songs", "Sing folk songs and children’s songs. Bring a Duo-Tang folder."],
  chinese: ["Chinese", ""],
  "3d-digital-art": ["3D Digital Art", "Bring a laptop."],
  clarinet: ["Clarinet", "Bring your own clarinet and a tablet."],
  history: ["Korean history", "Explore key people and events in Korean history and see how different historical periods connect"],
 },
 roles: {"교장":"Principal", "교감":"Vice-principal", "성인반 담임":"Adult Korean teacher", "0반 담임":"Level 0 teacher", "1반 담임":"Level 1 teacher", "2반 담임":"Level 2 teacher", "3반 담임":"Level 3 teacher", "4반 담임":"Level 4 teacher"},
 bios: {
  "teacher-1": "I want children to enjoy learning Korean in a welcoming space where they can express their ideas with confidence. I strive to care for each child with warmth and to help them grow through kindness and encouragement.",
  principal: "Our principal leads by example in faith and encourages children in their learning with a warm smile.",
  "vice-principal": "Our vice-principal is dedicated to supporting the next generation, guided by her love of God and of children.",
  "d1f72cc4-b11a-478d-be67-a2066c54b251": "Drawing on experience as a university teaching assistant and years of tutoring and mentoring, this teacher explains ideas clearly and kindly at a level children can follow.",
  "16a6220a-8147-4664-b9e9-5c12057ab94f": "With years of experience in language education and writing instruction, this teacher helps children read closely and organize their ideas. Students learn to compare viewpoints, explain their opinions with evidence and build clear, well-supported arguments.",
  "7164916b-99ae-44c3-855d-3e6c98514657": "Let's take your Korean skills to the next level through fun and practical lessons!",
  "8c9d4481-051a-4442-80e5-76213dbb81af": "I’ll listen to every student, including those who speak up quietly, and do my best to encourage children to believe in what they can do and move forward with confidence.",
 },
 photos: {
  "06": ["Students smiling for a classroom photo", "A happy moment in class"],
  "09": ["Students reviewing the game rules outdoors", "Learning traditional games"],
  "10": ["Students getting ready to play traditional games outdoors", "Learning traditional games"],
  "11": ["Students playing a traditional game in the churchyard", "Playing together at Korean school"],
  "12": ["Students gathering in a circle for a traditional game", "Playing together at Korean school"],
  "13": ["Students playing a traditional game in the park", "Traditional games on an autumn day"],
  "14": ["Students and a teacher taking part in a traditional game", "Traditional games on an autumn day"],
  "15": ["A student taking part in an outdoor activity", "Outdoor fun"],
  "16": ["Students waiting their turn to play in the park", "Taking turns with friends"],
  "01": ["A student helping a younger classmate outdoors", "Trying traditional games"],
  "17": ["A young student taking part in an outdoor activity", "Outdoor fun"],
 },
};

const fr: Translation = {
 schoolName: "École de coréen Sarang",
 heroTitle: "Le coréen nous rassemble",
 heroText: "Une école de coréen du dimanche à Montréal où l’on apprend ensemble à parler, à lire et à écrire.",
 aboutTitle: "Un lieu d’apprentissage bienveillant",
 aboutText: "L’École de coréen Sarang fait partie de l’Église Sarang de Montréal. Nous aidons les élèves, quel que soit leur point de départ, à se familiariser avec la langue et la culture coréennes et à exprimer leurs idées en coréen.",
 affiliation: "Rattachée à l’Église Sarang de Montréal", location: "Dans les locaux de l’Église Sarang de Montréal",
 schedule: "Le dimanche, de 9 h 50 à 10 h 40", yearStructure: "1re session · Congé d’hiver · 2e session · Congé d’été",
 pageText: {
  classesTitle: "Trouvez le cours qui vous convient",
  classesIntro: "De la découverte du coréen par le jeu à la lecture avancée et à la rédaction de textes argumentatifs, nos cours s’adaptent au niveau et aux objectifs des élèves. Des cours distincts sont offerts aux adultes, du niveau débutant aux niveaux plus avancés.",
  teachersTitle: "Les personnes qui font vivre l’école", teachersIntro: "Découvrez la direction de l’école et le personnel enseignant.",
  programsTitle: "Des activités pour continuer à apprendre l’après-midi",
  programsIntro: "Ces cours parascolaires figurent dans le formulaire d’inscription de l’automne 2026. L’offre et les modalités peuvent varier d’une session à l’autre.",
  galleryTitle: "Nos moments d’apprentissage en images", galleryIntro: "Des moments où l’on apprend, crée et rit ensemble à l’École de coréen Sarang.",
  scheduleTitle: "Horaire des cours et des sessions", scheduleIntro: "Le matin, on apprend le coréen. L’après-midi, on découvre de nouvelles activités parascolaires.",
  footerText: "Apprendre le coréen ensemble, avec bienveillance.",
 },
 classes: {
  "class-0": {
   name: "Niveau 0", focus: "Découvrir le coréen par le jeu",
   description: "Un cours préparatoire pour les jeunes qui découvrent le coréen. Les chansons, les albums illustrés, les jeux de mots et les activités manuelles les familiarisent avec les sons, les premiers mots et la forme des lettres.",
   skills: ["Compréhension et expression orales", "Sons du coréen", "Albums illustrés et chansons", "Tracés et formes des lettres"],
   goals: "Écouter et répéter de courtes phrases, utiliser des mots et des expressions familiers et prendre plaisir à participer en classe grâce au jeu.",
   activities: "Comptines avec gestes, lecture d’albums, jeux de cartes illustrées, reconnaissance de son prénom, tracés et coloriage",
  },
  "class-1": {
   name: "Niveau 1", focus: "Premiers pas en hangeul",
   description: "Les jeunes qui débutent apprennent les consonnes et les voyelles coréennes par le jeu et les activités sonores, puis lisent et écrivent des mots et des phrases simples.",
   skills: ["Consonnes et voyelles", "Lien entre lettres et sons", "Vocabulaire de base", "Phrases courtes"],
   goals: "Distinguer et combiner les sons des consonnes et des voyelles pour lire des mots, puis gagner en confiance pour décrire son quotidien à l’oral et à l’écrit.",
   activities: "Associer images et mots, former des lettres, lire à voix haute et recopier des phrases courtes",
  },
  "class-2": {
   name: "Niveau 2", focus: "Lecture et construction de phrases",
   description: "Au-delà des mots familiers, les élèves développent leur vocabulaire et s’exercent à exprimer ce qu’ils ont entendu ou vécu dans des phrases courtes.",
   skills: ["Lecture fluide à voix haute", "Dictée", "Grammaire de base", "Écriture au quotidien"],
   goals: "Lire des phrases avec fluidité et les comprendre. Raconter ses expériences dans l’ordre avec un vocabulaire et des formulations appropriés.",
   activities: "Lire de courts récits, faire des dictées, corriger des phrases, raconter ses expériences et rédiger de courts textes du quotidien",
  },
  "class-3": {
   name: "Niveau 3", focus: "Lecture approfondie",
   description: "Les élèves dégagent les idées principales et les détails de textes variés. Ils résument leur lecture, posent des questions et enrichissent leur vocabulaire et leur syntaxe.",
   skills: ["Stratégies de lecture", "Repérage de l’idée principale", "Résumé", "Enrichissement du vocabulaire"],
   goals: "Distinguer l’idée principale des détails qui l’appuient, comprendre les mots en contexte et expliquer son interprétation à partir d’indices du texte et de déductions.",
   activities: "Lire des récits et des textes informatifs, relever l’essentiel de chaque paragraphe, formuler des questions, résumer et partager ses impressions de lecture",
  },
  "class-4": {
   name: "Niveau 4", focus: "Argumentation et rédaction avancée",
   description: "Les élèves lisent avec un regard critique, structurent leur point de vue, appuient leurs opinions sur des éléments concrets et écrivent selon leur objectif et leur lectorat.",
   skills: ["Rédaction structurée", "Arguments et preuves", "Débat", "Différents genres de textes"],
   goals: "Distinguer la thèse des arguments qui l’appuient, comparer des points de vue, préparer un plan, relier les paragraphes et réviser le texte pour clarifier ses idées.",
   activities: "Lire des textes d’opinion, débattre, préparer un plan, rédiger un texte argumentatif et relire et réviser les textes entre pairs",
  },
  adult: {
   name: "Cours pour adultes", focus: "Le coréen adapté aux adultes",
   description: "Que vous découvriez le hangeul ou que vous souhaitiez progresser en lecture, en écriture et en conversation, les cours s’adaptent à votre niveau et à vos objectifs.",
   skills: ["Initiation au hangeul", "Conversation courante", "Lecture et écriture", "Apprentissage par niveau"],
   goals: "Au niveau débutant, on apprend l’alphabet, la prononciation et les expressions courantes. Les personnes plus avancées développent leurs compétences en conversation, en lecture et en écriture selon leurs objectifs.",
   activities: "Lire le hangeul, s’exercer à la prononciation, simuler des conversations du quotidien, lire des textes courts et partager ses expériences et opinions",
  },
 },
 programmes: {
  "preschool-art": ["Arts visuels préscolaires", "Explorer différents matériaux artistiques dans un cours pour les enfants d’âge préscolaire"],
  "elementary-art": ["Arts visuels au primaire", "Exprimer des idées et raconter des histoires avec différents matériaux"],
  "elementary-math": ["Mathématiques au primaire", "Approfondir les notions de mathématiques du primaire en résolvant des problèmes"],
  "secondary-math": ["Mathématiques au secondaire", "Approfondir les notions de mathématiques du secondaire en résolvant des problèmes"],
  flute: ["Flûte traversière", "Apportez votre flûte et une tablette."],
  "folk-and-childrens-songs": ["Chansons folkloriques et chansons pour enfants", "Chanter des chansons folkloriques et des chansons pour enfants. Apportez un duo-tang."],
  chinese: ["Chinois", ""],
  "3d-digital-art": ["Art numérique 3D", "Apportez un ordinateur portable."],
  clarinet: ["Clarinette", "Apportez votre clarinette et une tablette."],
  history: ["Histoire de la Corée", "Découvrir les personnages et les événements marquants de l’histoire coréenne et comprendre les liens entre les grandes périodes"],
 },
 roles: {"교장":"Direction", "교감":"Direction adjointe", "성인반 담임":"Cours de coréen pour adultes", "0반 담임":"Groupe de niveau 0", "1반 담임":"Groupe de niveau 1", "2반 담임":"Groupe de niveau 2", "3반 담임":"Groupe de niveau 3", "4반 담임":"Groupe de niveau 4"},
 bios: {
  "teacher-1": "Je souhaite que les enfants apprennent le coréen avec plaisir, dans un cadre accueillant où ils peuvent exprimer leurs idées avec confiance. Je tiens à accueillir chaque enfant avec chaleur et à l’aider à grandir avec bienveillance et encouragement.",
  principal: "Notre directeur donne l’exemple par sa foi et encourage les enfants dans leurs apprentissages avec un sourire chaleureux.",
  "vice-principal": "Notre directrice adjointe se consacre à l’accompagnement de la prochaine génération, guidée par son amour de Dieu et des enfants.",
  "d1f72cc4-b11a-478d-be67-a2066c54b251": "Forte de son expérience comme auxiliaire d’enseignement à l’université et de plusieurs années de tutorat et de mentorat, cette enseignante explique les notions avec clarté et bienveillance, à la portée des enfants.",
  "16a6220a-8147-4664-b9e9-5c12057ab94f": "Grâce à plusieurs années d’expérience en enseignement des langues et de l’écriture, cette personne aide les enfants à lire en profondeur et à structurer leurs idées. Les élèves comparent des points de vue, justifient leurs opinions et apprennent à rédiger des textes clairs et bien argumentés.",
  "7164916b-99ae-44c3-855d-3e6c98514657": "Améliorons ensemble votre coréen grâce à des cours amusants et pratiques!",
  "8c9d4481-051a-4442-80e5-76213dbb81af": "Je serai à l’écoute de chaque élève, y compris des plus discrets, et je ferai de mon mieux pour encourager les enfants à croire en leurs capacités et à avancer avec confiance.",
 },
 photos: {
  "06": ["Des élèves sourient pour une photo en classe", "Un beau moment en classe"],
  "09": ["Des élèves revoient les règles du jeu à l’extérieur", "À la découverte des jeux traditionnels"],
  "10": ["Des élèves se préparent à jouer dehors", "À la découverte des jeux traditionnels"],
  "11": ["Des élèves jouent dans la cour de l’église", "Jouer ensemble à l’école de coréen"],
  "12": ["Des élèves forment un cercle pour un jeu traditionnel", "Jouer ensemble à l’école de coréen"],
  "13": ["Des élèves jouent à un jeu traditionnel dans le parc", "Jeux traditionnels par une journée d’automne"],
  "14": ["Des élèves et un membre du personnel enseignant participent à un jeu", "Jeux traditionnels par une journée d’automne"],
  "15": ["Un élève participe à une activité extérieure", "Plaisir en plein air"],
  "16": ["Des élèves attendent leur tour pour jouer dans le parc", "Attendre son tour avec les amis"],
  "01": ["Un élève aide un camarade plus jeune dehors", "Découverte des jeux traditionnels"],
  "17": ["Un jeune élève participe à une activité extérieure", "Plaisir en plein air"],
 },
};

export function localizeContent(base: SiteContent, language: Language): SiteContent {
 if (language === "ko") return base;
 const {classes, programmes, roles, bios, photos, ...school} = language === "en" ? en : fr;
 return {
  ...base, ...school,
  classes: base.classes.map(c => ({...c, ...classes[c.id]})),
  teachers: [...base.teachers].sort((a,b) => teacherRank(a.role)-teacherRank(b.role))
   .map(t => ({...t, role: roles[t.role] ?? t.role, bio: bios[t.id] ?? t.bio})),
  programs: base.programs.map(p => {
   const translated = programmes[p.id];
   return translated ? {...p, name: translated[0], description: translated[1]} : p;
  }),
  gallery: base.gallery.map(p => {
   const translated = photos[p.src.match(/traditional-games-(\d+)\.webp$/)?.[1] ?? ""];
   return translated ? {...p, alt: translated[0], caption: translated[1]} : p;
  }),
 };
}
