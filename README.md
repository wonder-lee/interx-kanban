# InterX 채용 관리 보드 (Kanban Board)

인터엑스 프론트엔드 코딩테스트 과제 제출용 저장소입니다.
지원자들의 채용 단계를 직관적으로 관리할 수 있는 칸반 보드 형태의 애플리케이션을 구현했습니다.

## 🚀 실행 방법

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```
실행 후 브라우저에서 `http://localhost:5173`으로 접속하여 확인하실 수 있습니다.

---

## 🛠 기술 스택 (Tech Stack)

- **Core**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS (with `clsx`, `tailwind-merge`)
- **State Management**: Zustand
- **Drag & Drop**: @dnd-kit (Core, Sortable, Utilities)
- **Icons**: Lucide React

---

## ✨ 주요 기능

1. **칸반 보드 UI**
   - 7단계의 채용 프로세스(`지원` ~ `입사 확정`)를 컬럼 형태로 시각화했습니다.
   - 각 단계별 지원자 수(Count)를 헤더에 표시합니다.
   - 반응형 레이아웃 (모바일/데스크탑 가로 스크롤 지원).

2. **드래그 앤 드롭 (DnD)**
   - `dnd-kit`을 사용하여 부드러운 카드 이동을 구현했습니다.
   - `SortableContext`를 활용하여 컬럼 간 이동뿐만 아니라 같은 컬럼 내 순서 변경도 고려된 구조입니다.
   - 드래그 중인 카드는 반투명 처리 및 오버레이(Overlay)를 적용하여 시각적 피드백을 강화했습니다.

3. **지원자 관리**
   - **상세 보기**: 카드 클릭 시 인터엑스 채용 사이트로 이동합니다. (Drag 이벤트와 Click 이벤트 충돌 방지 처리 완료)
   - **삭제 기능**: 카드 우측 상단의 `X` 버튼(Hover 시 노출)을 통해 지원자를 목록에서 제거할 수 있습니다. (삭제 전 Confirm 창 표시)
   - **스크롤**: 지원자가 많아질 경우 해당 컬럼 내부에서만 스크롤이 발생하도록 구현했습니다.

---

## 📂 프로젝트 구조 (Architecture)

유지보수성과 확장성을 고려하여 **기능 중심(Feature-First)** 아키텍처를 채택했습니다.

```text
src/
├── components/         # 전역 공유 컴포넌트
│   └── ui/             # Atomic UI (Button 등)
├── features/           # 도메인별 기능 모듈
│   └── kanban/         # [Core] 칸반 보드 관련 로직
│       ├── components/ # KanbanBoard, KanbanColumn, CandidateCard 등
│       ├── store/      # Zustand Store (상태 관리)
│       ├── types/      # 데이터 모델 타입 정의
│       └── hooks/      # 커스텀 훅
├── layouts/            # 페이지 레이아웃
└── utils/              # 유틸리티 함수
```

---

## 💡 설계 의도 및 고민한 점

### 1. 상태 관리 (Zustand 선정 이유)
- 칸반 보드는 `지원자 목록`과 `컬럼 상태`가 빈번하게 변경되고 여러 컴포넌트에서 공유되어야 합니다.
- Redux 대비 보일러플레이트가 적고, Context API보다 렌더링 최적화가 유리한 **Zustand**를 선택하여 간결하게 전역 상태를 관리했습니다.

### 2. Drag & Drop 라이브러리 (@dnd-kit)
- `react-beautiful-dnd`는 유지보수가 중단된 상태이며, 최신 React 버전에 적합한 **@dnd-kit**을 선택했습니다.
- 접근성(Keyboard support)이 뛰어나고, 센서(Sensor) 설정을 통해 클릭과 드래그 이벤트를 정교하게 제어할 수 있습니다. (e.g., 5px 이상 움직여야 드래그 시작)

### 3. 스타일링 전략 (Tailwind CSS)
- 빠른 프로토타이핑과 일관된 디자인 시스템 적용을 위해 Tailwind CSS를 사용했습니다.
- `clsx`와 `tailwind-merge` 유틸리티를 조합하여 조건부 스타일링을 안전하게 처리했습니다.

### 4. 개발 환경 및 협업 규칙 (.cursorrules 활용)
- 프로젝트의 일관성을 유지하기 위해 **`.cursorrules`** 파일을 정의하여 AI(Cursor)와의 협업 규칙을 시스템화했습니다.
- **정의된 규칙**:
  - **Architecture**: Feature-First 구조 강제.
  - **Convention**: 네이밍 규칙(PascalCase, camelCase) 및 절대 경로 Import(`@/`) 사용.
  - **Workflow**: 코드 변경 전 `Why(이유)` - `What(변경점)` - `Approval(승인)` 프로세스 준수.
  - **Git**: Conventional Commits 규칙 적용.
