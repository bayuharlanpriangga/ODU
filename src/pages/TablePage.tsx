import { useState } from 'react';
import { CodeBlock } from '../components/CodeBlock';
import {
  OriasActionMenu,
  OriasAstrologyIcon,
  OriasPlaygroundCard,
  OriasProgress,
  OriasTable,
  OriasTableBadge,
  OriasTabs,
  type OriasAstrologyIconId,
  type OriasTableBadgeTone,
  type OriasTableColumn,
} from '@orias/ui';

interface EnchantedLedgerRow {
  id: string;
  code: string;
  name: string;
  realm: string;
  realmTone: OriasTableBadgeTone;
  iconId: OriasAstrologyIconId;
  energy: number;
  kinValue: number;
  status: 'Aktif' | 'Sinkronisasi' | 'Uji Sihir' | 'Arsip';
  statusTone: OriasTableBadgeTone;
  updatedAt: string;
}

const ENCHANTED_LEDGER_DATA: readonly EnchantedLedgerRow[] = [
  {
    id: 'art-01',
    code: 'ORS-001',
    name: 'Grimoire Panduan Kristal',
    realm: 'Langit Awan',
    realmTone: 'amethyst',
    iconId: 'sun',
    energy: 98,
    kinValue: 246,
    status: 'Aktif',
    statusTone: 'emerald',
    updatedAt: 'Baru saja',
  },
  {
    id: 'art-02',
    code: 'ORS-002',
    name: 'Roda Birth Chart Natal',
    realm: 'Observatorium',
    realmTone: 'ice',
    iconId: 'mercury',
    energy: 92,
    kinValue: 184,
    status: 'Aktif',
    statusTone: 'emerald',
    updatedAt: '12 mnt lalu',
  },
  {
    id: 'art-03',
    code: 'ORS-003',
    name: 'Dek 78 Kartu Tarot Arcana',
    realm: 'Taman Bintang',
    realmTone: 'citrine',
    iconId: 'moon',
    energy: 95,
    kinValue: 260,
    status: 'Aktif',
    statusTone: 'emerald',
    updatedAt: '1 jam lalu',
  },
  {
    id: 'art-04',
    code: 'ORS-004',
    name: 'Matriks 20 Tzolkin Nawal',
    realm: 'Istana Hijau',
    realmTone: 'emerald',
    iconId: 'north-node',
    energy: 86,
    kinValue: 209,
    status: 'Sinkronisasi',
    statusTone: 'ice',
    updatedAt: '2 jam lalu',
  },
  {
    id: 'art-05',
    code: 'ORS-005',
    name: 'Jam Celestial Chrono-Dial',
    realm: 'Menara Waktu',
    realmTone: 'amethyst',
    iconId: 'saturn',
    energy: 88,
    kinValue: 142,
    status: 'Aktif',
    statusTone: 'emerald',
    updatedAt: '3 jam lalu',
  },
  {
    id: 'art-06',
    code: 'ORS-006',
    name: 'Tongkat Sihir Pengikis Energi',
    realm: 'Meja Sihir',
    realmTone: 'citrine',
    iconId: 'fortune',
    energy: 79,
    kinValue: 118,
    status: 'Uji Sihir',
    statusTone: 'citrine',
    updatedAt: 'Kemarin',
  },
  {
    id: 'art-07',
    code: 'ORS-007',
    name: 'Kunci Penyembuh Chiron',
    realm: 'Pelataran Air',
    realmTone: 'ice',
    iconId: 'chiron',
    energy: 74,
    kinValue: 96,
    status: 'Uji Sihir',
    statusTone: 'citrine',
    updatedAt: '2 hari lalu',
  },
  {
    id: 'art-08',
    code: 'ORS-008',
    name: 'Arsip Bayangan Lilith',
    realm: 'Kabut Bulan',
    realmTone: 'rose',
    iconId: 'lilith',
    energy: 64,
    kinValue: 52,
    status: 'Arsip',
    statusTone: 'neutral',
    updatedAt: '5 hari lalu',
  },
];

const MINI_STATE_DATA = ENCHANTED_LEDGER_DATA.slice(0, 3);

