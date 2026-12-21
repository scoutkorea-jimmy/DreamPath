# DreamPath
DreamPath_Project

## 회사 홈페이지
Node.js 22 이상과 Python 3 사용. React 18과 Babel을 브라우저에서 로드하며 별도 프론트엔드 빌드가 없습니다.
로컬 개발은 저장소 루트에서 `npx wrangler dev --local`, 오프라인 확인은 `node rules/tools/preflight.mjs --offline`로 합니다.
개발용 값만 .dev.vars에 설정하세요. 운영 데이터와 로컬 데이터는 별개입니다. 자세한 경로는 PROJECT_CONTEXT.md에서 확인합니다.
