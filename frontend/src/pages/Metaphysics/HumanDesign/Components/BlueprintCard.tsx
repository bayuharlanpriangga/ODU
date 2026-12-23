import { useState } from 'react';
import { CodeBlock } from '../../../../components/CodeBlock';
import {
  OriasHumanDesignBlueprintCard,
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasPlaygroundCard,
} from '@orias/ui';

const BLUEPRINT_CODE = [
  {
    id: 'usage',
    label: 'OriasHumanDesignBlueprintCard',
    title: 'BlueprintCard.tsx — OriasHumanDesignBlueprintCard',
    code: `import { OriasHumanDesignBlueprintCard } from '@bayuharlanpriangga/orias-ui';

export function HumanDesignSummary() {
  return (
    <OriasHumanDesignBlueprintCard
      typeName="Manifesting Generator"
      strategy={{ value: 'Wait to Respond, then Inform before Acting' }}
      authority={{ value: 'Sacral' }}
      profile={{ value: '2/5', caption: 'Hermit / Heretic' }}
      definition={{ value: 'Single Definition' }}
      signature={{ value: 'Satisfaction & Peace' }}
      notSelf={{ value: 'Frustration & Anger' }}
      incarnationCross={{
        value: 'Right Angle Cross of Laws 1',
        gatesCode: '3/50 | 60/56',
      }}
    />
  );
}`,
  },
  {
    id: 'inspection',
    label: 'Magic Inspection Modal',
    title: 'HumanDesignInspection.tsx — OriasInterpretationProvider + OriasInterpretationHumanDesignModal',
    code: `import {
  OriasHumanDesignBlueprintCard,
  OriasInterpretationButton,
  OriasInterpretationProvider,
} from '@bayuharlanpriangga/orias-ui';

export function InspectableBlueprint() {
  return (
    <OriasInterpretationProvider system="human-design" auraTone="prism" allowDirectOpen={false}>
      <OriasInterpretationButton size={48} />
      <OriasHumanDesignBlueprintCard {...props} />
    </OriasInterpretationProvider>
  );
}`,
  },
] as const;

export function BlueprintCard() {
  const [inspecting, setInspecting] = useState(false);

  return (
    <div className="space-y-8 pb-12" data-testid="hd-component-blueprint-card">
      <OriasInterpretationProvider
        system="human-design"
        auraTone="prism"
        allowDirectOpen={false}
        inspecting={inspecting}
        onInspectingChange={setInspecting}
      >
        <OriasPlaygroundCard
          title="01. Blueprint Card"
          padding="lg"
          overflowVisible
          testId="hd-blueprint-card-playground"
          headerAction={<OriasInterpretationButton size={48} />}
        >
          <OriasHumanDesignBlueprintCard
            typeName="Manifesting Generator"
            strategy={{
              value: 'Wait to Respond, then Inform before Acting',
              interpretation: {
                id: 'hd-strategy-mg',
                eyebrow: 'Human Design · Strategi',
                badge: 'Manifesting Generator',
                title: 'Wait to Respond, then Inform',
                subtitle: 'Respons Sacral → Aksi Cepat & Jelas',
                tone: 'prism',
                keywords: ['Respons Tubuh', 'Informasikan', 'Efisien'],
                summary:
                  'Biarkan sinyal hidup datang dulu untuk direspons perut (Sacral), lalu beri tahu orang terdampak sebelum melesat mengeksekusi.',
              },
            }}
            authority={{
              value: 'Sacral',
              interpretation: {
                id: 'hd-auth-sacral',
                eyebrow: 'Human Design · Otoritas',
                badge: 'Sacral Center',
                title: 'Sacral Authority',
                subtitle: 'Kompas Gut-Feeling Seketika (Ya / Tidak)',
                tone: 'prism',
                keywords: ['Insting Perut', 'Antusiasme', 'Real-Time'],
                summary:
                  'Tubuhmu langsung memberi sinyal "uh-huh" bersemangat atau "uhn-uhn" berat pada hal yang benar-benar tepat untuk energimu.',
              },
            }}
            profile={{
              value: '2/5',
              caption: 'Hermit / Heretic',
            }}
            definition={{
              value: 'Single Definition',
              caption: 'Aliran energi terhubung utuh dalam satu kesatuan',
            }}
            signature={{
              value: 'Satisfaction & Peace',
            }}
            notSelf={{
              value: 'Frustration & Anger',
            }}
            incarnationCross={{
              value: 'Right Angle Cross of Laws 1',
              gatesCode: '3/50 | 60/56',
            }}
          />
        </OriasPlaygroundCard>
      </OriasInterpretationProvider>

      <CodeBlock tabs={BLUEPRINT_CODE} />
    </div>
  );
}
