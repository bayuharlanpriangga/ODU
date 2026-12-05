import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasTopUpLayout,
  type OriasTopUpCompletePayload,
} from '@orias/ui';
import { ORIAS_SAMPLE_PORTRAIT } from '../Skins/samplePortrait';

const TOPUP_CODE_TABS = [
  {
    id: 'topup',
    label: 'OriasTopUpLayout',
    title: 'OriasTopUpLayout.tsx — Top Up Kristal, Metode Pembayaran & Promo',
    code: `import { OriasTopUpLayout } from '@bayuharlanpriangga/orias-ui';

export function TopUpPage({ user, onCreditBalance, goShop }) {
  return (
    <OriasTopUpLayout
      balance={user.crystals}
      currencyName="Kristal"
      accountName={user.name}
      accountHandle={user.handle}
      accountAvatarSrc={user.avatarUrl}
      onCompleteTopUp={({ summary, orderId }) => {
        onCreditBalance(summary.totalCurrency, orderId);
      }}
      onOpenShop={goShop}
    />
  );
}`,
  },
] as const;

export interface TopUpPageProps {
  balance?: number;
  onProceedToPayment?: (payload: OriasTopUpCompletePayload) => void;
  onCompleteTopUp?: (payload: OriasTopUpCompletePayload) => void;
  onOpenShop?: () => void;
}

export function TopUp({
  balance = 1250,
  onProceedToPayment,
  onCompleteTopUp,
  onOpenShop,
}: TopUpPageProps) {
  return (
    <div
      className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10"
      data-testid="template-subpage-topup"
    >
      <OriasTopUpLayout
        balance={balance}
        currencyName="Kristal"
        accountName="Bayu Harlan"
        accountHandle="@bayuharlan"
        accountAvatarSrc={ORIAS_SAMPLE_PORTRAIT}
        onProceedToPayment={onProceedToPayment}
        onCompleteTopUp={onCompleteTopUp}
        onOpenShop={onOpenShop}
      />

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Top Up
        </h2>
        <CodeBlock tabs={TOPUP_CODE_TABS} />
      </section>
    </div>
  );
}
