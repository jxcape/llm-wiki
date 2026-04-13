---
wiki_type: entity
entity_type: framework
title: "LLM Wiki"
aliases: ["llm wiki", "wiki system"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - ".omc/specs/deep-interview-llm-wiki-harness.md"
relationships:
  - target: "entities/harness-2x2"
    type: related_to
    note: "Wiki는 하네스-독립 자산, Harness 2x2는 별도 운영 레이어"
  - target: "entities/karpathy-coding-principles"
    type: derived_from
    note: "Karpathy LLM Wiki gist 패턴 기반"
  - target: "concepts/three-layers-crystallization"
    type: related_to
    note: "Wiki = 결정 층 자산"
contradictions: []
---

# LLM Wiki

## 한 줄 정의
> 어떤 하네스가 오든 계속 축적되는 하네스-독립 지식 자산. RAG와 달리 점진적으로 구축·유지관리되며 복리로 축적된다.

## 핵심 내용

**원칙:**
- 원본 소스 불변 (raw = 읽기 전용)
- 복리 축적: 새 소스 유입 시 기존 페이지 업데이트 + 모순 표시
- 타입화된 관계: uses, depends_on, contradicts, supersedes, amplifies, bridges
- 하네스 독립: Harness 2x2와 분리

**구조:**
```
wiki/
  entities/   ← 주요 엔티티
  concepts/   ← 아이디어, 방법론
  sources/    ← 소스 요약
  index.md    ← 전체 인덱스
```

**RAG와의 차이:**
- RAG: 매번 소스에서 새로 검색
- LLM Wiki: 점진적 축적, LLM이 기존 wiki를 참조해 새 소스 판단

## 소스
Karpathy LLM Wiki gist (한국어 번역): unclejobs-ai/7af4a9e3446751b8e2c3bc66d23fa0ac
