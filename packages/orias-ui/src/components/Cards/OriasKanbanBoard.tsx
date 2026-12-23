import { useState, type DragEvent } from 'react';
import { OriasAvatar } from '../AvatarTag/OriasAvatar';
import { OriasBadge } from '../AvatarTag/Badge/OriasBadge';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import { moveKanbanCard } from '../../lib/utils/Cards/interactive';

export type OriasKanbanPriority = 'high' | 'medium' | 'low';
export type OriasKanbanColumnTone = 'prism' | 'ice' | 'citrine' | 'emerald' | 'rose';

export interface OriasKanbanCard {
  id: string;
  title: string;
  description?: string;
  priority?: OriasKanbanPriority;
  tag?: string;
  assignee?: { name: string; src?: string };
  dueDate?: string;
}

export interface OriasKanbanColumn {
  id: string;
  title: string;
  tone?: OriasKanbanColumnTone;
  iconId?: string;
  cards: readonly OriasKanbanCard[];
}

export interface OriasKanbanBoardProps {
  columns: readonly OriasKanbanColumn[];
  onColumnsChange: (nextColumns: OriasKanbanColumn[]) => void;
  /** Optional callback to append a new card directly inside a column */
  onAddCard?: (columnId: string, title: string) => void;
  /** Optional click callback when a card is inspected */
  onCardClick?: (card: OriasKanbanCard, columnId: string) => void;
  /** Show left/right quick-move buttons on cards (great for mobile touch) (default `true`) */
  showQuickMove?: boolean;
  className?: string;
  testId?: string;
}

const COL_TONE_SPEC: Record<
  OriasKanbanColumnTone,
  { accent: string; headerBg: string; badgeTone: 'prism' | 'ice' | 'citrine' | 'emerald' | 'rose' }
> = {
  prism: {
    accent: 'linear-gradient(90deg, #5227CC 0%, #8B5CF6 100%)',
    headerBg: 'linear-gradient(135deg, #F5F0FF 0%, #FFFFFF 100%)',
    badgeTone: 'prism',
  },
  ice: {
    accent: 'linear-gradient(90deg, #2563EB 0%, #49A6F2 100%)',
    headerBg: 'linear-gradient(135deg, #EBF6FF 0%, #FFFFFF 100%)',
    badgeTone: 'ice',
  },
  citrine: {
    accent: 'linear-gradient(90deg, #F59E0B 0%, #FFD426 100%)',
    headerBg: 'linear-gradient(135deg, #FFFBE6 0%, #FFFFFF 100%)',
    badgeTone: 'citrine',
  },
  emerald: {
    accent: 'linear-gradient(90deg, #059669 0%, #34D399 100%)',
    headerBg: 'linear-gradient(135deg, #ECFDF5 0%, #FFFFFF 100%)',
    badgeTone: 'emerald',
  },
  rose: {
    accent: 'linear-gradient(90deg, #E11D48 0%, #FB7185 100%)',
    headerBg: 'linear-gradient(135deg, #FFF1F5 0%, #FFFFFF 100%)',
    badgeTone: 'rose',
  },
};

const PRIORITY_META: Record<
  OriasKanbanPriority,
  { label: string; color: string; bg: string }
> = {
  high: { label: 'Tinggi', color: '#E11D48', bg: '#FFE4EC' },
  medium: { label: 'Sedang', color: '#B45309', bg: '#FEF3C7' },
  low: { label: 'Santai', color: '#0369A1', bg: '#E0F2FE' },
};

/**
 * OriasKanbanBoard — Archmage Quest & Spellcraft Task Board
 * Interactive multi-column Kanban board with desktop drag-and-drop, glowing drop zones,
 * mobile quick-move controls, priority crystals, assignee avatars, and inline quick-add.
 */
