---
wiki_type: source
title: "claude-config 프로젝트 — Harness 설정 저장소"
source_path: "10_Projects/claude-config/"
source_url: ""
created: 2026-04-13
updated: 2026-04-13
entities_extracted:
  - "entities/claude-config"
  - "concepts/notion-4table-db-design"
  - "concepts/claude-code-notion-body-template"
  - "concepts/mcp-tool-call-optimization"
---

# claude-config 프로젝트

## 원본 정보
- **경로**: 10_Projects/claude-config/
- **성격**: Gemmy Studio의 Claude Code 하네스 설정 + Notion 연동 스킬 저장소

## 핵심 요약
Claude Code와 Notion DB를 연동하는 스킬 시스템. 4개 DB (에픽/이슈/태스크/개발태스크) 분리 설계. 본문 템플릿이 claude-code의 자동화 판단 기준.

## 추출된 엔티티/개념

### Wiki-worthy 판단 기준 (cold start 수동 적용)
"이 지식이 프로젝트를 넘어 다른 컨텍스트에서도 적용 가능한가?"

| 소스 파일 | Wiki 가치 | 이유 |
|----------|----------|------|
| `docs/DB-분리-최종설계.md` | ✅ 높음 | Notion 4테이블 분리 설계 원칙이 재사용 가능 |
| `CLAUDE.md` | ✅ 중간 | Git 규칙, 작업 방식은 프로젝트 특화 |
| `docs/DB-분리-실행기록.md` | ❌ 낮음 | 실행 기록은 일회성, wiki 불필요 |
| `rules/` | ✅ 중간 | git-config, dod-policy는 글로벌 레벨에 이미 있음 |

## cold start 교훈
초기 wiki 컨텍스트 없이 판단 기준: "다른 프로젝트/사람이 이 지식을 써도 유효한가?" → Yes면 wiki worthy.
