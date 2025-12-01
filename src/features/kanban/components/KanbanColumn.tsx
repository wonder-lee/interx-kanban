import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Candidate, Column } from '../types';
import { CandidateCard } from './CandidateCard';
import { SortableCandidateCard } from './SortableCandidateCard';

interface KanbanColumnProps {
  column: Column;
  candidates: Candidate[];
}

export const KanbanColumn = ({ column, candidates }: KanbanColumnProps) => {
  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  return (
    <div className="flex h-full min-w-[280px] flex-col rounded-xl bg-gray-50 border border-gray-200">
      {/* 컬럼 헤더 */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white rounded-t-xl">
        <h3 className="font-bold text-gray-900">{column.title}</h3>
        <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
          {candidates.length}
        </span>
      </div>

      {/* 드래그 영역 (스크롤 가능) */}
      <div
        ref={setNodeRef}
        className="flex-1 overflow-y-auto p-3 min-h-[150px]"
      >
        <SortableContext
          items={candidates.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-col gap-3">
            {candidates.map((candidate) => (
              <SortableCandidateCard key={candidate.id} candidate={candidate} />
            ))}
            {candidates.length === 0 && (
              <div className="flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-gray-200 text-sm text-gray-400">
                지원자 없음
              </div>
            )}
          </div>
        </SortableContext>
      </div>
    </div>
  );
};

