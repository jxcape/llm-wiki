---
wiki_type: concept
title: "파괴적 연산 전 사전 확인"
aliases: ["destructive-op-safeguards", "write-before-read"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "10_Projects/lattice/docs/web-dev-guardrails.md"
relationships:
  - target: "rls-workspace-tenant-isolation"
    type: related_to
  - target: "service-role-api-route-prohibition"
    type: related_to
contradictions: []
---

# 파괴적 연산 전 사전 확인

## 한 줄 정의
> Write/Update/Delete 실행 전 대상 데이터를 1건 직접 찍어보고, 결과물이 원본과 분리된 경로인지 확인.

## 체크리스트

```
파괴적 연산(Write/Update/Delete) 전:
- [ ] 대상 데이터를 1건 실제로 찍어봤는가? (형태를 가정하지 말 것)
- [ ] 가공 결과물은 원본과 완전히 분리된 경로/row인가?
- [ ] upsert: true 쓸 때 — 경로가 의도치 않게 같아질 수 있는가?
```

**사고 사례 (lattice):**
- PDF 다운스케일 — `.pdf` 확장자 없는 UUID 경로에서 정규식 매치 실패 → **원본 덮어쓰기**
- GCal 연동 — `email-integration/` 하위에 calendar 코드 넣으려다 네이밍 불일치 발견

## 구현 전 추가 확인
- 기존 디렉토리/파일명/변수명이 확장된 스코프를 담을 수 있는가?
- 실서비스 코드 변경이면 — branch 파고 PR 요청했는가?

## 적용 맥락
DB upsert, 파일 저장, 스토리지 업로드 등 모든 파괴적 연산.
