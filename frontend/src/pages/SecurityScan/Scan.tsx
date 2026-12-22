import { useEffect, useRef, useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasScanFrame,
  OriasScrollArea,
  OriasTabs,
  type OriasScanMode,
  type OriasScanStatus,
} from '@orias/ui';

interface PosProduct {
  sku: string;
  name: string;
  price: number;
  category: string;
}

interface CartItem extends PosProduct {
  qty: number;
}

const POS_CATALOG: readonly PosProduct[] = [
  { sku: '8994120001012', name: 'Kopi Susu Nebula 250ml', price: 24000, category: 'Minuman' },
  { sku: '8994120002040', name: 'Croissant Mentega Citrine', price: 32000, category: 'Roti' },
  { sku: '8994120003115', name: 'Teh Chamomile Bintang', price: 19500, category: 'Minuman' },
  { sku: 'QRIS-ORIAS-8842', name: 'Voucher Belanja Orias', price: 50000, category: 'Digital' },
];

const SCAN_CODE_TABS = [
  {
    id: 'pos-basic',
    label: 'Kasir Barcode & QR',
    title: 'CashierScanner.tsx — Bingkai Pemindai Kasir Orias',
    code: `import { useState } from 'react';
import {
  OriasScanFrame,
  type OriasScanMode,
  type OriasScanStatus,
} from '@bayuharlanpriangga/orias-ui';

export function CashierScanner() {
  const [mode, setMode] = useState<OriasScanMode>('barcode');
  const [status, setStatus] = useState<OriasScanStatus>('scanning');
  const [torchOn, setTorchOn] = useState(false);
  const [lastCode, setLastCode] = useState<string>();

  return (
    <OriasScanFrame
      mode={mode}
      onModeChange={setMode}
      status={status}
      detectedCode={lastCode}
      torchOn={torchOn}
      onToggleTorch={() => setTorchOn((v) => !v)}
      onManualSubmit={(code) => {
        setLastCode(code);
        setStatus('success');
      }}
    />
  );
}`,
  },
  {
    id: 'camera-video',
    label: 'Integrasi Kamera <video>',
    title: 'LiveCameraPos.tsx — Memasang Stream Kamera Asli di Dalam Frame',
    code: `import { useEffect, useRef } from 'react';
import { OriasScanFrame } from '@bayuharlanpriangga/orias-ui';

export function LiveCameraPos() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    let stream: MediaStream | undefined;
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'environment' } })
      .then((s) => {
        stream = s;
        if (videoRef.current) videoRef.current.srcObject = s;
      });
    return () => stream?.getTracks().forEach((t) => t.stop());
  }, []);

  return (
    <OriasScanFrame mode="barcode" status="scanning" title="Kamera Kasir Utama">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="h-full w-full object-cover"
      />
    </OriasScanFrame>
  );
}`,
  },
] as const;

