---
wiki_type: entity
entity_type: project
title: "claude-config"
aliases: ["클로드 설정 프로젝트"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "10_Projects/claude-config/CLAUDE.md"
  - "10_Projects/claude-config/docs/DB-분리-최종설계.md"
relationships:
  - target: "entities/karpathy-coding-principles"
    type: applies_to
    note: "CLAUDE.md Hard Stops가 Karpathy 4원칙을 구체화"
  - target: "concepts/notion-4table-db-design"
    type: uses
  - target: "concepts/mcp-tool-call-optimization"
    type: uses
    note: "CLAUDE.md에 Notion DB 코드표 + 쿼리 패턴 내장"
  - target: "entities/llm-wiki"
    type: related_to
    note: "LLM Wiki cold start 첫 실험 대상"
contradictions: []
---

# claude-config

## 한 줄 정의
> Gemmy Studio의 Claude Code 하네스 설정 + Notion 연동 스킬 저장소.

## 핵심 내용

**구조:**
- `CLAUDE.md` — 글로벌 하네스 (언어, Git 규칙, 작업 방식)
- `rules/` — 글로벌 규칙 파일들
- `skills/` — Claude Code 스킬 (notion-epic, notion-issue, notion-task 등)
- `docs/` — 설계 문서 (DB 분리 설계, 실행 기록)
- `hooks/` — git hooks (민감 정보 검사)
- `api/` — Slack/cron 연동 API

**핵심 설계:**
- Notion 4테이블 분리 (에픽→이슈→태스크→개발태스크)
- 본문 템플릿 = claude-code 자동화 판단 기준
- MCP tool call 최소화 (코드표 + 쿼리 패턴 CLAUDE.md 내장)

## 관계
- Karpathy 4원칙이 Hard Stops(`files_changed >= 4`, `new_file_created`, `ambiguous_request`)로 구체화됨