const TABLE_CODE_TABS = [
  {
    id: 'full',
    label: 'Tabel Lengkap',
    title: 'EnchantedLedgerTable.tsx — Pemakaian OriasTable Lengkap',
    code: `import {
  OriasTable,
  OriasTableBadge,
  type OriasTableColumn,
} from '@bayuharlanpriangga/orias-ui';

interface ProjectRow {
  id: string;
  name: string;
  realm: string;
  score: number;
  status: string;
}

const COLUMNS: OriasTableColumn<ProjectRow>[] = [
  { key: 'name', header: 'Artefak', sortable: true },
  {
    key: 'realm',
    header: 'Alam',
    render: (row) => <OriasTableBadge tone="ice" sparkle>{row.realm}</OriasTableBadge>,
  },
  { key: 'score', header: 'Energi', align: 'right', sortable: true, numeric: true },
  {
    key: 'status',
    header: 'Status',
    render: (row) => <OriasTableBadge tone="emerald">{row.status}</OriasTableBadge>,
  },
];

export function EnchantedLedgerTable({ rows }: { rows: ProjectRow[] }) {
  return (
    <OriasTable
      caption="Daftar Artefak Ekosistem"
      columns={COLUMNS}
      data={rows}
      rowKey={(row) => row.id}
      searchable
      selectable
      showDensityToggle
      pageSize={5}
    />
  );
}`,
  },
  {
    id: 'states',
    label: 'Loading & Kosong',
    title: 'TableStates.tsx — Loading Shimmer Prisma & State Kosong',
    code: `import { OriasTable } from '@bayuharlanpriangga/orias-ui';

export function LoadingOrEmptyTable({ isLoading }: { isLoading: boolean }) {
  return (
    <OriasTable
      caption="Riwayat Pembacaan"
      columns={[
        { key: 'name', header: 'Judul' },
        { key: 'status', header: 'Status' },
      ]}
      data={[]}
      rowKey={(r: { id: string }) => r.id}
      loading={isLoading}
      loadingRows={4}
      emptyTitle="Belum ada catatan"
      emptyDescription="Tambahkan entri baru untuk mengisi buku kristal ini."
    />
  );
}`,
  },
] as const;

type PreviewStateMode = 'normal' | 'loading' | 'empty';

