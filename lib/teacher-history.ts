// Public archive copy. Only verified records cleared for publication belong in config/teacher-history.json.
export type HistoryRole = "regular" | "assistant" | "afterschool";
export type HistoryDate = {year:number;month?:number};
export type TeacherHistoryRecord = {id:string;name:string;role:HistoryRole;status:"current"|"former";start?:HistoryDate;end?:HistoryDate;linkedin?:string};
export const historyRoles: HistoryRole[] = ["regular","assistant","afterschool"];
export const historyCopy = {
  "ko": {
    "nav": "교사 재직 이력",
    "intro": "사랑한글학교의 배움과 성장을 함께 만들어 온 정교사, 보조교사 및 방과후 교사들의 발자취를 기록합니다.",
    "heading": "함께해 온 선생님들",
    "note": "확인된 기록을 바탕으로 명단을 정리하고 있습니다. 이전 기록도 확인되는 대로 추가합니다.",
    "regular": "정교사",
    "assistant": "보조교사",
    "afterschool": "방과후 교사",
    "name": "이름",
    "period": "활동 기간",
    "profile": "프로필",
    "current": "현재 재직",
    "former": "역대 교사",
    "present": "현재",
    "unknown": "미확인",
    "empty": "기록 정리 중",
    "return": "현재 교직원 소개",
    "linkHeading": "함께 배움을 만들어 온 사람들",
    "linkText": "정교사, 보조교사, 방과후 교사들의 활동 기록을 한곳에 모아 소개합니다.",
    "linkAction": "교사 재직 이력 보기"
  },
  "en": {
    "nav": "Teaching staff history",
    "intro": "Recognizing the classroom teachers, teaching assistants and after-school instructors who have contributed to learning at Sarang Korean School.",
    "heading": "The people behind our school",
    "note": "We are compiling verified service records. Earlier records will be added as they become available.",
    "regular": "Classroom teachers",
    "assistant": "Teaching assistants",
    "afterschool": "After-school instructors",
    "name": "Name",
    "period": "Period of service",
    "profile": "Profile",
    "current": "Current staff",
    "former": "Former staff",
    "present": "Present",
    "unknown": "Unconfirmed",
    "empty": "Records being compiled",
    "return": "Meet our current team",
    "linkHeading": "The people who have shaped our school",
    "linkText": "Explore the service records of classroom teachers, teaching assistants and after-school instructors.",
    "linkAction": "View teaching staff history"
  },
  "fr": {
    "nav": "Parcours du personnel enseignant",
    "intro": "Un hommage aux enseignants, aux aides-enseignants et aux responsables des activités parascolaires qui ont contribué à l’apprentissage à l’École de coréen Sarang.",
    "heading": "Les personnes qui ont fait vivre notre école",
    "note": "Nous rassemblons les périodes d’activité vérifiées. Les renseignements plus anciens seront ajoutés au fur et à mesure de leur confirmation.",
    "regular": "Personnel enseignant",
    "assistant": "Aides-enseignants",
    "afterschool": "Responsables des activités parascolaires",
    "name": "Nom",
    "period": "Période d’activité",
    "profile": "Profil",
    "current": "Personnel actuel",
    "former": "Ancien personnel",
    "present": "Aujourd’hui",
    "unknown": "Non confirmé",
    "empty": "Archives en préparation",
    "return": "Découvrir l’équipe actuelle",
    "linkHeading": "Les personnes qui ont façonné notre école",
    "linkText": "Découvrez les parcours du personnel enseignant, des aides-enseignants et des responsables des activités parascolaires.",
    "linkAction": "Voir les parcours du personnel"
  }
};
