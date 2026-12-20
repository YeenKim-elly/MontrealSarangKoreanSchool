name: Rebuild static site

on:
  push:
    branches: [main]
    paths:
      - "static/**"
      - "public/**"

permissions:
  contents: write

jobs:
  rebuild:
    if: github.actor != 'github-actions[bot]'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: pnpm/action-setup@v4
        with:
          version: 11.25.0
      - uses: actions/setup-node@v6
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm build:static
      - name: Commit generated site
        run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add docs
          git diff --cached --quiet || git commit -m "Rebuild published site"
          git push

## 유지보수와 검증

신청서는 `config/registration.json`, 주소는 `lib/school-location.json`, 영어와 불어 콘텐츠는 `static/locales/`에서 수정합니다. UI는 `components/site/`, CSS는 `app/styles/`에 있습니다. `app/globals.css`의 import 순서는 cascade를 보존합니다. `main`에 원본을 커밋하면 자동 빌드 및 검증 후 `docs/`가 갱신됩니다. `docs/`는 생성물입니다.
