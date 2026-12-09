import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAnimatedIcon,
  OriasContextMenu,
  OriasPlaygroundCard,
  type OriasContextMenuItem,
} from '@orias/ui';

const CONTEXT_MENU_CODE_TABS = [
  {
    id: 'context-menu',
    label: 'OriasContextMenu',
    title: 'OriasContextMenu.tsx — Klik Kanan & Long-Press Mobile',
    code: `import { OriasContextMenu } from '@bayuharlanpriangga/orias-ui';

export function EnchantedFileCard() {
  return (
    <OriasContextMenu
      onSelect={(id) => console.log('Aksi dipilih:', id)}
      items={[
        { id: 'open', label: 'Buka Pratinjau', iconId: 'spark-prism', shortcut: 'Enter' },
        { id: 'copy', label: 'Salin Tautan', iconId: 'copy', shortcut: 'Ctrl+C' },
        { id: 'pin', label: 'Sematkan ke Atas', iconId: 'wand', checked: true },
        { id: 'sep-1', divider: true },
        { id: 'delete', label: 'Hapus Artefak', iconId: 'close', danger: true, shortcut: 'Del' },
      ]}
    >
      <div className="rounded-2xl border p-5">
        Klik kanan (atau tekan lama di HP) pada kartu ini!
      </div>
    </OriasContextMenu>
  );
}`,
  },
] as const;

export function ContextMenu() {
  const [pinned, setPinned] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);

  const menuItems: readonly OriasContextMenuItem[] = [
    { id: 'preview', label: 'Buka Pratinjau', description: 'Lihat detail artefak penuh', iconId: 'spark-prism', shortcut: 'Enter' },
    { id: 'copy', label: 'Salin Tautan', iconId: 'copy', shortcut: 'Ctrl+C' },
    { id: 'download', label: 'Unduh Gulungan', iconId: 'download', shortcut: 'Ctrl+S' },
    { id: 'pin', label: pinned ? 'Lepas Sematan' : 'Sematkan', iconId: 'wand', checked: pinned },
    { id: 'div-1', divider: true },
    { id: 'delete', label: 'Hapus Permanen', iconId: 'close', danger: true, shortcut: 'Del' },
  ];

  const handleAction = (id: string) => {
    if (id === 'pin') {
      setPinned((p) => {
        const next = !p;
        setLastAction(next ? '✦ Disematkan ke atas' : '✦ Sematan dilepas');
        return next;
      });
      return;
    }
    const labels: Record<string, string> = {
      preview: '✦ Membuka pratinjau penuh',
      copy: '✦ Tautan disalin ke papan klip',
      download: '✦ Mengunduh berkas gulungan',
      delete: '✦ Aksi hapus dipicu',
    };
    setLastAction(labels[id] ?? `✦ Aksi "${id}" dijalankan`);
  };

  return (
    <div className="space-y-10" data-testid="dropdown-subpage-context-menu">
      <OriasPlaygroundCard
        title="01. Context Menu"
        padding="lg"
        testId="dropdown-context-menu-playground"
      >
        <div className="w-full max-w-xl mx-auto space-y-3 py-2">
          <OriasContextMenu
            items={menuItems}
            onSelect={handleAction}
            testId="demo-context-menu"
          >
            <div className="group relative rounded-[22px] border-2 border-dashed border-[#B7A6F2] hover:border-[#5227CC] bg-gradient-to-br from-[#FAF7FF] via-[#FFFFFF] to-[#EFF7FF] p-8 text-center transition-all cursor-context-menu select-none shadow-[0_6px_0_rgba(82,39,204,0.1)]">
              <div className="mx-auto w-11 h-11 rounded-[14px] bg-white border border-[#DCE5F7] shadow-[0_3px_0_rgba(82,39,204,0.1)] inline-flex items-center justify-center">
                <OriasAnimatedIcon iconId="spark-prism" size={20} variant="duotone-purple" compact />
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#1A1429] mt-3">
                Klik Kanan di Area Ini
              </h3>
              <p className="text-xs text-[#545A6E] mt-1">
                Di desktop: klik kanan · Di HP / tablet: tekan &amp; tahan 0.5 detik
              </p>
            </div>
          </OriasContextMenu>

          {lastAction && (
            <p className="text-center font-mono text-xs font-bold text-[#5227CC]">
              {lastAction}
            </p>
          )}
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Context Menu
        </h2>
        <CodeBlock tabs={[...CONTEXT_MENU_CODE_TABS]} />
      </section>
    </div>
  );
}
