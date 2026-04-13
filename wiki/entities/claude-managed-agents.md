---
wiki_type: entity
entity_type: tool
title: "Claude Managed Agents"
aliases: ["Managed Agents", "CMA"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "00_Inbox/2026-04-08_Claude_Managed_Agents.md"
relationships:
  - target: "concepts/brain-hands-separation"
    type: uses
    note: "Brain/Hands/Session 3분리 아키텍처"
  - target: "entities/claude-code"
    type: related_to
    note: "Claude Code(로컬 CLI) vs Managed Agents(클라우드 호스팅) 포지션 차이"
contradictions: []
---

# Claude Managed Agents

## 한 줄 정의
> Anthropic이 2026-04-08 public beta 출시한 클라우드 호스팅 에이전트 인프라 서비스.

## 핵심 내용
"에이전트 인프라(샌드박싱, 세션 관리, 권한, 트레이싱)는 우리가 할 테니 너희는 UX만."

**포지션:**
| | Claude Code | Agent SDK | Managed Agents |
|--|------------|-----------|----------------|
| 비유 | 터미널 도구 | Express.js | Vercel |
| 실행 위치 | 내 맥 | 내 서버 | Anthropic 서버 |

**아키텍처 (Brain/Hands/Session):**
- **Brain**: stateless 하네스, 크래시 시 세션 로그로 복구
- **Hands**: 샌드박스 (코드 실행, 파일 편집)
- **Session**: context window 밖 내구성 저장소

**성능**: TTFT p50 60%↓, p95 90%↓ (모놀리스 → 분리 아키텍처)

## 관계
- `concepts/brain-hands-separation` 구현체
- `concepts/session-as-durable-store` 구현체
