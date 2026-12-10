import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasPaymentLayout,
  type OriasPaymentStatus,
  type OriasTopUpCompletePayload,
} from '@orias/ui';
import { ORIAS_SAMPLE_PORTRAIT } from '../Skins/samplePortrait';

const PAYMENT_CODE_TABS = [
  {
    id: 'realtime-payment',
    label: 'OriasPaymentLayout',
    title: 'OriasPaymentLayout.tsx — Pembayaran QRIS / VA & Tracking Status Realtime',
    code: `import { OriasPaymentLayout } from '@bayuharlanpriangga/orias-ui';

export function CheckoutPaymentPage({ order, user, onPaid, onBack, onShop }) {
  return (
    <OriasPaymentLayout
      orderId={order.orderId}
      packageItem={order.packageItem}
      paymentMethod={order.paymentMethod}
      summary={order.summary}
      accountName={user.name}
      accountHandle={user.handle}
      accountAvatarSrc={user.avatarUrl}
      balance={user.bloop_balance}
      onStatusChange={(status) => console.log('Realtime stage:', status)}
      onPaymentSuccess={(payload) => onPaid(payload)}
      onBackToTopUp={onBack}
      onOpenShop={onShop}
    />
  );
}`,
  },
  {
    id: 'controlled-webhook',
    label: 'Kontrol Status Webhook',
    title: 'ControlledPaymentTracker.tsx — Sinkronisasi Status dari WebSocket / Polling',
    code: `import { useState } from 'react';
import {
  OriasPaymentLayout,
  type OriasPaymentStatus,
} from '@bayuharlanpriangga/orias-ui';

export function LiveWebhookPayment({ orderId }) {
  // Status: 'waiting' | 'received' | 'processing' | 'success'
  const [status, setStatus] = useState<OriasPaymentStatus>('waiting');

  return (
    <OriasPaymentLayout
      orderId={orderId}
      status={status}
      onStatusChange={setStatus}
      countdownSeconds={900}
    />
  );
}`,
  },
] as const;

export interface PembayaranPageProps {
  order?: OriasTopUpCompletePayload | null;
  balance?: number;
  onStatusChange?: (status: OriasPaymentStatus) => void;
  onPaymentSuccess?: (payload: OriasTopUpCompletePayload) => void;
  onBackToTopUp?: () => void;
  onOpenShop?: () => void;
}

export function Pembayaran({
  order,
  balance = 1250,
  onStatusChange,
  onPaymentSuccess,
  onBackToTopUp,
  onOpenShop,
}: PembayaranPageProps) {
  return (
    <div
      className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10"
      data-testid="template-subpage-pembayaran"
    >
      <OriasPaymentLayout
        key={order ? `${order.orderId}-${order.paymentMethod.id}` : 'default-payment'}
        orderId={order?.orderId ?? 'ORS-884102'}
        packageItem={order?.packageItem}
        paymentMethod={order?.paymentMethod}
        summary={order?.summary}
        balance={balance}
        currencyName="Bloop"
        accountName="Bayu Harlan"
        accountHandle="@bayuharlan"
        accountAvatarSrc={ORIAS_SAMPLE_PORTRAIT}
        onStatusChange={onStatusChange}
        onPaymentSuccess={onPaymentSuccess}
        onBackToTopUp={onBackToTopUp}
        onOpenShop={onOpenShop}
      />

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Pembayaran Realtime
        </h2>
        <CodeBlock tabs={[...PAYMENT_CODE_TABS]} />
      </section>
    </div>
  );
}