function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export function Scan() {
  const [mode, setMode] = useState<OriasScanMode>('barcode');
  const [status, setStatus] = useState<OriasScanStatus>('scanning');
  const [torchOn, setTorchOn] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<'belakang' | 'depan'>('belakang');
  const [detectedCode, setDetectedCode] = useState<string | undefined>(undefined);
  const [catalogIdx, setCatalogIdx] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([{ ...POS_CATALOG[0], qty: 1 }]);
  const [activeCodeTab, setActiveCodeTab] = useState<string>('pos-basic');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const scheduleResetToScanning = (delayMs = 1750) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setStatus('scanning');
    }, delayMs);
  };

  const addProductToCart = (product: PosProduct) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.sku === product.sku);
      if (exists) {
        return prev.map((item) =>
          item.sku === product.sku ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [{ ...product, qty: 1 }, ...prev];
    });
  };

  const handleSimulateSuccess = () => {
    const product = POS_CATALOG[catalogIdx % POS_CATALOG.length];
    setCatalogIdx((i) => i + 1);
    setDetectedCode(product.sku);
    setStatus('success');
    addProductToCart(product);
    scheduleResetToScanning();
  };

  const handleSimulateError = () => {
    setDetectedCode('ERR-BURAM-404');
    setStatus('error');
    scheduleResetToScanning(1900);
  };

  const handleManualSubmit = (code: string) => {
    const matched = POS_CATALOG.find(
      (item) => item.sku.toLowerCase() === code.toLowerCase()
    );
    const product: PosProduct = matched ?? {
      sku: code.toUpperCase(),
      name: `Produk Manual (${code.toUpperCase()})`,
      price: 27500,
      category: 'Manual',
    };
    setDetectedCode(product.sku);
    setStatus('success');
    addProductToCart(product);
    scheduleResetToScanning();
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const grandTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const currentSnippet =
    SCAN_CODE_TABS.find((t) => t.id === activeCodeTab) ?? SCAN_CODE_TABS[0];

  return (
    <div className="space-y-10 pb-12" data-testid="security-subpage-scan">
      {/* 01. Interactive POS Cashier Scanner Playground */}
      <OriasPlaygroundCard
        title="01. Scan"
        padding="lg"
        testId="security-scan-playground"
      >
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Live OriasScanFrame */}
          <div className="lg:col-span-7">
            <OriasScanFrame
              mode={mode}
              onModeChange={(nextMode) => {
                setMode(nextMode);
                setStatus('scanning');
              }}
              status={status}
              title={`Kamera Kasir • ${cameraFacing === 'belakang' ? 'Belakang' : 'Depan'}`}
              detectedCode={detectedCode}
              torchOn={torchOn}
              onToggleTorch={() => setTorchOn((v) => !v)}
              onSwitchCamera={() =>
                setCameraFacing((prev) =>
                  prev === 'belakang' ? 'depan' : 'belakang'
                )
              }
              allowManualInput
              onManualSubmit={handleManualSubmit}
              testId="orias-scan-frame-demo"
            />
          </div>

          {/* Right: Playful POS Controls & Mini Receipt Cart */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* Quick Simulator Triggers */}
            <div className="rounded-2xl border border-[#DCE5F4] bg-white p-4 shadow-sm">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
                Kontrol Simulasi
              </p>
              <p className="mt-0.5 text-[12px] text-[#545A6E]">
                Uji overlay segel centang sukses atau silang gagal tepat di tengah reticle.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <OriasButton
                  size="sm"
                  variant="primary"
                  onClick={handleSimulateSuccess}
                >
                  Simulasi Scan Berhasil
                </OriasButton>
                <OriasButton
                  size="sm"
                  variant="citrine"
                  onClick={handleSimulateError}
                >
                  Simulasi Gagal
                </OriasButton>
                <OriasButton
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setStatus('scanning');
                    setDetectedCode(undefined);
                  }}
                >
                  Reset Laser
                </OriasButton>
              </div>
            </div>

            {/* Mini POS Receipt / Cart */}
            <div className="rounded-2xl border border-[#DCE5F4] bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#DCE4F2] pb-3">
                <div>
                  <h3 className="font-display text-[14.5px] font-bold text-[#1A1429]">
                    Keranjang Kasir
                  </h3>
                  <p className="text-[11.5px] text-[#545A6E]">
                    {totalItems} item terpindai • Mode {mode === 'barcode' ? 'Barcode' : 'QRIS'}
                  </p>
                </div>
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCart([])}
                    className="rounded-full px-2.5 py-1 text-[11.5px] font-semibold text-[#E11D48] transition-colors hover:bg-[#FFF1F2]"
                  >
                    Kosongkan
                  </button>
                )}
              </div>

              {cart.length === 0 ? (
                <div className="py-7 text-center text-[12.5px] text-[#8A94AC]">
                  Belum ada barang di keranjang. Klik{' '}
                  <span className="font-semibold text-[#5227CC]">
                    Simulasi Scan Berhasil
                  </span>{' '}
                  atau masukkan kode manual di viewfinder.
                </div>
              ) : (
                <OriasScrollArea
                  surface="inset"
                  edgeInset={6}
                  depKey={cart.length}
                  className="mt-3"
                  viewportClassName="max-h-[210px]"
                >
                  <ul className="space-y-2.5">
                    {cart.map((item) => (
                      <li
                        key={item.sku}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#E9ECF2] bg-[#FAFBFD] px-3 py-2"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-bold text-[#1A1429]">
                            {item.name}
                          </p>
                          <p className="font-mono text-[11px] text-[#64748B]">
                            {item.sku} • {item.qty}×
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[13px] font-bold text-[#5227CC]">
                          {formatRupiah(item.price * item.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </OriasScrollArea>
              )}

              <div className="mt-3 flex items-center justify-between border-t border-dashed border-[#DCE4F2] pt-3">
                <span className="text-[12.5px] font-semibold text-[#545A6E]">
                  Total Tagihan
                </span>
                <span className="font-display text-[17px] font-extrabold tracking-tight text-[#1A1429] tabular-nums">
                  {formatRupiah(grandTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 02. Code Usage */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-[#1A1429]">
            02. Contoh Kode OriasScanFrame
          </h3>
          <OriasTabs
            size="xs"
            tabs={SCAN_CODE_TABS.map((t) => ({ id: t.id, label: t.label }))}
            value={activeCodeTab}
            onChange={(id) => setActiveCodeTab(id)}
          />
        </div>

        <CodeBlock title={currentSnippet.title} code={currentSnippet.code} />
      </section>
    </div>
  );
}
