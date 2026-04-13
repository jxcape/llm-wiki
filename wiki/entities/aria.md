---
wiki_type: entity
entity_type: project
title: "ARIA (Claude Telegram Bridge)"
aliases: ["aria"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "10_Projects/aria/README.md"
relationships:
  - target: "concepts/platform-adapter-protocol"
    type: uses
contradictions: []
---

# ARIA

## 한 줄 정의
> Telegram/Discord를 통해 Claude Code CLI 세션을 원격으로 이어가는 멀티플랫폼 봇 브릿지.

## 핵심 구조
- **PlatformAdapter Protocol**: `core/protocols.py` — Telegram/Discord/Messenger 교체 가능
- **세션 바인딩**: `.bridge/bindings.json` (DM vs 그룹 다른 응답 규칙)
- **훅 IPC**: `/tmp/claude-telegram-hooks/` JSON 파일로 hook ↔ 봇 통신
- **파일 전송**: `MEDIA:` 토큰으로 Claude → Telegram 파일 전송
- **권한 레이어**: read-only | file modification | bash (도구별 승인 범위 분리)

## 제약 (비대화형 모드 `-p`)
- 프롬프트 → 응답 → 종료 (한 번에 하나)
- 스트리밍 불가
- 세션 상태 유지 별도 구현 필요
