import { create } from 'zustand';
import { Candidate, ColumnId, DEFAULT_COLUMNS } from '../types';

interface KanbanState {
  candidates: Candidate[];
  columns: typeof DEFAULT_COLUMNS;
  moveCandidate: (candidateId: string, targetColumnId: ColumnId) => void;
  removeCandidate: (candidateId: string) => void;
  addCandidate: (candidate: Candidate) => void;
}

// 초기 더미 데이터
const INITIAL_CANDIDATES: Candidate[] = [
  { id: '1', name: '김철수', columnId: 'applied' },
  { id: '2', name: '이영희', columnId: 'applied' },
  { id: '3', name: '박민수', columnId: 'screen_call' },
  { id: '4', name: '최지우', columnId: 'coding_test' },
  { id: '5', name: '정우성', columnId: 'interview_1' },
  { id: '6', name: '강동원', columnId: 'interview_2' },
  { id: '7', name: '아이유', columnId: 'offer' },
  { id: '8', name: '유재석', columnId: 'hired' },
  { id: '9', name: '조세호', columnId: 'applied' },
  { id: '10', name: '남주혁', columnId: 'coding_test' },
  { id: '11', name: '김태리', columnId: 'screen_call' },
  { id: '12', name: '공유', columnId: 'interview_1' },
];

export const useKanbanStore = create<KanbanState>((set) => ({
  candidates: INITIAL_CANDIDATES,
  columns: DEFAULT_COLUMNS,

  moveCandidate: (candidateId, targetColumnId) =>
    set((state) => ({
      candidates: state.candidates.map((candidate) =>
        candidate.id === candidateId
          ? { ...candidate, columnId: targetColumnId }
          : candidate
      ),
    })),

  removeCandidate: (candidateId) =>
    set((state) => ({
      candidates: state.candidates.filter((c) => c.id !== candidateId),
    })),

  addCandidate: (candidate) =>
    set((state) => ({
      candidates: [...state.candidates, candidate],
    })),
}));

