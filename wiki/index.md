# LLM Wiki Index

하네스-독립 지식 자산. 스키마: `_schema.md`  
최종 갱신: 2026-04-13

---

## Entities (범용)

| 파일 | entity_type | 한 줄 정의 |
|------|-------------|-----------|
| [karpathy-coding-principles](entities/karpathy-coding-principles.md) | principle | LLM 코딩 함정을 4원칙으로 정리 |
| [claude-managed-agents](entities/claude-managed-agents.md) | tool | Anthropic 클라우드 호스팅 에이전트 인프라 |
| [claude-config](entities/claude-config.md) | project | Claude Code 하네스 + Notion 연동 스킬 저장소 |
| [llm-wiki](entities/llm-wiki.md) | framework | 하네스-독립 지식 자산. 복리 축적 |
| [harness-2x2](entities/harness-2x2.md) | framework | Static/Dynamic × Global/Local 하네스 운영 레이어 |
| [daiops-langgraph](entities/daiops-langgraph.md) | project | LangGraph ML 파이프라인 자동화 (Intent→Experiment) |
| [atomos](entities/atomos.md) | project | LightGCN 기반 SNS 경품 추천 + AWS Glue 배치 |
| [hwp-embedding](entities/hwp-embedding.md) | project | HWP→Triple→pgvector RAG 시스템 |
| [aria](entities/aria.md) | project | Claude Code CLI Telegram/Discord 원격 브릿지 |
| [tale](entities/tale.md) | project | 텍스트→AI 비디오 3-Layer 생성 파이프라인 |

---

## Concepts (범용)

### 에이전트 / 오케스트레이션
| 파일 | 한 줄 정의 |
|------|-----------|
| [llm-system-boundary-design](concepts/llm-system-boundary-design.md) | LLM=Action 제안, System=Outcome 확정, Guardrail=제약 감지 |
| [test-as-spec](concepts/test-as-spec.md) | 테스트가 동작 명세. 별도 설계 문서 불필요 |
| [llm-autonomous-dag-orchestration](concepts/llm-autonomous-dag-orchestration.md) | 고정 순서가 아닌 데이터 의존성 기반 LLM 자율 스킬 선택 |
| [llm-router-query-classification](concepts/llm-router-query-classification.md) | 자연어 쿼리 → LLM 라우터 → 5가지 핸들러 분기 |
| [brain-hands-separation](concepts/brain-hands-separation.md) | Brain(하네스)/Hands(샌드박스)/Session(내구성 로그) 분리 |
| [platform-adapter-protocol](concepts/platform-adapter-protocol.md) | Protocol 기반 플랫폼 추상화 (Telegram/Discord 교체 가능) |

### 하네스 / 설계 원칙
| 파일 | 한 줄 정의 |
|------|-----------|
| [three-layers-crystallization](concepts/three-layers-crystallization.md) | 결정/하네스/액션 세 층 |
| [philosophy-vs-rules](concepts/philosophy-vs-rules.md) | 철학은 구체 규칙으로 변환되어야 효과가 있다 |
| [probabilistic-vs-deterministic-harness](concepts/probabilistic-vs-deterministic-harness.md) | 프롬프트 하네스=확률, 시스템 하네스=확정 |
| [config-yaml-single-source-of-truth](concepts/config-yaml-single-source-of-truth.md) | 경로/파라미터 하드코딩 금지, config.yaml 단일 관리 |

### 검색 / RAG
| 파일 | 한 줄 정의 |
|------|-----------|
| [deterministic-verification-before-llm](concepts/deterministic-verification-before-llm.md) | 확정 도구로 범위 고정 후 LLM 판단 |
| [hierarchical-context-injection](concepts/hierarchical-context-injection.md) | 청크 상단에 상위 헤더 경로 주입 → 단독으로도 구조 이해 가능 |
| [mcp-tool-call-optimization](concepts/mcp-tool-call-optimization.md) | CLAUDE.md 코드표+쿼리 패턴으로 tool call 3회→1회 |

### 데이터 / 인프라
| 파일 | 한 줄 정의 |
|------|-----------|
| [shadow-table-atomic-swap](concepts/shadow-table-atomic-swap.md) | Shadow 테이블 적재 후 Atomic 이름 교체 → 무중단 전체 교체 |
| [batch-first-caching-architecture](concepts/batch-first-caching-architecture.md) | 실시간 대신 배치 계산 + Redis 캐시 서빙, API 서버 불필요 |
| [cold-start-tiered-fallback](concepts/cold-start-tiered-fallback.md) | Survey → 세그먼트 → 인기순 3단계 fallback |
| [parallel-layer-check](concepts/parallel-layer-check.md) | 외부 병렬화만 보면 내부 직렬 await를 놓친다 ← lattice |

