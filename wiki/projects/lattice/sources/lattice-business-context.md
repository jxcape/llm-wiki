---
wiki_type: source
title: "Lattice Business Context"
source_path: "10_Projects/lattice/.claude/business-context.md"
source_url: ""
created: 2026-04-13
updated: 2026-04-13
entities_extracted:
  - "projects/lattice/entities/lattice"
  - "projects/lattice/entities/vc-erp-domain"
  - "projects/lattice/concepts/investment-pipeline"
  - "projects/lattice/concepts/workspace-tenant-model"
  - "projects/lattice/concepts/multi-layer-permissions"
---

# Lattice Business Context

## 원본 정보
- **경로**: 10_Projects/lattice/.claude/business-context.md
- **동기화 시각**: 2026-03-11 (scaffold 상태)

## 핵심 요약
VC 투자 관리 ERP. 65개 테이블, 25개 클러스터. workspaces가 최상위 테넌트.
허브 테이블 4개: workspaces(47), workspace_members(30), investor_startups(18), funds(11).

## 추출된 엔티티/개념
- `entities/lattice` — 프로젝트 엔티티
- `entities/vc-erp-domain` — VC ERP 도메인 모델 + 용어 사전
- `concepts/investment-pipeline` — 피칭→투자심의→투자→지분→회수
- `concepts/workspace-tenant-model` — workspace_id 기준 테넌트 격리
- `concepts/multi-layer-permissions` — 4계층 권한 구조
