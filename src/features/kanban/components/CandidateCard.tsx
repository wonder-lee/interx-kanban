import { Candidate } from '../types';
import { Button } from '@/components/ui/Button';
import { X } from 'lucide-react';
import { useKanbanStore } from '../store/useKanbanStore';

interface CandidateCardProps {
  candidate: Candidate;
}

export const CandidateCard = ({ candidate }: CandidateCardProps) => {
  const removeCandidate = useKanbanStore((state) => state.removeCandidate);

  const handleCardClick = () => {
    // 인터엑스 채용 사이트 (예시 URL)
    window.open('https://interx.io/careers', '_blank');
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // 카드 클릭 이벤트 전파 방지
    if (confirm(`${candidate.name} 지원자를 삭제하시겠습니까?`)) {
      removeCandidate(candidate.id);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className="group relative flex flex-col gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md cursor-pointer"
    >
      <div className="flex items-center justify-between">
        <span className="font-semibold text-gray-900">{candidate.name}</span>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDeleteClick}
          className="h-6 w-6 opacity-0 transition-opacity group-hover:opacity-100 text-gray-400 hover:text-red-500"
          aria-label="지원자 삭제"
        >
          <X size={14} />
        </Button>
      </div>
      <div className="text-xs text-gray-500">ID: {candidate.id}</div>
    </div>
  );
};

