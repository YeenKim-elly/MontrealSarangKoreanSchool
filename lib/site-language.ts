export const languages = {
 ko: "한국어",
 en: "English",
 fr: "Français",
} as const;

export type Language = keyof typeof languages;
export const locales = Object.keys(languages) as Language[];

export function languagePath(base: string, language: Language, path: string) {
 const prefix = base.replace(/\/$/, "") + (language === "ko" ? "" : "/" + language);
 const clean = path.replace(/^\/+|\/+$/g, "");
 return prefix + (clean ? "/" + clean : "") + "/";
}

const ko = {
 home: "홈", about: "학교 소개", classes: "한글 수업", teachers: "교직원 소개",
 programs: "방과후 수업", gallery: "학교 사진첩", schedule: "수업·학기 안내", resources: "교육 콘텐츠", philosophy: "교육 철학과 가치", philosophyIntro: "홍익인간의 정신을 바탕으로 한국계 캐나다인의 정체성과 자긍심, 한국의 언어·문화·역사와 공동체 가치를 다음 세대에 전하는 사랑한글학교의 교육 철학.",
 "teacher-history": "교사 재직 이력", teacherHistoryIntro: "사랑한글학교의 배움과 성장을 함께 만들어 온 정교사, 보조교사 및 방과후 교사들의 발자취를 기록합니다.",
 admissions: "입학·등록 안내", admissionsIntro: "무료 오전 한글 수업부터 선택형 오후 방과후 수업까지. 2027-2028학년도 등록 방법과 수업료를 확인하세요.", freeMorning: "오전 정규 한글 수업 등록비 무료",
 language: "언어 선택", skipContent: "본문으로 이동", mainMenu: "주 메뉴", menu: "전체 메뉴 열기",
 mobileMenu: "모바일 주 메뉴", menuDescription: "학교와 수업 안내", allClasses: "전체 반 보기",
 affiliation: "교육기관", location: "장소", morning: "오전 한글 수업", academicYear: "연간 운영",
 operatingHours: "운영 시간", weeklySunday: "매주 일요일", operatingHoursNote: "오전 한글 수업 · 오후 방과후 수업", aboutIllustrationAlt: "선생님과 아이들이 펼쳐진 책을 보며 즐겁게 한글을 배우는 따뜻한 일러스트", aboutIllustrationCaption: "한글 수업을 표현한 AI 일러스트",
 afterschoolSchedule: "오후 방과후 수업", afterschoolPeriod1: "1교시", afterschoolPeriod2: "2교시", afterschoolClosureNote: "학기 중 매월 첫째 주일에는 오후 방과후 수업만 휴강하며, 오전 정규 한글 수업은 정상적으로 진행됩니다.", afterschoolScheduleNote: "등록 마감 후 확정되는 시간표에 따라 변동될 수 있습니다.",
 linkedinProfile: "LinkedIn 프로필 보기", noPhoto: "사진 미등록", photoOf: "사진", introEdition: "몬트리올 · 한글학교", introDescription: "책이 열리면 홈페이지가 나타납니다.",
 skipIntro: "건너뛰기", replayIntro: "책 열기 다시 보기", heroImage: "초록빛 붓결과 노란 잎사귀가 펼쳐진 책 위로 흐르는 한글 배움의 일러스트",
 exploreClasses: "우리 반 알아보기", whereWeMeet: "함께 배우는 곳", openGoogleMaps: "Google 지도에서 보기", schoolMission: "학교의 발자취와 교육 방향",
 meetTeam: "교장·교감과 선생님 만나기", teamSummary: "교장·교감과 담당 교사", afternoonSummary: "다양한 방과후 수업",
 registration: "2027-2028 한글학교 신청서", registrationHelp: "수업료와 등록 절차를 확인한 후 신청서를 작성해 주세요.", registerNow: "지금 신청하기",
 adultBadge: "성인", courseDetails: "학습 내용 자세히 보기", otherClasses: "다른 반 보기",
 skills: "핵심 학습 내용", goals: "이런 힘을 기릅니다", examples: "학습 활동 예시",
 leadership: "교장·교감", instructors: "담당 선생님", teachersPending: "담당 선생님 소개는 준비 중입니다.",
 galleryPending: "사진을 준비하고 있습니다", gallerySoon: "사랑한글학교의 즐거운 배움 순간을 곧 소개하겠습니다.",
 classesSummary: "0–4반과 성인반 학습 안내", programsSummary: "학기별 프로그램 살펴보기",
 resourcesIntro: "교사가 직접 기획·개발한 한국어·한국문화 교육 콘텐츠입니다. 맞춤법, 독해, 역사와 전통 놀이를 수업 및 가정 학습에 활용해 보세요.",
 openActivity: "활동 열기", openTab: "새 탭에서 열기", openLarge: "새 탭에서 크게 보기", activityLanguage: "",
};

