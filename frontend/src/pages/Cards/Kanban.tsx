import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasKanbanBoard,
  OriasPlaygroundCard,
  type OriasKanbanColumn,
} from '@orias/ui';

const INITIAL_COLUMNS: OriasKanbanColumn[] = [
  {
    id: 'backlog',
    title: 'Rencana Mantra',
    tone: 'prism',
    iconId: 'wand',
    cards: [
      {
        id: 'k1',
        title: 'Rancang Ikon Koleksi Musim Baru',
        description: 'Tambahkan 8 ikon kristal animasi untuk kategori navigasi utama.',
        priority: 'high',
        tag: 'Desain',
        assignee: { name: 'Bayu Harlan' },
        dueDate: '12 Des',
      },
      {
        id: 'k2',
        title: 'Audit Kontras Tema Gelap',
        description: 'Pastikan seluruh label memenuhi standar aksesibilitas AA.',
        priority: 'low',
        tag: 'A11y',
        assignee: { name: 'Alya Nirmala' },
        dueDate: '15 Des',
      },
    ],
  },
  {
    id: 'progress',
    title: 'Sedang Diracik',
    tone: 'ice',
    iconId: 'spark-prism',
    cards: [
      {
        id: 'k3',
        title: 'Integrasi OriasCarousel & Lightbox',
        description: 'Hubungkan gestur swipe galeri produk dengan zoom layar penuh.',
        priority: 'medium',
        tag: 'Frontend',
        assignee: { name: 'Raka Pratama' },
        dueDate: 'Hari ini',
      },
    ],
  },
  {
    id: 'done',
    title: 'Selesai Dirilis',
    tone: 'emerald',
    iconId: 'check-bezel',
    cards: [
      {
        id: 'k4',
        title: 'Desain Ulang Badge Awan',
        description: 'Siluet awan kumulus adaptif menggantikan badge kapsul lama.',
        priority: 'medium',
        tag: 'Rilis',
        assignee: { name: 'Bayu Harlan' },
        dueDate: 'Tuntas',
      },
    ],
  },
];

const KANBAN_CODE_TABS = [
  {
    id: 'kanban',
    label: 'OriasKanbanBoard',
    title: 'OriasKanbanBoard.tsx — Papan Tugas Drag-and-Drop Antar Kolom',
    code: `import { useState } from 'react';
import { OriasKanbanBoard, type OriasKanbanColumn } from '@bayuharlanpriangga/orias-ui';

export function TaskBoard() {
  const [columns, setColumns] = useState<OriasKanbanColumn[]>([
    { id: 'todo', title: 'Rencana', tone: 'prism', cards: [{ id: '1', title: 'Rilis v1.12' }] },
    { id: 'doing', title: 'Berjalan', tone: 'ice', cards: [] },
    { id: 'done', title: 'Selesai', tone: 'emerald', cards: [] },
  ]);

  return (
    <OriasKanbanBoard
      columns={columns}
      onColumnsChange={setColumns}
      onAddCard={(colId, title) =>
        setColumns((prev) =>
          prev.map((c) =>
            c.id === colId ? { ...c, cards: [...c.cards, { id: String(Date.now()), title }] } : c
          )
        )
      }
    />
  );
}`,
  },
] as const;

export function Kanban() {
  const [columns, setColumns] = useState<OriasKanbanColumn[]>(INITIAL_COLUMNS);

  const handleAddCard = (colId: string, title: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === colId
          ? {
              ...col,
              cards: [
                ...col.cards,
                {
                  id: `k-${Date.now()}`,
                  title,
                  priority: 'medium',
                  tag: 'Baru',
                  assignee: { name: 'Bayu Harlan' },
                  dueDate: 'Baru saja',
                },
              ],
            }
          : col
      )
    );
  };

  return (
    <div className="space-y-10" data-testid="cards-subpage-kanban">
      <OriasPlaygroundCard
        title="01. Kanban"
        padding="lg"
        testId="cards-kanban-playground"
        headerAction={
          <OriasButton
            variant="outline"
            size="sm"
            onClick={() => setColumns(INITIAL_COLUMNS)}
            className="!h-8 !px-3"
          >
            <span>Reset Papan</span>
          </OriasButton>
        }
      >
        <div className="w-full py-2">
          <OriasKanbanBoard
            columns={columns}
            onColumnsChange={setColumns}
            onAddCard={handleAddCard}
            testId="demo-kanban"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Kanban
        </h2>
        <CodeBlock tabs={[...KANBAN_CODE_TABS]} />
      </section>
    </div>
  );
}
