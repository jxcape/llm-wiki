---
wiki_type: entity
entity_type: project
title: "Tale (AI 비디오 생성 파이프라인)"
aliases: ["tale"]
created: 2026-04-13
updated: 2026-04-13
sources:
  - "10_Projects/tale/CLAUDE.md"
  - "10_Projects/tale/README.md"
relationships:
  - target: "concepts/multi-stage-prompt-pipeline"
    type: uses
contradictions: []
---

# Tale

## 한 줄 정의
> 텍스트 → 전문 촬영 기법 적용 고품질 AI 비디오 자동 생성 B2B 도구.

## 3-Layer 생성 파이프라인
```
Story
  → L1 Scene Architect  (스토리 → 씬 분할, 6~8개 Shot)
  → L2 Shot Composer    (씬 → 샷 구성, 대사+이미지+카메라)
  → L3 Prompt Builder   (샷 + Cinematography KB → 최종 프롬프트)
  → Video API
```

## 핵심 요소
- **6축 카메라**: horizontal, vertical, pan, tilt, roll, zoom (-10~+10)
- **Knowledge DB**: 촬영 기법 YAML → Normalized MD → L3 주입
- **IP 보호**: Private VPC, GPU 노드 격리, 프롬프트 로깅 격리 (Level 1~4)
