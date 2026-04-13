---
wiki_type: entity
entity_type: project-domain
title: "VC ERP 도메인"
aliases: ["vc-erp", "벤처캐피탈 ERP"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "10_Projects/lattice/.claude/business-context.md"
relationships:
  - target: "lattice"
    type: related_to
  - target: "../concepts/investment-pipeline"
    type: related_to
  - target: "../concepts/workspace-tenant-model"
    type: related_to
contradictions: []
---

# VC ERP 도메인

## 한 줄 정의
> 벤처캐피탈 운용에 필요한 펀드 운용, 포트폴리오 관리, 투자심의, TIPS 프로그램을 통합 관리하는 도메인.

## 핵심 용어 사전

| 용어 | 영문 | 설명 |
|------|------|------|
| 투자사 | Investor | VC/PE 운용사. `/i` 워크스페이스 |
| LP | Limited Partner | 유한책임조합원. 펀드에 출자하는 파트너 |
| 펀드 | Fund | 투자 목적의 조합 (KVF/VF/PEF 등 8개 유형) |
| 심사역 | Investment Manager | 스타트업 투자 담당자 (sourcing/manager/supporter 등 5역할) |
| 투자심의 | Investment Evaluation | 투자 의사결정 프로세스. **2/3 찬성 승인** |
| 피칭평가 | Pitching Evaluation | 투자심의 전 초기 스크리닝 |
| 지분변동 | Share Change | 투자/분할/합병 등 주식 거래 이력 |
| 회수 | Exit | 투자금 회수 이벤트 (M&A, 세컨더리 등) |
| 분기보고 | Portfolio Report | 피투자 기업의 분기별 경영 현황 보고 |
| TIPS | Tech Incubator Program | 기술창업지원 프로그램 (5개 카테고리) |
| 출자 | Contribution | LP의 펀드 출자금 납입 |
| 분배 | Distribution | 펀드 수익의 LP 분배 |

## 핵심 관계 체인
```
workspaces → workspace_members → funds / investor_startups → 각 도메인 테이블
```
- `workspaces`: 모든 데이터의 최상위 테넌트. RLS는 workspace_id 기준
- `investor_startups`: 투자사↔스타트업 관계의 중심. 5가지 담당 역할 부여
- `funds`: 펀드 운용 중심. fund_team_members(11개 직무) + investments 연결