export function OriasKanbanBoard({
  columns,
  onColumnsChange,
  onAddCard,
  onCardClick,
  showQuickMove = true,
  className = '',
  testId = 'orias-kanban-board',
}: OriasKanbanBoardProps) {
  const [draggingCardId, setDraggingCardId] = useState<string | null>(null);
  const [dragOverColId, setDragOverColId] = useState<string | null>(null);
  const [addingColId, setAddingColId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');

  const handleDragStart = (e: DragEvent<HTMLDivElement>, cardId: string) => {
    setDraggingCardId(cardId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', cardId);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>, colId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverColId !== colId) setDragOverColId(colId);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, targetColId: string) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('text/plain') || draggingCardId;
    setDraggingCardId(null);
    setDragOverColId(null);
    if (!cardId) return;
    onColumnsChange(moveKanbanCard(columns, cardId, targetColId));
  };

  const handleDragEnd = () => {
    setDraggingCardId(null);
    setDragOverColId(null);
  };

  const submitDraft = (colId: string) => {
    const clean = draftTitle.trim();
    if (!clean) return;
    onAddCard?.(colId, clean);
    setDraftTitle('');
    setAddingColId(null);
  };

  return (
    <OriasScrollArea
      testId={testId}
      orientation="horizontal"
      surface="light"
      edgeInset={8}
      depKey={columns.length}
      className={`w-full ${className}`}
      viewportClassName="pb-2"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 min-w-[280px]">
        {columns.map((col, colIdx) => {
          const tone = col.tone ?? 'prism';
          const spec = COL_TONE_SPEC[tone];
          const isDropTarget = dragOverColId === col.id;

          return (
            <div
              key={col.id}
              data-testid={`${testId}-col-${col.id}`}
              onDragOver={(e) => handleDragOver(e, col.id)}
              onDragLeave={() => {
                if (dragOverColId === col.id) setDragOverColId(null);
              }}
              onDrop={(e) => handleDrop(e, col.id)}
              className={`flex flex-col rounded-[20px] border-[1.5px] overflow-hidden transition-all duration-200 ${
                isDropTarget
                  ? 'border-[#5227CC] bg-[#F5F0FF]/80 shadow-[0_0_0_4px_rgba(82,39,204,0.14)]'
                  : 'border-[#DFE7F5] bg-[#F8FAFF]'
              }`}
            >
              {/* Luminous Top Accent Ribbon */}
              <div className="h-[3.5px] w-full" style={{ background: spec.accent }} />

              {/* Column Header */}
              <div
                className="px-3.5 py-3 border-b border-[#E7EEF9] flex items-center justify-between gap-2"
                style={{ background: spec.headerBg }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {col.iconId && (
                    <OriasAnimatedIcon
                      iconId={col.iconId}
                      size={16}
                      variant={tone === 'ice' ? 'duotone-ice' : tone === 'citrine' ? 'citrine-accent' : 'duotone-purple'}
                      compact
                    />
                  )}
                  <h3 className="font-display text-sm font-extrabold text-[#1A1429] truncate">
                    {col.title}
                  </h3>
                </div>

                <OriasBadge shape="seal" tone={spec.badgeTone} size="sm">
                  {col.cards.length}
                </OriasBadge>
              </div>

              {/* Cards Stack */}
              <div className="flex-1 p-3 space-y-2.5 min-h-[150px]">
                {col.cards.map((card) => {
                  const isDragging = draggingCardId === card.id;
                  const prio = card.priority ? PRIORITY_META[card.priority] : null;
                  const prevCol = colIdx > 0 ? columns[colIdx - 1] : null;
                  const nextCol = colIdx < columns.length - 1 ? columns[colIdx + 1] : null;

                  return (
                    <div
                      key={card.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, card.id)}
                      onDragEnd={handleDragEnd}
                      onClick={() => onCardClick?.(card, col.id)}
                      data-testid={`${testId}-card-${card.id}`}
                      className={`group rounded-[15px] border-[1.5px] border-[#E3EAF8] bg-white p-3 space-y-2 transition-all duration-150 cursor-grab active:cursor-grabbing hover:border-[#9B85F5] hover:-translate-y-0.5 shadow-[0_3px_0_rgba(82,39,204,0.06),0_10px_18px_-14px_rgba(82,39,204,0.2)] ${
                        isDragging ? 'opacity-45 scale-[0.98] rotate-1' : ''
                      }`}
                    >
                      {/* Top Row: Tag + Priority Diamond */}
                      {(card.tag || prio) && (
                        <div className="flex items-center justify-between gap-2">
                          {card.tag ? (
                            <OriasBadge shape="cloud" tone={spec.badgeTone} size="sm">
                              {card.tag}
                            </OriasBadge>
                          ) : (
                            <span />
                          )}
                          {prio && (
                            <span
                              className="inline-flex items-center gap-1 font-mono text-[10px] font-extrabold px-1.5 py-0.5 rounded-[7px]"
                              style={{ color: prio.color, backgroundColor: prio.bg }}
                            >
                              <span aria-hidden="true">◆</span>
                              <span>{prio.label}</span>
                            </span>
                          )}
                        </div>
                      )}

                      <div>
                        <p className="font-display text-[13px] font-extrabold text-[#1A1429] leading-snug">
                          {card.title}
                        </p>
                        {card.description && (
                          <p className="mt-1 text-[11.5px] text-[#5D657E] leading-relaxed line-clamp-2">
                            {card.description}
                          </p>
                        )}
                      </div>

                      {/* Card Footer: Assignee, Due Date, Mobile Quick-Move */}
                      <div className="pt-2 border-t border-[#F0F4FB] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {card.assignee && (
                            <OriasAvatar
                              name={card.assignee.name}
                              src={card.assignee.src}
                              size="xs"
                            />
                          )}
                          {card.dueDate && (
                            <span className="font-mono text-[10px] font-semibold text-[#7C86A2] truncate">
                              ✦ {card.dueDate}
                            </span>
                          )}
                        </div>

                        {showQuickMove && (prevCol || nextCol) && (
                          <div
                            className="flex items-center gap-1 shrink-0"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {prevCol && (
                              <button
                                type="button"
                                aria-label={`Pindah ke ${prevCol.title}`}
                                onClick={() =>
                                  onColumnsChange(moveKanbanCard(columns, card.id, prevCol.id))
                                }
                                className="w-6 h-6 rounded-[8px] border border-[#DFE7F5] bg-[#FAFBFD] hover:border-[#5227CC] hover:text-[#5227CC] text-[#64748B] inline-flex items-center justify-center text-xs font-bold transition cursor-pointer"
                              >
                                ←
                              </button>
                            )}
                            {nextCol && (
                              <button
                                type="button"
                                aria-label={`Pindah ke ${nextCol.title}`}
                                onClick={() =>
                                  onColumnsChange(moveKanbanCard(columns, card.id, nextCol.id))
                                }
                                className="w-6 h-6 rounded-[8px] border border-[#DFE7F5] bg-[#FAFBFD] hover:border-[#5227CC] hover:text-[#5227CC] text-[#64748B] inline-flex items-center justify-center text-xs font-bold transition cursor-pointer"
                              >
                                →
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {col.cards.length === 0 && (
                  <div className="rounded-[14px] border-2 border-dashed border-[#D6E0F5] py-7 text-center font-mono text-[11px] font-semibold text-[#8E98B3]">
                    ✦ Tarik kartu ke sini
                  </div>
                )}
              </div>

              {/* Optional Inline Quick Add */}
              {onAddCard && (
                <div className="px-3 pb-3">
                  {addingColId === col.id ? (
                    <div className="space-y-2 rounded-[13px] border border-[#C4B5FD] bg-white p-2.5">
                      <input
                        type="text"
                        autoFocus
                        value={draftTitle}
                        onChange={(e) => setDraftTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') submitDraft(col.id);
                          if (e.key === 'Escape') {
                            setAddingColId(null);
                            setDraftTitle('');
                          }
                        }}
                        placeholder="Judul tugas baru..."
                        className="w-full text-xs text-[#1A1429] placeholder:text-[#94A3B8] focus:outline-none"
                      />
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setAddingColId(null);
                            setDraftTitle('');
                          }}
                          className="h-7 px-2.5 rounded-[8px] text-[11px] font-semibold text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={() => submitDraft(col.id)}
                          className="h-7 px-3 rounded-[8px] bg-[#5227CC] text-white text-[11px] font-bold hover:bg-[#431BA8] cursor-pointer"
                        >
                          Tambah
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setAddingColId(col.id);
                        setDraftTitle('');
                      }}
                      className="w-full h-8 rounded-[11px] border border-dashed border-[#C7D2E8] hover:border-[#5227CC] hover:bg-white text-xs font-bold text-[#5A627A] hover:text-[#5227CC] transition cursor-pointer"
                    >
                      + Tambah Tugas
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </OriasScrollArea>
  );
}