### 보안 / 안정성
| 파일 | 한 줄 정의 |
|------|-----------|
| [rls-workspace-tenant-isolation](concepts/rls-workspace-tenant-isolation.md) | multi-tenant RLS는 user_id 단독 금지, tenant_id 기준 |
| [service-role-api-route-prohibition](concepts/service-role-api-route-prohibition.md) | service_role은 API Route 금지 — RLS 완전 우회됨 |
| [destructive-operation-safeguards](concepts/destructive-operation-safeguards.md) | Write/Update/Delete 전 대상 데이터 1건 직접 확인 |

### 디버깅 / 문제 해결
| 파일 | 한 줄 정의 |
|------|-----------|
| [fe-be-calculation-mismatch-debug](concepts/fe-be-calculation-mismatch-debug.md) | FE/BE 숫자 불일치 → UI 매칭 말고 계산 함수 자체 비교 |

### 사고 / 작업 패턴
| 파일 | 한 줄 정의 |
|------|-----------|
| [abstraction-as-boundary](concepts/abstraction-as-boundary.md) | 추상화 = 불필요한 것 쳐내고 본질만 남기는 메타 스킬 |
| [llm-conversation-trajectory](concepts/llm-conversation-trajectory.md) | LLM 출력 퀄리티는 질문 순서(궤적)가 결정 |
| [question-instead-of-router](concepts/question-instead-of-router.md) | 분류/라우터 대신 깊이를 조절하는 질문 하나 |
| [backward-from-output](concepts/backward-from-output.md) | "어떻게 쪼갤까"보다 "결과물 형태가 뭔가"가 먼저 |
| [digging-without-problem-definition](concepts/digging-without-problem-definition.md) | 완료 조건 없는 세션은 제자리 |
| [llm-rule-role-flip](concepts/llm-rule-role-flip.md) | LLM은 이해, 룰은 매칭 ← lattice 도출 |
| [tool-use-vs-cognitive-outsourcing](concepts/tool-use-vs-cognitive-outsourcing.md) | AI 도구 사용 vs 사고 자체 위임 |

### 기타
| 파일 | 한 줄 정의 |
|------|-----------|
| [notion-4table-db-design](concepts/notion-4table-db-design.md) | 에픽/이슈/태스크/개발태스크 DB 분리로 LLM 응답 깊이 조절 |
| [claude-code-notion-body-template](concepts/claude-code-notion-body-template.md) | 섹션 고정+체크리스트 DoD |
| [domain-e2e-automation-layer](concepts/domain-e2e-automation-layer.md) | YAML→Playwright 변환 엔진으로 E2E 자동화 역할 분리 |

---

## Sources (범용)

| 파일 | 원본 경로 |
|------|----------|
| [karpathy-llm-coding-principles](sources/karpathy-llm-coding-principles.md) | 00_Inbox/2026-04-09_Karpathy_LLM코딩_4원칙.md |
| [claude-managed-agents](sources/claude-managed-agents.md) | 00_Inbox/2026-04-08_Claude_Managed_Agents.md |
| [llm-autonomous-ops-architecture](sources/llm-autonomous-ops-architecture.md) | 00_Inbox/2026-04-08_LLM_자율운영_아키텍처.md |
| [machines-fine-worried-about-us](sources/machines-fine-worried-about-us.md) | 00_Inbox/2026-04-07_the_machines_are_fine_worried_about_us.md |
| [claude-config-project](sources/claude-config-project.md) | 10_Projects/claude-config/ |

---

## Projects

### lattice
| 파일 | 유형 | 한 줄 정의 |
|------|------|-----------|
| [entities/lattice](projects/lattice/entities/lattice.md) | entity | VC 투자 관리 ERP 플랫폼 |
| [entities/vc-erp-domain](projects/lattice/entities/vc-erp-domain.md) | entity | VC ERP 도메인 모델 + 용어 사전 |
| [concepts/investment-pipeline](projects/lattice/concepts/investment-pipeline.md) | concept | 피칭평가→투자심의→투자실행→지분변동→회수 |
| [concepts/workspace-tenant-model](projects/lattice/concepts/workspace-tenant-model.md) | concept | workspace_id 기준 테넌트 격리 |
| [concepts/multi-layer-permissions](projects/lattice/concepts/multi-layer-permissions.md) | concept | 4계층 권한 구조 |
| [concepts/browser-audio-capture-limits](projects/lattice/concepts/browser-audio-capture-limits.md) | concept | 브라우저 스피커 직접 접근 불가 |
| [concepts/stt-pipeline-design](projects/lattice/concepts/stt-pipeline-design.md) | concept | 실시간 전사 vs 파일 기반 STT trade-off |
| [sources/lattice-business-context](projects/lattice/sources/lattice-business-context.md) | source | business-context.md 요약 |
| [sources/lattice-stt-research](projects/lattice/sources/lattice-stt-research.md) | source | STT 리서치 + 실험 결과 요약 |
