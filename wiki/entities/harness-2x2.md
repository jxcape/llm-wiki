---
wiki_type: entity
entity_type: framework
title: "Harness 2x2 (Static/Dynamic × Global/Local)"
aliases: ["harness-2x2", "하네스 2x2"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - ".omc/specs/deep-interview-llm-wiki-harness.md"
relationships:
  - target: "entities/llm-wiki"
    type: related_to
    note: "Wiki는 하네스-독립 자산, 2x2는 Wiki에서 추출/적용하는 운영 레이어"
  - target: "concepts/probabilistic-vs-deterministic-harness"
    type: related_to
    note: "Static ≈ 확정 하네스, Dynamic ≈ 자가개선형 확률 하네스"
  - target: "concepts/three-layers-crystallization"
    type: related_to
contradictions: []
---

# Harness 2x2

## 한 줄 정의
> Static/Dynamic × Global/Local 4사분면으로 하네스를 분류하는 운영 레이어.

## 핵심 내용

```
                │ Global         │ Local
────────────────┼────────────────┼──────────────
Static          │ 행동 원칙       │ 프로젝트룰
                │ (CLAUDE.md)    │ (rules/)
────────────────┼────────────────┼──────────────
Dynamic         │ 글로벌 패턴    │ 도메인 지식
                │ (메모리)       │ (프로젝트 Wiki)
```

**역할 기준:**
- **Static**: LLM의 행동을 제약하는 것 (규칙, 프로토콜, 원칙)
- **Dynamic**: LLM의 지식을 확장하는 것 (메모리 + 스킬/에이전트/훅 브릿지)
- **Dynamic → Static 침범 금지**: 증폭(amplify)만 가능, 대체(replace) 불가

## 관계
- `entities/llm-wiki`는 Harness와 독립적으로 축적됨
- 실현체: `~/.claude/CLAUDE.md`(Global Static), `~/.claude/rules/`(Global Static), `~/.claude/projects/*/memory/`(Local Dynamic)
