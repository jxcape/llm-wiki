---
wiki_type: source
title: "Claude Managed Agents 출시 + Brain/Hands 아키텍처"
source_path: "00_Inbox/2026-04-08_Claude_Managed_Agents.md"
source_url: "https://www.anthropic.com/engineering/managed-agents"
created: 2026-04-13
updated: 2026-04-13
entities_extracted:
  - "entities/claude-managed-agents"
  - "concepts/brain-hands-separation"
  - "concepts/session-as-durable-store"
---

# Claude Managed Agents

## 원본 정보
- **경로**: 00_Inbox/2026-04-08_Claude_Managed_Agents.md
- **작성일**: 2026-04-09 (공개일 2026-04-08)

## 핵심 요약
Anthropic의 클라우드 호스팅 에이전트 인프라. "에이전트 인프라는 우리가 할 테니 너희는 UX만". Brain(하네스)/Hands(샌드박스)/Session(로그) 3분리 아키텍처. TTFT p50 60% 감소.

## 추출된 엔티티/개념
- `entities/claude-managed-agents` — Anthropic 호스팅 에이전트 서비스
- `concepts/brain-hands-separation` — Brain(stateless 하네스) / Hands(샌드박스) / Session(내구성 로그) 분리
- `concepts/session-as-durable-store` — context window 밖 내구성 저장소로서의 세션

## 주요 인용
> "OS가 하드웨어를 추상화한 것처럼, 에이전트 컴포넌트를 가상화."

> 포지션: Claude Code(터미널 도구) vs Agent SDK(Express.js) vs Managed Agents(Vercel)
