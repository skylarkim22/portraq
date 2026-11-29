---
name: portraq-product-planning
description: Turn Portraq feature ideas and bug reports into code-grounded implementation plans or GitHub issues. Use for 기능 기획, 버그 분석, 구현 방향, or 이슈 등록.
---

# Portraq 제품 기획

1. 사용자 목표와 문제가 생기는 시나리오를 정리한다. AGENTS.md와 현재 브랜치를 확인하고 화면 진입점에서 관련 컴포넌트, 데이터 흐름, 테스트까지 추적한다. 영향을 받는 계층의 저장소 규칙을 확인한다.
2. 사용자 제보, 코드에서 확인한 동작, 실제 재현 결과, 원인 가설을 구분한다. 화면이나 환경이 모호하면 후보를 조사해 근거 있는 범위를 가정으로 명시한다. 범위나 사용자 경험이 크게 달라지는 선택만 질문한다.
3. 기존 동작을 활용한 최소 변경을 권장한다. 관련 파일과 심볼, 구현 방향, 영향 범위와 제외 범위를 적는다. 변경 범위나 사용자 경험이 달라지는 대안이 있으면 비용과 추천 이유를 설명한다. 한 이슈는 한 PR로 완료할 수 있게 작성한다.
4. 이슈 제목에는 사용자에게 보이는 결과를 적는다. 본문에는 문제와 기대 동작, 재현 조건, 코드 근거, 권장 구현 방향, 완료 조건을 담는다. 완료 조건은 실제 입력·뷰포트·기존 동작을 기준으로 검증할 수 있는 체크박스로 작성한다.
5. 분석 또는 초안 요청에는 채팅으로 답한다. GitHub 등록 요청에는 원격 저장소와 이슈 템플릿을 확인하고 기존 열린 이슈의 중복을 조회한다. 동일한 이슈가 있으면 링크를 반환한다. 새 이슈가 필요하면 GitHub 도구 또는 `gh issue create --repo … --title … --body-file …`를 사용하고 번호와 URL을 확인한다. 등록 결과가 불명확하면 재시도 전에 생성 여부를 조회한다. 등록이 막히면 초안과 구체적 제한을 전달한다.

기획 중 제품 코드는 읽기 전용으로 다룬다. 등록한 이슈는 `/issue-plan`, `/issue-start`에서 착수할 수 있게 작성한다.

## 참고 사례

- [GitHub One-shot Feature Issue Planner](https://github.com/github/awesome-copilot/blob/main/agents/one-shot-feature-issue-planner.agent.md)
- [GitHub Create Issues from an Implementation Plan](https://awesome-copilot.github.com/skill/create-github-issues-feature-from-implementation-plan/)
