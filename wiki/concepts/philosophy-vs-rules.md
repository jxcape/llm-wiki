---
wiki_type: concept
title: "철학은 규칙이 아니다"
aliases: ["philosophy-not-rules", "원칙→규칙 변환"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "40_Patterns/2026-04-06_철학은_규칙이_아니다.md"
relationships:
  - target: "concepts/three-layers-crystallization"
    type: related_to
  - target: "entities/karpathy-coding-principles"
    type: applies_to
    note: "4원칙도 추상 철학이 아니라 구체 규칙으로 구현되어야 함"
contradictions: []
---

# 철학은 규칙이 아니다

## 한 줄 정의
> 철학을 행동으로 바꿀 수 없으면 시스템에 넣어도 무의미하다. 구체적 규칙 한 줄이 원칙 열 줄보다 낫다.

## 핵심 내용

**Before**: 좋은 철학(eval-first, minimal & hackable)을 CLAUDE.md에 적으면 AI가 그렇게 사고할 거라 기대.

**Blind Spot**: AI는 매 세션 백지. 추상 원칙은 구체 상황에서 연결이 안 됨.

**After**:
- "eval을 중심으로 사고하라" (X)
- "모든 [auto] DoD에 검증 실행 커맨드가 있어야 한다" (O)

**자기 체크**: "지금 적으려는 게 원칙인가, 규칙인가? → AI가 이걸 읽고 구체적으로 뭘 다르게 하는가?"

## 적용 맥락
CLAUDE.md, rules/, 시스템 프롬프트에 새 내용을 추가할 때마다.
