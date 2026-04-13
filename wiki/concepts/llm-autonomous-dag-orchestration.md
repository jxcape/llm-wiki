---
wiki_type: concept
title: "LLM 자율 선택 DAG 오케스트레이션"
aliases: ["llm-dag-orchestration", "자율 파이프라인"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "10_Projects/DAIOPs_c/CLAUDE.md"
  - "10_Projects/DAIOPs_t/CLAUDE.md"
relationships:
  - target: "llm-system-boundary-design"
    type: related_to
    note: "DAG 내에서도 LLM-System 경계가 적용됨"
  - target: "question-instead-of-router"
    type: related_to
contradictions: []
---

# LLM 자율 선택 DAG 오케스트레이션

## 한 줄 정의
> 고정 순서 파이프라인이 아닌 데이터 의존성 기반으로 LLM이 다음 스킬을 선택하는 DAG 실행.

## 두 가지 변형

**변형 A — 완전 자율 (DAIOPs_c):**
- 스킬 간 이동이 자유 (DAG, 게이트 1개만)
- 필수 게이트: service-plan (비즈니스 맥락) → 나머지는 LLM 자율 선택
- 스킬 간 상태: REPL 세션 공유 (동일 run_id)

**변형 B — 기본 선형 + 회귀 (DAIOPs_t):**
- SP → EDA → Ex.Plan → Prepare → Model → Report (기본 순서)
- 어떤 스킬에서든 이전으로 회귀 가능
- 회귀 시 "왜 + 뭘" 사용자에게 보고 필수
- 스킬 간 상태: 파일 전달 (pickle/JSON)

## 설계 원칙
- **스킵 허용**: 불필요한 작업은 스킵 + 1줄 근거 기록
- **하드 게이트**: 필수 선행 스킬 없으면 진행 불가 (파일/결과 존재 확인)
- **자율 분기**: 데이터 특성에 따른 판단 (클래스 불균형 발견 → EDA 재실행)

## 적용 맥락
ML 파이프라인처럼 단계가 많지만 데이터에 따라 어떤 단계가 필요한지 다른 경우. 고정 순서보다 데이터 의존성 기반 실행이 더 효율적일 때.
