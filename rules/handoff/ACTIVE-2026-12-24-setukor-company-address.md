# HANDOFF · koreadreampath.com/setukor 를 SetuKOR 앱으로 연결

- **시작**: 2026-12-24 (KST)
- **지시 원문**: "Koreadreamapth.com/SetuKOR 로도 접속될수있게 만들고싶어" → 연결 방식 질문에 "회사 주소로 유지"
- **상태**: 코드 완료, 배포 대기
- **버전**: 배포할 때 위키 최신 번호를 확인하고 매긴다

## 목표
- [x] `/setukor` 와 하위 주소는 주소를 유지한 채 SetuKOR 앱(`setukor` Worker, 서비스 바인딩 `SETUKOR`)이 응답
- [x] `/SetuKOR` 등 대문자 주소는 `/setukor` 로 301
- [x] 기존 SetuKOR 소개 화면은 `/setukor/about` 로 이동. `/setukor/pilot` · `/setukor/overview` 는 그대로
- [x] `/setukor/admin` · `/setukor/org` 는 jimmypark.net 으로 302 (이 사이트는 외부 CDN 스크립트를 싣기 때문에 운영자·기관 화면을 같은 출처에 두지 않는다)
- [ ] **← 지금 여기**: 지미의 배포 지시 대기

## 배포 순서 (순서가 바뀌면 회사 주소에서 로그인이 403)
1. Google Cloud OAuth 클라이언트에 승인된 리디렉션 URI 추가: `https://koreadreampath.com/setukor/api/member/google/callback` (지미)
2. setukor 저장소 배포 (두 주소의 로그인·결제 허용)
3. 이 브랜치 `setukor-company-address` 를 main 에 합치고 버전을 올린 뒤 `node rules/tools/deploy.mjs`
4. 실서비스 확인: `/setukor` 그림·글꼴 200, `/SetuKOR` 301, `/setukor/about`, 로그인, 위키 2종 갱신

## 알게 된 사실
- 원본 폴더에서 `wrangler dev` 로 두 Worker 를 함께 띄우면 SetuKOR 정적 파일이 500 이다. 같은 코드를 `.wrangler` 없이 복사한 폴더에서는 200. 로컬 도구 문제로 보이나 원인은 미확정이므로 배포 직후 정적 파일을 꼭 확인한다.
- 되돌리기: 이 변경만 되돌려 배포하면 `/setukor` 는 다시 소개 화면이 된다. jimmypark.net/setukor 는 영향이 없다.
