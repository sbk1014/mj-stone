# 명종석재 웹사이트 시안

프리미엄 석재/인테리어 톤의 원페이지 정적 웹사이트 시안입니다.

## 파일 구조

- `index.html`: 페이지 마크업
- `styles.css`: 스타일(반응형 포함)
- `script.js`: 모바일 메뉴, 히어로 슬라이드, 문의 폼 인터랙션

## 로컬 실행

정적 파일이라 브라우저에서 `index.html`을 바로 열어도 동작합니다.

간단한 로컬 서버 실행 예시:

```bash
python3 -m http.server 8080
```

브라우저에서 `http://localhost:8080` 접속

## Vercel 배포 (Git 연동)

1. GitHub에 이 폴더를 push
2. Vercel 로그인 후 `Add New Project`
3. 해당 GitHub 저장소 import
4. Framework Preset은 `Other` 또는 `No Framework`
5. Build Command 비움, Output Directory 비움
6. Deploy

이후 `main` 브랜치에 push할 때마다 자동 배포됩니다.

## 참고

현재 이미지는 시안 확인을 위한 Unsplash 소스 URL입니다.
운영 전에는 실제 보유 이미지/저작권 확인된 이미지로 교체를 권장합니다.
