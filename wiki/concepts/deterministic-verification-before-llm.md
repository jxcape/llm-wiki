---
wiki_type: concept
title: "확정적 검증 후 LLM 판단 (SAST→LLM 패턴)"
aliases: ["deterministic-first", "확정 범위 고정"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "00_Inbox/2026-04-08_LLM_자율운영_아키텍처.md"
relationships:
  - target: "concepts/escalation-boundary"
    type: related_to
  - target: "concepts/probabilistic-vs-deterministic-harness"
    type: related_to
    note: "시스템 하네스(확정)로 범위를 잡고 프롬프트 하네스(확률)가 그 안에서 판단"
  - target: "entities/claude-managed-agents"
    type: related_to
contradictions: []
---

# 확정적 검증 후 LLM 판단

## 한 줄 정의
> 확정적 도구(빌드/테스트/SAST)로 범위를 먼저 고정하고, LLM이 그 안에서만 판단하게 하는 패턴.

## 핵심 내용

```
Semgrep (확정) → 모든 Source→Sink 경로 수집 (누락 0)
     ↓
Discovery Agent (LLM) → 취약 가능 경로 필터링
     ↓
Analysis Agent (LLM) → 정밀 분석
```

**분기점**: "기계가 '틀렸다'고 알려줄 수 있으면 LLM이 고칠 수 있다."

**자율 운영 범위를 결정하는 것**: LLM 성능이 아니라 확정적 시그널의 수.

| 확정 수단 | 탐지 대상 | LLM 역할 |
|----------|----------|---------|
| 빌드 성공/실패 | 컴파일 에러 | 에러 메시지 읽고 원인 파악 → 수정 |
| 테스트 통과/실패 | 기능 회귀 | 실패 로그 분석 → 코드 수정 |
| SAST | 보안 취약점 경로 | 경로별 위험도 판단 |

## 적용 맥락
새 자동화 파이프라인 설계 시: "이 영역에서 기계가 틀렸다고 말할 수 있는가?" → Yes면 LLM 루프 연결 가능.
