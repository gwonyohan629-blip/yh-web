# YH - AI 3D Animation Web Platform

**완전 오프라인에서 작동하는 AI 기반 3D 애니메이션 생성 웹 플랫폼**

## 특징

- **완전 오프라인**: 서버 연결 없이 브라우저에서 모든 기능 실행
- **3D 파일 업로드**: .fbx, .obj, .vma, .zip 파일 지원
- **로컬 AI 생성**: 텍스트 프롬프트에서 애니메이션 생성 (브라우저 내 처리)
- **3D 뷰어**: Three.js 기반 인터랙티브 3D 모델 미리보기
- **다국어**: 한국어, English, 日本語, 中文 지원
- **로컬 저장**: IndexedDB를 활용한 브라우저 로컬 스토리지

## 설치 및 실행

### 필수 요구사항
- Node.js 18+
- npm 또는 yarn

### 설치
```bash
cd yh-web
npm install
```

### 개발 모드 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 자동 열림

### 프로덕션 빌드
```bash
npm run build
npm run preview
```

## 프로젝트 구조

```
yh-web/
├── src/
│   ├── pages/           # 각 페이지 컴포넌트
│   ├── components/      # 재사용 가능한 컴포넌트
│   ├── utils/          # 유틸리티 (파일 관리, AI 엔진, i18n)
│   ├── store/          # Zustand 상태 관리
│   ├── styles/         # 글로벌 스타일
│   ├── App.tsx         # 메인 앱 컴포넌트
│   └── main.tsx        # 진입점
├── index.html          # HTML 진입점
├── vite.config.ts      # Vite 설정
├── tailwind.config.js  # Tailwind 설정
├── tsconfig.json       # TypeScript 설정
└── package.json        # 의존성
```

## 주요 기능

### 1. 파일 업로드
- 로컬 파일 선택 및 IndexedDB에 저장
- 자동 ZIP 압축 해제
- 파일 관리 (삭제, 조회)

### 2. AI 애니메이션 생성
- 텍스트 프롬프트 입력 (예: "달리기", "점프", "검 공격")
- 로컬 AI 엔진에서 애니메이션 생성
- 생성된 애니메이션을 GLB 형식으로 저장

### 3. 3D 뷰어
- Three.js 기반 인터랙티브 3D 모델 표시
- 마우스 드래그로 회전, 스크롤로 확대/축소
- 애니메이션 재생/일시정지

### 4. 다국어 지원
- i18next 기반 다국어 지원
- 설정에서 언어 변경 가능
- 자동 저장 (localStorage)

## 기술 스택

| 항목 | 기술 |
|------|------|
| 빌드 도구 | Vite |
| 프레임워크 | React 18 |
| 언어 | TypeScript |
| 상태 관리 | Zustand |
| 스타일링 | Tailwind CSS |
| 3D | Three.js |
| 다국어 | i18next |
| 파일 처리 | JSZip |
| 로컬 저장 | IndexedDB |

## 저장 위치

모든 데이터는 브라우저의 IndexedDB에 저장됩니다:

- **파일**: `yh_db` → `yh_files` 스토어
- **애니메이션**: `yh_db` → `yh_animations` 스토어
- **설정**: localStorage (`yh_language`)

## 배포

### GitHub Pages
```bash
npm run build
# dist 폴더를 GitHub Pages에 배포
```

### 일반 웹 호스팅
```bash
npm run build
# dist 폴더의 내용을 웹 서버에 업로드
```

## 브라우저 지원

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## 라이선스

MIT

## 지원

문제가 발생하면 이슈를 등록해주세요.
