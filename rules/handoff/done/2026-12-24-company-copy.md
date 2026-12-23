# HANDOFF · 회사 소개 문구와 검색용 회사 정보 수정

- **시작**: 2026-12-24 (KST)
- **지시 원문**: "반영하고 배포" (수정안: ~/Desktop/Claude_Memories/reports/claude-2026-12-24-koreadreampath-homepage-proposal.html)
- **상태**: 완료
- **버전**: v01.104.01

## 목표
- [x] 첫 화면 설명(content-store.js `storyIntro`), 하단 회사 소개(KV `brand.footer_tagline_*`), 소개 페이지(KV `about.hero.*.sub` · 화면 표시는 `about.exec.hero.body_*`) 교체. 코드 기본값도 같은 문구로 맞춤
- [x] JSON-LD 를 Organization + legalName 으로, 첫 화면 검색 설명과 llms.txt 소개 교체

## 진행
- [x] 코드 수정
- [x] 배포 → KV 2종 문구 교체 → 실서비스 확인 → 위키 2종 → 커밋·푸시

## 알게 된 사실
- KV `dp_content_v1` 에 `company` 가 없어 첫 화면은 코드 기본값, 검색 설명은 worker.js 의 대체 문구가 나간다.
- www.koreadreampath.com 은 DNS 레코드가 없다(NXDOMAIN). Cloudflare 화면에서 추가해야 하며 이 작업 범위 밖이다.
