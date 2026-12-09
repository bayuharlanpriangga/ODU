import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasNumberInput,
  OriasPlaygroundCard,
  OriasTabs,
  type OriasScaleSize,
} from '@orias/ui';

const NUMBER_CODE_TABS = [
  {
    id: 'stepper',
    label: 'Stepper & Currency',
    title: 'OriasNumberInput.tsx — Stepper Kuantitas & Input Rupiah',
    code: `import { useState } from 'react';
import { OriasNumberInput } from '@bayuharlanpriangga/orias-ui';

export function CheckoutInputs() {
  const [qty, setQty] = useState(2);
  const [budget, setBudget] = useState(150000);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <OriasNumberInput
        label="Jumlah Item"
        value={qty}
        onChange={setQty}
        min={1}
        max={99}
        suffix="Pcs"
      />
      <OriasNumberInput
        label="Anggaran Ramuan"
        format="currency"
        currencySymbol="Rp"
        step={25000}
        min={0}
        value={budget}
        onChange={setBudget}
      />
    </div>
  );
}`,
  },
] as const;

export function Number() {
  const [size, setSize] = useState<OriasScaleSize>('sm');
  const [qty, setQty] = useState(3);
  const [budget, setBudget] = useState(150000);
  const [discount, setDiscount] = useState(25);

  return (
    <div className="space-y-10" data-testid="forms-subpage-number">
      <OriasPlaygroundCard
        title="01. Number Stepper & Currency"
        padding="lg"
        testId="forms-number-playground"
        headerAction={
          <OriasTabs<OriasScaleSize>
            ariaLabel="Ukuran Number Input"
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
        <div className="w-full max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-5 py-3">
          <OriasNumberInput
            size={size}
            label="Kuantitas Item"
            value={qty}
            onChange={setQty}
            min={1}
            max={50}
            suffix="Pcs"
            helperText="Tahan + / − untuk mempercepat."
            testId="demo-number-qty"
          />

          <OriasNumberInput
            size={size}
            label="Anggaran Rupiah"
            format="currency"
            currencySymbol="Rp"
            value={budget}
            onChange={setBudget}
            min={0}
            max={10000000}
            step={25000}
            helperText="Otomatis terformat id-ID."
            testId="demo-number-currency"
          />

          <OriasNumberInput
            size={size}
            label="Persentase Diskon"
            format="percent"
            value={discount}
            onChange={setDiscount}
            min={0}
            max={100}
            step={5}
            helperText="Batas aman 0% – 100%."
            testId="demo-number-percent"
          />
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Number Input
        </h2>
        <CodeBlock tabs={[...NUMBER_CODE_TABS]} />
      </section>
    </div>
  );
}
