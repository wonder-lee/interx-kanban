import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import { useState } from 'react';
import { useKanbanStore } from '../store/useKanbanStore';
import { ColumnId } from '../types';
import { KanbanColumn } from './KanbanColumn';
import { CandidateCard } from './CandidateCard';
import { createPortal } from 'react-dom';

export const KanbanBoard = () => {
  const { columns, candidates, moveCandidate } = useKanbanStore();
  const [activeId, setActiveId] = useState<string | null>(null);

  // 센서 설정: 클릭(터치) 후 5px 이상 움직여야 드래그로 인식 (클릭 이벤트와 충돌 방지)
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveId(null);
      return;
    }

    const activeCandidateId = active.id as string;
    // over.id가 컬럼 ID일 수도 있고, 다른 카드 ID일 수도 있음
    // dnd-kit 구조상 Droppable ID(컬럼)를 찾는 로직이 필요할 수 있으나,
    // 여기서는 간단히 컬럼 ID인지 확인하거나, 카드가 속한 컬럼을 찾음.
    
    let targetColumnId: ColumnId | null = null;

    // 1. over 대상이 컬럼 그 자체인 경우
    if (columns.some((col) => col.id === over.id)) {
      targetColumnId = over.id as ColumnId;
    } 
    // 2. over 대상이 다른 카드인 경우 -> 그 카드가 속한 컬럼을 찾음
    else {
      const overCandidate = candidates.find((c) => c.id === over.id);
      if (overCandidate) {
        targetColumnId = overCandidate.columnId;
      }
    }

    if (targetColumnId) {
      moveCandidate(activeCandidateId, targetColumnId);
    }

    setActiveId(null);
  };

  const activeCandidate = activeId
    ? candidates.find((c) => c.id === activeId)
    : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex h-full gap-4 overflow-x-auto p-4 pb-8">
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            candidates={candidates.filter((c) => c.columnId === column.id)}
          />
        ))}
      </div>

      {createPortal(
        <DragOverlay>
          {activeCandidate ? (
            <CandidateCard candidate={activeCandidate} />
          ) : null}
        </DragOverlay>,
        document.body
      )}
    </DndContext>
  );
};