export const ui: Record<Language, typeof ko> = {
 ko,
 en: {
  home: "Home", about: "About", classes: "Korean classes", teachers: "Our team",
  programs: "After-school", gallery: "Photo gallery", schedule: "Schedule", resources: "Learning Resources", philosophy: "Educational philosophy and values", philosophyIntro: "Sarang Korean School’s educational philosophy: Hongik Ingan, Korean Canadian identity, pride in heritage and the transmission of language, culture and community values.",
 "teacher-history": "Teaching staff history", teacherHistoryIntro: "Recognizing the classroom teachers, teaching assistants and after-school instructors who have contributed to learning at Sarang Korean School.",
 admissions: "Admissions", admissionsIntro: "Explore registration for the 2027–2028 school year, including free morning Korean classes and optional afternoon programmes.", freeMorning: "Free registration for regular morning Korean classes",
  language: "Choose a language", skipContent: "Skip to content", mainMenu: "Main menu", menu: "Open menu",
  mobileMenu: "Mobile menu", menuDescription: "School and class information", allClasses: "View all classes",
  affiliation: "School status", location: "Location", morning: "Morning Korean classes", academicYear: "School year",
 operatingHours: "School hours", weeklySunday: "Sundays", operatingHoursNote: "Morning Korean classes · Afternoon programmes", aboutIllustrationAlt: "A warm illustration of a teacher and children enjoying learning Hangul together around an open book", aboutIllustrationCaption: "AI-generated illustration of a Korean language class",
 afterschoolSchedule: "Afternoon programmes", afterschoolPeriod1: "Period 1", afterschoolPeriod2: "Period 2", afterschoolClosureNote: "During the school term, only afternoon programmes are cancelled on the first Sunday of each month. Regular morning Korean classes continue as scheduled.", afterschoolScheduleNote: "Times are subject to change when the timetable is finalized after registration closes.",
  linkedinProfile: "View LinkedIn profile", noPhoto: "No portrait available", photoOf: "Portrait", introEdition: "MONTRÉAL · KOREAN LANGUAGE SCHOOL",
  introDescription: "The home page appears when the book opens.", skipIntro: "Skip", replayIntro: "Replay the book opening",
  heroImage: "An open book with green brushstrokes, yellow leaves and Korean lettering",
  exploreClasses: "Explore our classes", whereWeMeet: "Where we meet", openGoogleMaps: "Open in Google Maps", schoolMission: "Our history and approach to learning",
  meetTeam: "Meet our school team", teamSummary: "School leadership and teachers", afternoonSummary: "Activities for a range of interests",
  registration: "2027-2028 Korean School Registration Form", registrationHelp: "Review tuition and registration steps before completing the application.", registerNow: "Register now",
  adultBadge: "Adults", courseDetails: "View class details", otherClasses: "Browse other classes",
  skills: "Core skills", goals: "Learning goals", examples: "Sample activities", leadership: "School leadership",
  instructors: "Classroom teachers", teachersPending: "Teacher profiles are coming soon.",
  galleryPending: "Photos are coming soon", gallerySoon: "We’ll share moments from Sarang Korean School here.",
  classesSummary: "Levels 0–4 and adult classes", programsSummary: "Explore the programs offered each term",
  resourcesIntro: "Explore teacher-developed Korean language and culture learning resources, including spelling, reading, interactive history and traditional games.",
  openActivity: "Open activity", openTab: "Open in a new tab", openLarge: "Open full size in a new tab", activityLanguage: "Activities are in Korean.",
 },
 fr: {
  home: "Accueil", about: "À propos", classes: "Cours de coréen", teachers: "Notre équipe",
  programs: "Activités parascolaires", gallery: "Galerie photo", schedule: "Horaire", resources: "Ressources pédagogiques", philosophy: "Philosophie et valeurs éducatives", philosophyIntro: "La philosophie de l’École de coréen Sarang : Hongik Ingan, identité canado-coréenne, fierté des origines et transmission de la langue, de la culture et des valeurs communautaires.",
 "teacher-history": "Parcours du personnel enseignant", teacherHistoryIntro: "Un hommage aux enseignants, aux aides-enseignants et aux responsables des activités parascolaires qui ont contribué à l’apprentissage à l’École de coréen Sarang.",
 admissions: "Inscription", admissionsIntro: "Renseignez-vous sur les inscriptions pour l’année scolaire 2027-2028 : cours de coréen du matin gratuits et activités parascolaires facultatives.", freeMorning: "Inscription gratuite aux cours réguliers de coréen du matin",
  language: "Choisir la langue", skipContent: "Aller au contenu", mainMenu: "Menu principal", menu: "Ouvrir le menu",
  mobileMenu: "Menu mobile", menuDescription: "Renseignements sur l’école et les cours", allClasses: "Voir tous les cours",
  affiliation: "Statut de l’école", location: "Lieu", morning: "Cours de coréen du matin", academicYear: "Année scolaire",
 operatingHours: "Heures d’ouverture", weeklySunday: "Le dimanche", operatingHoursNote: "Cours de coréen le matin · Activités parascolaires l’après-midi", aboutIllustrationAlt: "Illustration chaleureuse d’une enseignante et d’enfants apprenant le hangeul autour d’un livre ouvert", aboutIllustrationCaption: "Illustration d’un cours de coréen générée par IA",
 afterschoolSchedule: "Activités parascolaires de l’après-midi", afterschoolPeriod1: "1re période", afterschoolPeriod2: "2e période", afterschoolClosureNote: "Pendant les sessions scolaires, seules les activités parascolaires de l’après-midi sont suspendues le premier dimanche de chaque mois. Les cours réguliers de coréen du matin ont lieu comme prévu.", afterschoolScheduleNote: "L’horaire peut changer après la clôture des inscriptions, lors de sa confirmation.",
  linkedinProfile: "Voir le profil LinkedIn", noPhoto: "Aucun portrait disponible", photoOf: "Portrait", introEdition: "MONTRÉAL · ÉCOLE DE CORÉEN",
  introDescription: "La page d’accueil apparaît à l’ouverture du livre.", skipIntro: "Passer", replayIntro: "Rejouer l’ouverture du livre",
  heroImage: "Un livre ouvert avec des coups de pinceau verts, des feuilles jaunes et des caractères coréens",
  exploreClasses: "Découvrir nos cours", whereWeMeet: "Lieu des cours", openGoogleMaps: "Voir sur Google Maps", schoolMission: "Notre histoire et notre approche pédagogique",
  meetTeam: "Rencontrer l’équipe de l’école", teamSummary: "La direction et le personnel enseignant", afternoonSummary: "Des activités pour divers intérêts",
  registration: "Formulaire d’inscription 2027-2028 à l’école de coréen", registrationHelp: "Consultez les frais et les étapes d’inscription avant de remplir le formulaire.", registerNow: "S’inscrire",
  adultBadge: "Adultes", courseDetails: "Voir le détail du cours", otherClasses: "Voir les autres cours",
  skills: "Compétences essentielles", goals: "Objectifs d’apprentissage", examples: "Exemples d’activités", leadership: "Direction de l’école",
  instructors: "Personnel enseignant", teachersPending: "Les portraits du personnel enseignant seront bientôt disponibles.",
  galleryPending: "Les photos seront bientôt disponibles", gallerySoon: "Nous partagerons ici des moments vécus à l’École de coréen Sarang.",
  classesSummary: "Niveaux 0 à 4 et cours pour adultes", programsSummary: "Découvrir les activités offertes chaque session",
  resourcesIntro: "Découvrez les ressources conçues par nos enseignants pour apprendre la langue et la culture coréennes : orthographe, lecture, histoire interactive et jeux traditionnels.",
  openActivity: "Ouvrir l’activité", openTab: "Ouvrir dans un nouvel onglet", openLarge: "Agrandir dans un nouvel onglet", activityLanguage: "Les activités sont en coréen.",
 },
};
