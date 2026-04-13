---
wiki_type: concept
title: "결정화의 세 층: 결정 / 하네스 / 액션"
aliases: ["three-layers", "결정-하네스-액션"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "40_Patterns/2026-04-07_결정화의_세_층.md"
relationships:
  - target: "concepts/philosophy-vs-rules"
    type: related_to
    note: "철학(결정 층)을 하네스 층으로 구체화해야 한다는 점에서 연결"
  - target: "concepts/probabilistic-vs-deterministic-harness"
    type: related_to
  - target: "entities/llm-wiki"
    type: related_to
    note: "LLM Wiki는 결정 층, Harness 2x2는 하네스 층"
contradictions: []
---

# 결정화의 세 층

## 한 줄 정의
> What(결정) / When·How(하네스) / Action(LLM 해석) — 세 층 중 하나라도 빠지면 시스템이 일관되게 동작하지 않는다.

## 핵심 내용

**Before**: 문서(결정)를 잘 쓰면 LLM이 알아서 따를 거라 기대. 하네스는 "설정/편의"로만 봄.

**Blind Spot**: 결정과 액션 사이에 "언제 뭘 참고하라"는 연결 레이어가 필요함을 안 봄.

**세 층 체크:**
1. "이 결정을 문서로 썼는가?" (결정 층)
2. "LLM이 이 문서를 언제 읽는지 정의했는가?" (하네스 층)
3. "그 외에 매번 달라지는 판단만 LLM에게 남겼는가?" (액션 층)

## 적용 맥락
LLM 기반 시스템 설계 시, 또는 "문서를 잘 썼는데 LLM이 안 따른다"는 문제가 반복될 때.
