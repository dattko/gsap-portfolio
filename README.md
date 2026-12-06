# 포트폴리오

HTML, 바닐라 JavaScript, Sass(SCSS), GSAP 기반의 Vite 프로젝트입니다.

```sh
npm ci
npm run dev
```

- `index.html`에서 화면과 메타데이터를 작성합니다.
- `src/styles/global.scss`는 공통 스타일이고 `src/styles/index.scss`는 `index.html`에서 연결합니다. Vite가 Sass를 CSS로 컴파일하므로 로컬에서는 HTML 파일을 직접 열지 않고 `npm run dev`로 확인합니다.
- `src/main.js`에 GSAP과 ScrollTrigger를 등록했습니다. 첫 진입 예제는 동작 줄이기 설정을 따릅니다.

`npm run check`로 JavaScript 문법을 확인하고, `npm run build`로 배포용 `dist/`를 만듭니다. `npm run preview`는 빌드 결과를 로컬에서 확인할 때 사용합니다.
