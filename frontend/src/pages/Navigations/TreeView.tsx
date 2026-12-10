import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasPlaygroundCard,
  OriasTabs,
  OriasTreeView,
  type OriasGlobalSize,
  type OriasTreeNode,
} from '@orias/ui';

const GRIMOIRE_TREE: readonly OriasTreeNode[] = [
  {
    id: 'packages',
    label: 'packages/orias-ui',
    badge: 'v1.12',
    children: [
      {
        id: 'components',
        label: 'components',
        children: [
          {
            id: 'cards',
            label: 'Cards',
            children: [
              { id: 'stat', label: 'OriasStatCard.tsx', meta: '6.2 KB' },
              { id: 'carousel', label: 'OriasCarousel.tsx', meta: '5.8 KB', badge: 'Baru' },
              { id: 'timeline', label: 'OriasTimeline.tsx', meta: '7.1 KB' },
              { id: 'kanban', label: 'OriasKanbanBoard.tsx', meta: '9.4 KB' },
            ],
          },
          {
            id: 'forms',
            label: 'Forms',
            children: [
              { id: 'input', label: 'OriasInput.tsx', meta: '4.1 KB' },
              { id: 'combobox', label: 'OriasCombobox.tsx', meta: '11.2 KB' },
              { id: 'rating', label: 'OriasRating.tsx', meta: '6.5 KB', badge: 'Baru' },
            ],
          },
          {
            id: 'modals',
            label: 'Modals',
            children: [
              { id: 'confirm', label: 'OriasConfirmDialog.tsx', meta: '8.3 KB' },
              { id: 'sheet', label: 'OriasBottomSheet.tsx', meta: '6.9 KB' },
              { id: 'lightbox', label: 'OriasLightbox.tsx', meta: '9.1 KB' },
            ],
          },
        ],
      },
      {
        id: 'styles',
        label: 'styles',
        children: [{ id: 'orias-css', label: 'orias.css', meta: '24 KB', iconId: 'spark-prism' }],
      },
      { id: 'pkg-json', label: 'package.json', meta: '1.2 KB' },
    ],
  },
];

const TREE_CODE_TABS = [
  {
    id: 'tree-view',
    label: 'OriasTreeView',
    title: 'OriasTreeView.tsx — Penjelajah Hierarki Folder & Berkas',
    code: `import { OriasTreeView } from '@bayuharlanpriangga/orias-ui';

export function ProjectExplorer() {
  return (
    <OriasTreeView
      searchable
      showControls
      defaultExpandedIds={['src', 'components']}
      onSelect={(node) => console.log('Dipilih:', node.label)}
      nodes={[
        {
          id: 'src',
          label: 'src',
          children: [
            {
              id: 'components',
              label: 'components',
              children: [
                { id: 'btn', label: 'OriasButton.tsx', meta: '4 KB' },
              ],
            },
          ],
        },
      ]}
    />
  );
}`,
  },
] as const;

export function TreeView() {
  const [size, setSize] = useState<OriasGlobalSize>('sm');
  const [selectedNode, setSelectedNode] = useState<OriasTreeNode | null>(null);

  return (
    <div className="space-y-10" data-testid="navigations-subpage-tree-view">
      <OriasPlaygroundCard
        title="01. Tree View"
        padding="lg"
        testId="navigations-tree-view-playground"
        headerAction={
          <OriasTabs<OriasGlobalSize>
            ariaLabel="Ukuran Tree View"
            value={size}
            onChange={setSize}
            size="xs"
            tabs={[
              { id: 'sm', label: 'SM' },
              { id: 'md', label: 'MD' },
              { id: 'lg', label: 'LG' },
            ]}
          />
        }
      >
        <div className="w-full max-w-xl mx-auto space-y-3 py-2">
          <OriasTreeView
            nodes={GRIMOIRE_TREE}
            size={size}
            searchable
            showControls
            defaultExpandedIds={['packages', 'components', 'cards']}
            defaultSelectedId="carousel"
            onSelect={setSelectedNode}
            testId="demo-tree-view"
          />

          {selectedNode && (
            <p className="text-center font-mono text-xs font-bold text-[#5227CC]">
              ✦ Aktif: {selectedNode.label}
              {selectedNode.meta ? ` · ${selectedNode.meta}` : ''}
            </p>
          )}
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Tree View
        </h2>
        <CodeBlock tabs={[...TREE_CODE_TABS]} />
      </section>
    </div>
  );
}
