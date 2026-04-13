---
wiki_type: concept
title: "도메인 분리 E2E 자동화 레이어"
aliases: ["domain-e2e-layer", "yaml-to-playwright"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "40_Patterns/2026-04-08_도메인분리_E2E_자동화_레이어.md"
relationships:
  - target: "concepts/deterministic-verification-before-llm"
    type: related_to
    note: "E2E 시나리오가 확정적 검증 수단 역할"
  - target: "entities/claude-config"
    type: related_to
    note: "claude-config의 Claude Code 스킬(/e2e) 설계 패턴과 연결"
contradictions: []
---

# 도메인 분리 E2E 자동화 레이어

## 한 줄 정의
> AI 엔지니어가 YAML→Playwright 변환 엔진을 한 번 만들면, 도메인 개발자는 YAML 시나리오만 작성하면 된다.

## 핵심 내용

**핵심 인사이트**: 도메인 전문가가 되지 않아도 가치를 만들 수 있는 포지션 — "도메인 개발자의 한 줄짜리 의도를 실행 가능한 검증으로 바꾸는 인프라"

**기계가 틀렸다고 말할 수 있는 것 → 자동화 가능:**
| 자동화 가능 | 불가 |
|-----------|------|
| 데이터 누락/불일치 | UX/설계 판단 |
| 상태 전이 버그 | "기대와 다름" (에러 없음) |
| 키/ID 충돌 | 엣지케이스 비즈니스 로직 |

**3레이어 설계:**
1. 도메인 개발자가 쓰는 YAML (시나리오)
2. 셀렉터 매핑 (자동 생성 + 수동 보정)
3. Claude Code 스킬로 실행 (`/e2e generate/run/fix`)

## 적용 맥락
ERP/복잡한 비즈니스 로직의 E2E 테스트 자동화 설계 시.
