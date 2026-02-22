# YH 웹사이트 - GitHub Pages 배포 가이드

## 📋 사전 요구사항

- GitHub 계정
- Git 설치
- 배포된 `dist` 폴더

---

## 🚀 배포 단계

### 1단계: GitHub에서 새 저장소 생성

1. [GitHub](https://github.com/new)에 로그인
2. 새 저장소 생성:
   - **Repository name**: `yh-web` (또는 원하는 이름)
   - **Description**: "YH - AI 3D Animation Web Platform"
   - **Public** 선택
   - "Create repository" 클릭

### 2단계: 로컬에서 Git 설정

```bash
cd yh-web
git init
git add .
git commit -m "Initial commit: YH web platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/yh-web.git
git push -u origin main
```

`YOUR_USERNAME`을 본인의 GitHub 사용자명으로 변경하세요.

### 3단계: GitHub Pages 활성화

1. GitHub 저장소 페이지로 이동
2. **Settings** 탭 클릭
3. 좌측 메뉴에서 **Pages** 클릭
4. **Source** 섹션에서:
   - **Branch**: `main` 선택
   - **Folder**: `/(root)` 선택
   - "Save" 클릭

### 4단계: 배포 확인

1. 몇 분 기다린 후 GitHub Pages 섹션을 새로고침
2. "Your site is live at: https://YOUR_USERNAME.github.io/yh-web/" 메시지 확인
3. 링크를 클릭하여 웹사이트 접속

---

## 🔧 커스텀 도메인 설정 (선택사항)

1. 도메인 등록 서비스에서 도메인 구입
2. DNS 설정:
   - `A` 레코드: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` 레코드: `YOUR_USERNAME.github.io`
3. GitHub Pages 설정에서 Custom domain 입력
4. "Enforce HTTPS" 체크

---

## 📝 배포 후 업데이트

변경 사항이 있을 때:

```bash
# 변경 사항 커밋
git add .
git commit -m "Update: 설명"
git push origin main
```

GitHub Pages는 자동으로 업데이트됩니다.

---

## 🐛 문제 해결

### 사이트가 표시되지 않음
- 5-10분 기다린 후 새로고침
- GitHub Actions 탭에서 배포 상태 확인

### 스타일이 적용되지 않음
- `dist` 폴더의 모든 파일이 업로드되었는지 확인
- 브라우저 캐시 삭제 (Ctrl+Shift+Delete)

### 라우팅 문제
- GitHub Pages는 SPA를 지원하지 않으므로 새로고침 시 404 오류 발생 가능
- 해결: `_redirects` 또는 `404.html` 파일 추가

---

## 📚 추가 리소스

- [GitHub Pages 공식 문서](https://docs.github.com/en/pages)
- [GitHub Pages 커스텀 도메인](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

---

## 💡 팁

- 저장소를 비공개로 설정하면 GitHub Pages를 사용할 수 없습니다 (Pro 계정 제외)
- 무료 HTTPS 인증서가 자동으로 적용됩니다
- 저장소 이름이 `username.github.io`인 경우, 루트 도메인에서 호스팅됩니다
