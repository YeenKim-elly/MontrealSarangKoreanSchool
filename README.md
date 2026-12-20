# 몬트리올 사랑한글학교

GitHub Pages용 정적 웹사이트입니다. 게시할 파일은 `docs/`에 준비되어 있습니다.

게시 방법과 수정 안내: [deployment/GITHUB.md](deployment/GITHUB.md)

기존 Sites 웹사이트와 도메인은 변경하지 않습니다. 정적 버전은 `static/content.json`의 내용을 사용하며 운영자 서버 기능은 제공하지 않습니다.

빌드: `npm run build:static`

## 소스 구조

- `components/site/layout/`: 헤더, 언어 선택, 푸터, 운영자 편집 화면
- `components/site/pages/`: 페이지별 UI
- `components/site/shared/`: 공통 위치 안내, 등록 버튼, 편집 필드
- `hooks/use-site-editor.tsx`: 운영자 상태와 저장 기능
- `app/styles/`: CSS 모듈 (globals.css의 import 순서 유지)
- `static/content.json`, `static/locales/`: 한국어 기본 콘텐츠와 영어·불어 번역
- `config/registration.json`: 공통 신청서 링크
- `lib/school-location.json`: 공식 주소와 Google Maps 링크
- `docs/`: 자동 생성된 42개 다국어 HTML 페이지. 직접 수정하지 않습니다.

검증: `node scripts/verify-static.mjs docs`. `refactor/**` 브랜치에서는 기존 배포본과 SSR 결과를 비교합니다. 원본 UI·문구를 바꾸는 별도 작업은 일반 브랜치에서 진행합니다.
