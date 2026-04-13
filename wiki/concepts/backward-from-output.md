---
wiki_type: concept
title: "결과물에서 역산하기"
aliases: ["backward-from-output", "결과물 역산"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "40_Patterns/2026-04-10_결과물에서_역산하기.md"
relationships:
  - target: "concepts/digging-without-problem-definition"
    type: related_to
  - target: "concepts/llm-conversation-trajectory"
    type: related_to
    note: "턴1에서 목표+제약을 던지는 것 = 결과물 형태 먼저 확인"
contradictions: []
---

# 결과물에서 역산하기

## 한 줄 정의
> "이걸 어떻게 쪼갤까?"보다 "결과물이 어떤 형태면 되나요?"가 먼저. 구조는 결과물에서 역산.

## 핵심 내용

**Before**: 업무 받으면 구조(에픽→이슈→태스크) 먼저 잡고, 전부 이해 후 구성.

**Blind Spot**: "전부 이해한 뒤 구성"이 태스크 구조에 반영되면, 필터링 없이 깊이 파는 시간이 구조적으로 보장됨.

**After 3원칙:**
1. 구조보다 결과물 형태 먼저 확인
2. 리스트업 → 필터 → 선택 → 깊이 (전부 이해 후 구성 금지)
3. 완료 조건 해상도 점검: "두 사람이 이걸 읽고 같은 형태의 결과물을 만들까?"

**예시**: "오픈소스 조사해줘"
- Before: 에픽/이슈 구조 → 리스트업 → 이해 → 매핑 (50턴)
- After: "결과물이 어떤 형태면 되나요?" → "awesome 레포처럼 테이블로" → 그 테이블 채우는 데만 쪼갬
