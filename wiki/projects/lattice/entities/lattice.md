---
wiki_type: entity
entity_type: project
title: "Lattice"
aliases: ["lattice"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "10_Projects/lattice/CLAUDE.md"
  - "10_Projects/lattice/.claude/business-context.md"
relationships:
  - target: "../../entities/vc-erp-domain"
    type: uses
  - target: "../concepts/investment-pipeline"
    type: uses
  - target: "../concepts/workspace-tenant-model"
    type: uses
  - target: "../concepts/multi-layer-permissions"
    type: uses
  - target: "../../../../concepts/llm-rule-role-flip"
    type: related_to
    note: "포트폴리오 매칭 문제에서 이 패턴이 도출됨"
  - target: "../../../../concepts/parallel-layer-check"
    type: related_to
    note: "lattice cron 인시던트에서 이 패턴이 도출됨"
contradictions: []
---

# Lattice

## 한 줄 정의
> Gemmy Studio가 개발하는 VC(벤처캐피탈) 투자 관리 ERP 플랫폼.

## 핵심 내용

**기술 스택**: Next.js (App Router) + Supabase (PostgreSQL) + TypeScript

**3가지 워크스페이스:**
- `/i` 투자사 — 펀드매니저, 심사역 (펀드 운용, 투자심의, 포트폴리오 모니터링)
- `/p` 파트너 — LP (출자금 현황, 분배금 확인)
- `/s` 스타트업 — 피투자 기업 (투자심의서 제출, 분기보고)

**핵심 도메인**: 펀드 운용, 포트폴리오 관리, 투자심의, 분기보고, TIPS 프로그램

**DB 규모**: 65개 테이블, 25개 클러스터, 허브 테이블 4개
(workspaces, workspace_members, investor_startups, funds)
