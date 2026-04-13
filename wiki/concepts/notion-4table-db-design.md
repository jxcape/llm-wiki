---
wiki_type: concept
title: "Notion 4테이블 분리 설계 (에픽/이슈/태스크/개발태스크)"
aliases: ["notion-4table", "4테이블 분리"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "10_Projects/claude-config/docs/DB-분리-최종설계.md"
relationships:
  - target: "concepts/claude-code-notion-body-template"
    type: related_to
  - target: "entities/claude-config"
    type: derived_from
  - target: "concepts/mcp-tool-call-optimization"
    type: related_to
    note: "DB 분리 후 tool call 패턴도 DB별로 최적화 필요"
contradictions: []
---

# Notion 4테이블 분리 설계

## 한 줄 정의
> LLM이 각 단계(에픽/이슈/태스크/개발태스크)에서 필요한 응답 깊이를 다르게 가져가도록 DB를 분리.

## 핵심 내용

**설계 원칙:**
| DB | 역할 | LLM 활용 |
|----|------|---------|
| 에픽 | "왜 하는가" | 이슈 자동 분해, 리스크 크로스체크 |
| 이슈 | "무엇을 어떻게 해결하는가" | 태스크 자동 생성, 완료 조건 검증 |
| 태스크 | "지금 바로 실행하는 행동" | 진행률 집계, 블로커 감지 |
| 개발태스크 | 개발 특화 태스크 | 수용 기준 자동 검증, 완료 기록 자동화 |

**컬럼 vs 본문 판단 기준:**
- 필터/정렬/자동읽기 = **컬럼**
- 서술형/체크리스트/LLM 파싱용 = **본문**

**본문 최우선 기준**: "본문만 보고 claude-code가 작업을 수행할 수 있는가?"

## 적용 맥락
LLM 연동 태스크 관리 시스템 설계 시. 단일 DB로 에픽→개발태스크를 다 담으면 LLM이 응답 깊이를 조절하기 어려움.
