---
wiki_type: concept
title: "라우터 대신 질문"
aliases: ["question-over-router", "분류 대신 질문"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "40_Patterns/2026-04-06_라우터_대신_질문.md"
relationships:
  - target: "concepts/llm-rule-role-flip"
    type: related_to
  - target: "concepts/abstraction-as-boundary"
    type: related_to
    note: "닫힌 질문 하나가 라우터를 대신함"
contradictions: []
---

# 라우터 대신 질문

## 한 줄 정의
> 분류/라우터를 설계하는 대신, 깊이를 알아서 조절하는 질문 하나를 던져라.

## 핵심 내용

**Before**: 문제가 보이면 유형 분류(A/B/C) 후 유형별 템플릿/라우터 설계.

**Blind Spot**: 구조화 충동 — 경계가 모호한 케이스가 항상 있고, 라우터 자체의 복잡도가 새 문제를 만든다.

**After**: "이 DoD를 통과시키려면 뭘 실행해야 해?"
- 답이 `pnpm build`면 끝
- 답이 "테스트셋이 필요한데..."면 자연스럽게 깊어짐

→ 라우터 없이 질문의 답변 복잡도가 곧 이슈의 복잡도.

**자기 체크**: "지금 유형/분류/라우터를 만들려고 하고 있나? → 질문 하나로 대체할 수 있는가?"
