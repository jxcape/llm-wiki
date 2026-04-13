# LLM Wiki Schema

하네스-독립 지식 자산. 어떤 하네스가 오든 계속 축적된다.

## 원칙

- **원본 소스 불변**: raw 소스는 읽기 전용. wiki는 별도 파생물.
- **복리 축적**: 새 소스 유입 시 기존 페이지 업데이트 + 모순 표시.
- **타입화된 관계**: 모든 관계는 명시적 타입 보유.
- **하네스 독립**: Harness 2x2와 분리. 어느 프로젝트에서든 참조 가능.

## 디렉토리 구조

```
wiki/
  _schema.md          ← 이 파일 (스키마 정의)
  _templates/
    entity.md         ← 엔티티 페이지 템플릿
    concept.md        ← 개념 페이지 템플릿
    source.md         ← 소스 요약 템플릿
  entities/           ← 주요 엔티티 (도구, 원칙, 패턴, 사람)
  concepts/           ← 아이디어, 주제, 프레임워크
  sources/            ← 소스별 요약 페이지
  index.md            ← 전체 인덱스 (자동 갱신)
```

## Page Types

| type | 설명 | 위치 |
|------|------|------|
| `entity` | 고유 이름을 가진 대상 (도구, 프로젝트, 사람, 원칙) | `entities/` |
| `concept` | 아이디어, 방법론, 패턴 | `concepts/` |
| `source` | 소스 문서 요약 | `sources/` |

## Entity Types

| entity_type | 예시 |
|-------------|------|
| `tool` | Claude Code, OMC, Obsidian |
| `project` | claude-config, lattice, gemmy |
| `person` | Karpathy, Andrej |
| `principle` | Simplicity First, Surgical Changes |
| `pattern` | LLM+룰 역할 뒤집기, 결정화의 세 층 |
| `framework` | Harness 2x2, DMAIC |
| `problem` | Cold Start Problem, Context Fragmentation |

## YAML Frontmatter Schema

### entity / concept 페이지
```yaml
---
wiki_type: entity | concept
entity_type: tool | project | person | principle | pattern | framework | problem  # entity만
title: "엔티티/개념 이름"
aliases: []           # 별칭 목록
created: YYYY-MM-DD
updated: YYYY-MM-DD
sources:              # 이 페이지를 생성/갱신한 소스
  - "00_Inbox/2026-04-09_Karpathy_LLM코딩_4원칙.md"
relationships:
  - target: "다른-엔티티-파일명"  # kebab-case, 확장자 제외
    type: uses | depends_on | contradicts | supersedes | applies_to | derived_from | amplifies | bridges | related_to
    note: "선택적 설명"
contradictions: []    # 모순 발견 시 기록
---
```

### source 페이지
```yaml
---
wiki_type: source
title: "소스 제목"
source_path: "00_Inbox/파일명.md"  # 원본 경로
source_url: ""         # 외부 URL (있을 경우)
created: YYYY-MM-DD
updated: YYYY-MM-DD
entities_extracted:    # 이 소스에서 추출된 엔티티/개념
  - "entities/파일명"
  - "concepts/파일명"
---
```

## Relationship Types

| type | 의미 | 예시 |
|------|------|------|
| `uses` | A가 B를 사용함 | OMC uses Claude Code |
| `depends_on` | A가 B에 의존함 | Dynamic Harness depends_on Static Harness |
| `contradicts` | A와 B가 모순됨 | - |
| `supersedes` | A가 B를 대체함 | - |
| `applies_to` | A가 B에 적용됨 | Karpathy 4원칙 applies_to claude-config |
| `derived_from` | A가 B에서 파생됨 | 패턴 derived_from 소스 |
| `amplifies` | A가 B를 증폭함 | Dynamic Harness amplifies Static Harness |
| `bridges` | A가 B를 연결함 | Dynamic Harness bridges Skills/Agents/Hooks |
| `related_to` | 일반 관련 | - |

## 파일명 규칙

- `kebab-case.md` (소문자, 하이픈)
- 한국어 제목이면 영문 의미 번역 사용 또는 romanization
- 예: `llm-rule-role-flip.md`, `karpathy-coding-principles.md`

## 갱신 워크플로우

새 소스 유입 시:
1. `sources/` 에 소스 요약 페이지 생성
2. 소스에서 엔티티/개념 추출 → 기존 페이지 업데이트 or 신규 생성
3. 교차 참조(relationships) 추가
4. 모순 발견 시 `contradictions` 필드에 기록
5. `index.md` 갱신
