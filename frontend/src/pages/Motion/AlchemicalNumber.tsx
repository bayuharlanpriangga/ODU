import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasAlchemicalNumber,
  OriasBadge,
  OriasBloopIcon,
  OriasButton,
  OriasPlaygroundCard,
} from '@orias/ui';

const NUMBER_CODE_TABS = [
  {
    id: 'alchemical-number',
    label: 'OriasAlchemicalNumber',
    title: 'OriasAlchemicalNumber.tsx — Odometer Angka Pegas untuk Bloop & EXP',
    code: `import { useState } from 'react';
import { OriasAlchemicalNumber, OriasBloopIcon, OriasButton } from '@bayuharlanpriangga/orias-ui';

export function BloopBalanceDemo() {
  const [bloop, setBloop] = useState(1450);

  return (
    <div className="flex items-center gap-4">
      <div className="inline-flex items-center gap-2 font-display text-3xl font-extrabold text-[#1A1429]">
        <OriasBloopIcon size={28} tier={2} />
        <OriasAlchemicalNumber value={bloop} suffix=" Bloop" />
      </div>
      <OriasButton size="sm" onClick={() => setBloop((v) => v + 250)}>
        +250 Bloop
      </OriasButton>
    </div>
  );
}`,
  },
] as const;

export function AlchemicalNumber() {
  const [bloop, setBloop] = useState(2480);
  const [exp, setExp] = useState(12750);
  const [resonance, setResonance] = useState(88.4);

  const claimQuestReward = () => {
    setBloop((v) => v + 175);
    setExp((v) => v + 420);
    setResonance((v) => Number(Math.min(99.9, v + 2.3).toFixed(1)));
  };

  const spendBloop = () => {
    setBloop((v) => Math.max(0, v - 320));
    setResonance((v) => Number(Math.max(42.0, v - 4.7).toFixed(1)));
  };

  const resetNumbers = () => {
    setBloop(2480);
    setExp(12750);
    setResonance(88.4);
  };

  return (
    <div className="space-y-10" data-testid="motion-subpage-alchemical-number">
      <OriasPlaygroundCard
        title="04. Alchemical Number"
        padding="lg"
        testId="motion-alchemical-number-playground"
        headerAction={
          <div className="flex flex-wrap items-center gap-2">
            <OriasButton size="sm" variant="primary" iconId="spark-prism" onClick={claimQuestReward}>
              Klaim Hadiah
            </OriasButton>
            <OriasButton size="sm" variant="ice" onClick={spendBloop}>
              Tukar Skin
            </OriasButton>
            <OriasButton size="sm" variant="outline" iconId="reset" onClick={resetNumbers}>
              Reset
            </OriasButton>
          </div>
        }
      >
        <div className="w-full max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
          <div className="rounded-[22px] border-2 border-[#E7DAFF] bg-gradient-to-b from-[#FAF7FF] to-white p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Saldo Bloop
              </span>
              <OriasBloopIcon size={22} tier={2} />
            </div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#5227CC]">
              <OriasAlchemicalNumber value={bloop} />
            </div>
            <OriasBadge shape="cloud" tone="citrine" size="sm">
              <span>Mata Uang Tunggal</span>
            </OriasBadge>
          </div>

          <div className="rounded-[22px] border-2 border-[#CBE7FF] bg-gradient-to-b from-[#F2F9FF] to-white p-5 space-y-2.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              Total EXP Global
            </span>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#1A1429]">
              <OriasAlchemicalNumber value={exp} suffix={<span className="text-sm font-bold text-[#49A6F2] ml-1">XP</span>} />
            </div>
            <OriasBadge shape="cloud" tone="ice" size="sm">
              <span>Lintas Ekosistem</span>
            </OriasBadge>
          </div>

          <div className="rounded-[22px] border-2 border-[#F5E090] bg-gradient-to-b from-[#FFFDF2] to-white p-5 space-y-2.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              Resonansi Synastry
            </span>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#1A1429]">
              <OriasAlchemicalNumber value={resonance} decimals={1} suffix="%" />
            </div>
            <OriasBadge shape="crystal" tone="amethyst" size="sm">
              <span>Desimal Presisi</span>
            </OriasBadge>
          </div>
        </div>
      </OriasPlaygroundCard>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Alchemical Number
        </h2>
        <CodeBlock tabs={[...NUMBER_CODE_TABS]} />
      </section>
    </div>
  );
}