export function TablePage() {
  const [selectedKeys, setSelectedKeys] = useState<string[]>(['art-01']);
  const [lastActionNote, setLastActionNote] = useState<string | null>(null);
  const [stateMode, setStateMode] = useState<PreviewStateMode>('normal');

  const columns: OriasTableColumn<EnchantedLedgerRow>[] = [
    {
      key: 'name',
      header: 'Artefak & Kode',
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="flex items-center gap-3 min-w-[180px]">
          <span className="w-9 h-9 rounded-[11px] bg-gradient-to-br from-[#F5F1FF] via-[#EEF7FF] to-[#FFFBE3] border border-[#D8E2F4] inline-flex items-center justify-center shrink-0">
            <OriasAstrologyIcon id={row.iconId} size={18} active showSpark={false} />
          </span>
          <div className="min-w-0">
            <p className="font-display font-bold text-[#1A1429] text-xs sm:text-[13px] truncate">
              {row.name}
            </p>
            <p className="font-mono text-[10px] text-[#545A6E] mt-0.5">{row.code}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'realm',
      header: 'Alam',
      sortable: true,
      sortValue: (row) => row.realm,
      render: (row) => (
        <OriasTableBadge tone={row.realmTone} sparkle>
          {row.realm}
        </OriasTableBadge>
      ),
    },
    {
      key: 'energy',
      header: 'Daya Prisma',
      sortable: true,
      sortValue: (row) => row.energy,
      hideOnMobile: true,
      render: (row) => (
        <div className="flex items-center gap-2.5 min-w-[136px]">
          <OriasProgress
            value={row.energy}
            size="sm"
            showValue={false}
            tone={row.energy >= 90 ? 'prism' : row.energy >= 75 ? 'ice' : 'citrine'}
            className="flex-1"
          />
          <span className="font-mono text-[11px] font-bold text-[#1A1429] tabular-nums w-9 text-right">
            {row.energy}%
          </span>
        </div>
      ),
    },
    {
      key: 'kinValue',
      header: 'Skor Kin',
      align: 'right',
      sortable: true,
      numeric: true,
      sortValue: (row) => row.kinValue,
      render: (row) => (
        <span className="font-mono font-bold text-[#5227CC] tabular-nums">
          {row.kinValue}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (row) => row.status,
      render: (row) => <OriasTableBadge tone={row.statusTone}>{row.status}</OriasTableBadge>,
    },
    {
      key: 'updatedAt',
      header: 'Diperbarui',
      align: 'right',
      hideOnMobile: true,
      render: (row) => (
        <span className="font-mono text-[11px] text-[#545A6E] whitespace-nowrap">
          {row.updatedAt}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Aksi',
      align: 'right',
      render: (row) => (
        <div className="inline-flex justify-end" onClick={(e) => e.stopPropagation()}>
          <OriasActionMenu
            size="sm"
            placeholder="Aksi"
            triggerAriaLabel={`Aksi untuk ${row.name}`}
            items={[
              { id: 'inspect', label: 'Lihat Detail', iconId: 'spark-prism' },
              { id: 'copy', label: 'Salin Kode', iconId: 'copy' },
              { id: 'sync', label: 'Sinkronkan Energi', iconId: 'reset' },
            ]}
            onSelect={(actionId) => {
              if (actionId === 'inspect') {
                setLastActionNote(`Membuka detail "${row.name}" (${row.code}).`);
              } else if (actionId === 'copy') {
                setLastActionNote(`Kode ${row.code} disalin ke papan klip.`);
              } else if (actionId === 'sync') {
                setLastActionNote(`Sinkronisasi prisma dijalankan untuk "${row.name}".`);
              }
            }}
          />
        </div>
      ),
    },
  ];

  const miniColumns: OriasTableColumn<EnchantedLedgerRow>[] = [
    {
      key: 'name',
      header: 'Artefak',
      render: (row) => (
        <span className="font-display font-bold text-[#1A1429]">{row.name}</span>
      ),
    },
    {
      key: 'realm',
      header: 'Alam',
      render: (row) => (
        <OriasTableBadge tone={row.realmTone} sparkle>
          {row.realm}
        </OriasTableBadge>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      align: 'right',
      render: (row) => <OriasTableBadge tone={row.statusTone}>{row.status}</OriasTableBadge>,
    },
  ];

  return (
    <div className="space-y-10 pb-12" data-testid="table-page">
      {/* 01. Full-Featured Fantasy Crystal Table */}
      <OriasPlaygroundCard
        eyebrow="FANTASY CRYSTAL LEDGER · SORT · SEARCH · SELECT · PAGINATE"
        title="01. Tabel Kristal Fantasi Interaktif (OriasTable)"
        description="Bingkai prisma 4 warna, mahkota pelangi atas, header kristal buram sticky, sorotan baris bercahaya saat hover/dipilih, checkbox bintang, sorting kolom, pencarian, kepadatan baris, dan paginasi bawaan."
        testId="table-main-playground"
        padding="lg"
        footer={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>
              Klik judul kolom untuk mengurutkan (naik → turun → default), ketik di kotak cari, atau pilih beberapa baris.
            </span>
            {lastActionNote && (
              <span className="font-mono font-semibold text-[#5227CC]">
                ✦ {lastActionNote}
              </span>
            )}
          </div>
        }
      >
        <OriasTable
          caption="Katalog Artefak & Modul Ekosistem Orias"
          columns={columns}
          data={ENCHANTED_LEDGER_DATA}
          rowKey={(row) => row.id}
          searchable
          searchPlaceholder="Cari artefak, alam, status..."
          selectable
          selectedKeys={selectedKeys}
          onSelectionChange={setSelectedKeys}
          showDensityToggle
          pageSize={5}
          testId="demo-fantasy-table"
        />
      </OriasPlaygroundCard>

      {/* 02. Table States Preview (Normal / Loading Shimmer / Empty) */}
      <OriasPlaygroundCard
        eyebrow="STATE TABEL · SHIMMER PRISMA & KOSONG"
        title="02. Variasi State Loading & Data Kosong"
        description="Ganti tab di kanan atas untuk melihat animasi skeleton shimmer 4 warna saat memuat data dan tampilan ramah saat tabel kosong."
        testId="table-states-playground"
        padding="lg"
        headerAction={
          <OriasTabs<PreviewStateMode>
            ariaLabel="Pilih state pratinjau tabel"
            value={stateMode}
            onChange={setStateMode}
            size="xs"
            tabs={[
              { id: 'normal', label: 'Normal' },
              { id: 'loading', label: 'Loading Shimmer' },
              { id: 'empty', label: 'Kosong' },
            ]}
          />
        }
      >
        <OriasTable
          caption="Riwayat Sinkronisasi Bintang"
          columns={miniColumns}
          data={stateMode === 'empty' ? [] : MINI_STATE_DATA}
          rowKey={(row) => row.id}
          loading={stateMode === 'loading'}
          loadingRows={3}
          emptyTitle="Belum ada bintang yang tercatat"
          emptyDescription="Tambahkan artefak baru atau ubah filter agar catatan muncul di buku kristal ini."
          testId="demo-state-table"
        />
      </OriasPlaygroundCard>

      {/* 03. Code Specifications */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          03. Spesifikasi Kode Tabel Orias
        </h2>
        <CodeBlock tabs={TABLE_CODE_TABS} />
      </section>
    </div>
  );
}
