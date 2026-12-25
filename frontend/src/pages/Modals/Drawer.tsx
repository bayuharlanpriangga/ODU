import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAvatar,
  OriasButton,
  OriasDrawer,
  OriasPlaygroundCard,
  OriasTabs,
  OriasTag,
  type OriasDrawerPlacement,
  type OriasDrawerSize,
} from '@orias/ui';

const DRAWER_CODE_TABS = [
  {
    id: 'basic',
    label: 'OriasDrawer',
    title: 'OriasDrawer.tsx — Side Sheet & Bottom Sheet',
    code: `import { useState } from 'react';
import { OriasButton, OriasDrawer } from '@bayuharlanpriangga/orias-ui';

export function FilterDrawerDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <OriasButton variant="primary" onClick={() => setOpen(true)}>
        Buka Drawer
      </OriasButton>

      <OriasDrawer
        open={open}
        onClose={() => setOpen(false)}
        placement="right" // 'right' | 'left' | 'bottom' | 'top'
        size="md"         // 'sm' | 'md' | 'lg'
        iconId="sidebar"
        resizable
        title="Ringkasan Pesanan"
        subtitle="Periksa item sebelum melanjutkan pembayaran."
        footer={
          <div className="flex justify-end gap-2">
            <OriasButton variant="outline" size="sm" onClick={() => setOpen(false)}>
              Tutup
            </OriasButton>
            <OriasButton variant="primary" size="sm" onClick={() => setOpen(false)}>
              Lanjut Bayar
            </OriasButton>
          </div>
        }
      >
        <p className="text-sm text-[#545A6E]">Isi konten panel drawer.</p>
      </OriasDrawer>
    </>
  );
}`,
  },
] as const;

const CART_ITEMS = [
  { id: 'c1', name: 'Lentera Kristal Orias', qty: 1, price: 'Rp 249.000', tag: 'Stok Ready' },
  { id: 'c2', name: 'Dek Tarot Mayor Edisi Kolektor', qty: 2, price: 'Rp 380.000', tag: 'Terlaris' },
  { id: 'c3', name: 'Pin Bintang 4-Sudut Citrine', qty: 1, price: 'Rp 89.000', tag: 'Bonus' },
] as const;

export function Drawer() {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<OriasDrawerPlacement>('right');
  const [size, setSize] = useState<OriasDrawerSize>('md');
  const [lastSaved, setLastSaved] = useState<string | null>(null);

  const openFrom = (nextPlacement: OriasDrawerPlacement) => {
    setPlacement(nextPlacement);
    setOpen(true);
  };

  return (
    <div className="space-y-10" data-testid="modals-subpage-drawer">
      <OriasPlaygroundCard
        title="01. Drawer"
        padding="lg"
        testId="modals-drawer-playground"
        headerAction={
          <OriasTabs<OriasDrawerSize>
            ariaLabel="Pilih ukuran drawer"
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
        footer={
          lastSaved ? (
            <span className="font-mono text-[11px] font-bold text-[#5227CC]">{lastSaved}</span>
          ) : undefined
        }
      >
        <div className="py-6 flex flex-wrap items-center justify-center gap-3">
          <OriasButton
            variant="primary"
            size="md"
            iconId="sidebar"
            onClick={() => openFrom('right')}
            data-testid="drawer-open-right"
          >
            <span>Buka Kanan (Side Sheet)</span>
          </OriasButton>

          <OriasButton
            variant="ice"
            size="md"
            iconId="layers"
            onClick={() => openFrom('left')}
            data-testid="drawer-open-left"
          >
            <span>Buka Kiri</span>
          </OriasButton>

          <OriasButton
            variant="citrine"
            size="md"
            iconId="chevron-up"
            onClick={() => openFrom('bottom')}
            data-testid="drawer-open-bottom"
          >
            <span>Bottom Sheet (Bawah)</span>
          </OriasButton>

          <OriasButton
            variant="outline"
            size="md"
            iconId="chevron-down"
            onClick={() => openFrom('top')}
            data-testid="drawer-open-top"
          >
            <span>Panel Atas</span>
          </OriasButton>
        </div>

        <OriasDrawer
          open={open}
          onClose={() => setOpen(false)}
          placement={placement}
          size={size}
          iconId="sidebar"
          resizable
          title="Keranjang Pesanan"
          subtitle="3 item · Pengiriman Kilat"
          testId="demo-orias-drawer"
          footer={
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase text-[#64748B]">Total Estimasi</p>
                <p className="font-display text-base font-extrabold text-[#1A1429]">Rp 718.000</p>
              </div>
              <div className="flex items-center gap-2">
                <OriasButton variant="outline" size="sm" onClick={() => setOpen(false)}>
                  <span>Batal</span>
                </OriasButton>
                <OriasButton
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setLastSaved(`Aksi dikonfirmasi dari drawer (${placement} · ${size.toUpperCase()})`);
                    setOpen(false);
                  }}
                >
                  <span>Konfirmasi</span>
                </OriasButton>
              </div>
            </div>
          }
        >
          <div className="space-y-4">
            <div className="rounded-[16px] bg-gradient-to-r from-[#F7F3FF] via-[#FFFFFF] to-[#F1F8FF] border border-[#E2DAF8] p-3.5 flex items-center gap-3 shadow-[inset_0_1.5px_0_rgba(255,255,255,1),0_2px_0_rgba(196,188,238,0.4)]">
              <OriasAvatar name="Nadia Kusuma" size="md" ring status="online" />
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#1A1429] truncate">
                  Nadia Kusuma
                </p>
                <p className="text-xs text-[#585F76]">Pengiriman Kilat · Jakarta Selatan</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {CART_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[15px] border border-[#E5E0F8] bg-white/90 hover:border-[#C7B8F8] hover:bg-[#FAF8FF]/90 p-3.5 flex items-center justify-between gap-3 transition-colors shadow-[0_2px_0_rgba(206,198,240,0.34),inset_0_1px_0_rgba(255,255,255,1)]"
                >
                  <div className="min-w-0">
                    <p className="font-display text-xs font-bold text-[#1A1429] truncate">
                      {item.name}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="font-mono text-[11px] text-[#64748B]">Qty {item.qty}</span>
                      <OriasTag size="sm" variant="soft">
                        {item.tag}
                      </OriasTag>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-extrabold text-[#5227CC] shrink-0">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </OriasDrawer>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Drawer
        </h2>
        <CodeBlock tabs={DRAWER_CODE_TABS} />
      </section>
    </div>
  );
}
