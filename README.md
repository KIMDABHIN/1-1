# 🥗 NUTRI:ME - 스마트 영양 정보 플랫폼

건강한 식생활을 위한 영양 정보와 다양한 기능을 제공하는 반응형 웹 포트폴리오 프로젝트입니다.

사용자가 영양소 정보를 입력하면 예상 열량과 영양소별 정보를 확인할 수 있으며, 영양 퀴즈와 GitHub 프로젝트 조회 기능도 이용할 수 있습니다.

## 1. 프로젝트 소개

- **프로젝트명:** NUTRI:ME
- **프로젝트 주제:** 스마트 영양 정보 플랫폼
- **개발 방식:** 순수 HTML, CSS, JavaScript
- **배포 주소:** https://kimdabhin.github.io/1-1/
- **GitHub 저장소:** https://github.com/KIMDABHIN/1-1

## 2. 주요 기능

### 영양소 분석기
- 탄수화물, 단백질, 지방, 당류, 나트륨 입력
- 탄수화물, 단백질, 지방을 기준으로 예상 열량 계산
- 음식과 일상적인 단위를 활용한 영양소 설명
- 당류 및 나트륨 참고 기준 안내
- 잘못된 입력값 검사 및 결과 안내

### 영양 퀴즈
- 총 5개의 영양 관련 문제 제공
- 정답 및 오답 피드백
- 최종 점수 확인
- 다시 풀기 기능

### GitHub 프로젝트 조회
- GitHub REST API를 활용한 공개 저장소 조회
- `fetch()`와 `async/await`를 이용한 비동기 데이터 요청
- `map()`을 활용한 프로젝트 카드 동적 생성
- 로딩, 오류, 빈 데이터 상태 표시
- 오류 발생 시 다시 시도하기 기능

### 사용자 인터페이스
- 다크 모드 및 선택한 테마 저장
- 모바일 햄버거 메뉴
- 부드러운 화면 이동
- 스크롤 위치에 따른 헤더 효과
- 맨 위로 이동 버튼
- Intersection Observer를 활용한 스크롤 애니메이션
- 반응형 화면 구성

### 문의 양식
- 이름, 이메일, 문의 내용 입력
- 필수 입력값 검사
- 이메일 형식 검사
- 입력 중 실시간 오류 메시지 확인
- 입력 완료 안내

※ 문의 양식은 현재 화면에서 입력값을 검사하고 안내 메시지를 표시하는 기능이며, 실제 이메일 전송 기능은 구현되어 있지 않습니다.

## 3. 사용 기술

| 기술 | 활용 내용 |
|---|---|
| HTML5 | 시맨틱 태그를 활용한 웹페이지 구조 설계 |
| CSS3 | Flexbox, Grid, 반응형 디자인, CSS 변수 |
| JavaScript | 이벤트 처리 및 동적 화면 구성 |
| Fetch API | GitHub 저장소 데이터 요청 |
| Async/Await | 비동기 데이터 처리 |
| LocalStorage | 다크 모드 설정 저장 |
| Intersection Observer | 화면 진입 시 애니메이션 실행 |
| GitHub Pages | 웹사이트 배포 |

## 4. 프로젝트 폴더 구조

```text
my-portfolio/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
└── images/
    ├── profile-illustration.png
    ├── portfolio-desktop.png
    ├── portfolio-mobile.png
    └── portfolio-dark.png
```

## 5. 실행 방법

1. GitHub 저장소를 Clone합니다.
2. 프로젝트 폴더를 VS Code에서 엽니다.
3. Live Server 확장 프로그램으로 `index.html`을 실행합니다.
4. 브라우저에서 웹페이지를 확인합니다.

GitHub API 기능은 인터넷 연결이 필요합니다.

## 6. GitHub API 활용

GitHub API를 통해 사용자 공개 저장소 목록을 가져옵니다.

API 주소:

```text
https://api.github.com/users/KIMDABHIN/repos
```

데이터 요청부터 화면 출력까지 다음과 같은 흐름으로 동작합니다.

1. `fetch()`로 GitHub API에 요청합니다.
2. `await`로 응답을 기다립니다.
3. JSON 데이터로 변환합니다.
4. `map()`으로 저장소 데이터를 프로젝트 카드로 구성합니다.
5. `innerHTML`을 이용해 Projects 영역에 표시합니다.
6. `try/catch`로 오류를 처리합니다.

## 7. 배포 및 확인

GitHub Pages를 이용해 웹사이트를 배포했습니다.

**배포 주소:**  
https://kimdabhin.github.io/1-1/

## 8. 프로젝트 목표

영양 정보와 웹 기술을 결합하여 누구나 쉽고 편리하게 건강 정보를 확인할 수 있는 서비스를 만드는 것을 목표로 했습니다.

프로젝트를 진행하며 HTML을 통한 구조 설계, CSS를 활용한 화면 구성, JavaScript를 통한 사용자 상호작용, API를 활용한 외부 데이터 연동을 경험했습니다.

앞으로도 다양한 기술을 학습하고 활용하며 사용자에게 실질적인 도움을 줄 수 있는 서비스를 만들어 나가고자 합니다.

---

*본 프로젝트는 HTML, CSS, JavaScript의 기초 개념과 웹 개발 과정을 학습하기 위해 제작한 포트폴리오입니다.*
