export type ColumnId = 'applied' | 'screen_call' | 'coding_test' | 'interview_1' | 'interview_2' | 'offer' | 'hired';

export interface Candidate {
  id: string;
  name: string;
  columnId: ColumnId;
}

export interface Column {
  id: ColumnId;
  title: string;
}

export const DEFAULT_COLUMNS: Column[] = [
  { id: 'applied', title: '지원' },
  { id: 'screen_call', title: '스크린콜' },
  { id: 'coding_test', title: '코딩테스트' },
  { id: 'interview_1', title: '1차 인터뷰' },
  { id: 'interview_2', title: '2차 인터뷰' },
  { id: 'offer', title: '최종 협의' },
  { id: 'hired', title: '입사 확정' },
];

