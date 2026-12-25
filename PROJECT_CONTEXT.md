# KoreaDreamPath
해외 청년을 위한 Dream Path와 국내 거주 외국인을 위한 SetuKOR를 운영한다.

- **v01.105.00(2026-12-25)부터** `/` `/company` `/setukor/about` `/dream-path` `/contact` 는 `ui_kits/home/` 의 정적 화면이다(worker.js `HOME_PAGES`). 원본은 Claude_Memories/work/claude-kdp-site-20261225, 반영은 `publish.py`. 아래 줄은 그 전 구조이며 나머지 주소에만 해당한다.
- v01.103.09 소스 기준 회사 홈 /, 기존 Dream Path /dream-path, 생활 한국어 /setukor, 기관 신청 /setukor/pilot. 언어는 ?lang=ko 또는 ?lang=en, 방문자 선택, 브라우저 순서다.
- PC 및 모바일 공통 메뉴에서 더보기와 하위 6개 항목을 제외했다. 기존 URL과 푸터는 유지한다.
- 회사 소개 /company, 사업 /solutions, 기관 /institutions, 파트너십 /partnership, 문의 /inquiry. 기존 SetuKOR 개요는 /setukor/overview. Home.js의 CompanyStory가 company-story.js와 company-story.css를 연결하며 기존 신청·인증·회원·관리 화면은 공통 라우터를 사용한다.
- /admin → 홈페이지 → 회사 홈 또는 SetuKOR · 시범 운영. 미리보기 후 Save changes. 기존 dp_content_v1에 company 기본값을 병합한다. 기관 신청은 문의함의 partnership으로 저장하며 1~30명 범위는 서버에서도 검사한다.
- Cloudflare Worker + KV·D1, React 18과 Babel. 별도 빌드 없음. 기존 학위 프로그램 공개 여부와 지원 접수 설정을 유지한다. 기존 콘텐츠의 번역이 비어 있으면 영어가 보일 수 있다.
- 다음 작업은 HANDOFF.md와 rules/handoff를 확인하고 git status -sb 및 node rules/tools/preflight.mjs --offline 실행. 운영 변경은 승인 범위를 확인하고 node rules/tools/deploy.mjs만 사용한다.
