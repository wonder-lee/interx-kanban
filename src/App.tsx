import { KanbanBoard } from '@/features/kanban/components/KanbanBoard';

function App() {
  return (
    <div className="flex h-screen flex-col bg-gray-100">
      <header className="flex items-center justify-between border-b bg-white px-6 py-4 shadow-sm">
        <h1 className="text-xl font-bold text-gray-900">
          InterX 채용 보드
        </h1>
      </header>
      <main className="flex-1 overflow-hidden">
        <KanbanBoard />
      </main>
    </div>
  );
}

export default App;
