# 02. Figma MCP

Figma 디자인을 코드/컨텍스트로 가져오는 3가지 핵심 도구를 다룹니다. 각 도구는 동일한 4-파트 구조(설치 / 프로세스 / 샘플 / 실습)로 정리되어 있습니다.

## 다루는 도구
| 도구 | 형태 | 강점 | 약점 |
|---|---|---|---|
| [01.공식 Figma MCP](01.공식%20Figma%20MCP) | MCP Server (Desktop App 내장) | Code Connect, Vector Tree 정확도 | 유료 플랜 + Desktop 필요 |
| [02.Framelink MCP](02.Framelink%20MCP) | MCP Server (오픈소스, REST API) | 무료, URL 기반 협업 | Code Connect 미지원 |
| [03.Figma to Code](03.Figma%20to%20Code) | Figma Plugin | 결정적, Flutter/SwiftUI 지원 | 의미 추론 약함 |

## 학습 순서 추천
1. **02.Framelink MCP** — 진입 장벽이 가장 낮음 (무료, URL만 있으면 됨)
2. **01.공식 Figma MCP** — 사내 디자인 시스템 + Code Connect를 활용한다면
3. **03.Figma to Code** — 모바일(Flutter/SwiftUI) 또는 결정적 변환이 필요할 때

## 의사결정 가이드
- **빠른 PoC / 외주 협업** → Framelink MCP
- **사내 디자인 시스템 + 컴포넌트 재사용** → 공식 Figma MCP
- **Flutter/SwiftUI 또는 AI 비용 부담** → Figma to Code
- **최고 품질 추구** → 세 도구 조합 (결정적 변환 + AI 의미 추론)
