import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasPlaygroundCard,
  OriasQuestModal,
  OriasQuestProvider,
  OriasQuestScrollButton,
  useOriasQuest,
} from '@orias/ui';

const QUEST_SCROLL_CODE_TABS = [
  {
    id: 'realtime',
    label: 'Deteksi Aktivitas Real-Time',
    title: 'OriasQuestProvider + useOriasQuest — Progres Otomatis dari Aksi Nyata',
    code: `import {
  OriasQuestModal,
  OriasQuestProvider,
  OriasQuestScrollButton,
  useOriasQuest,
} from '@bayuharlanpriangga/orias-ui';

// 1. Bungkus proyekmu (misal Habit Tracker) dengan OriasQuestProvider
export function App({ user }) {
  return (
    <OriasQuestProvider initialQuests={projectQuests}>
      <HabitWorkspace user={user} />
    </OriasQuestProvider>
  );
}

// 2. Di komponen aksi nyata (misal saat user mencentang habit / menyelesaikan timer):
function HabitItem({ onCompleteHabit }) {
  const quest = useOriasQuest();

  const handleCheckHabit = async () => {
    await onCompleteHabit();
    // Hanya quest berstatus 'active' dengan eventKey 'habit.complete' yang naik otomatis!
    // Jika belum diambil di gulungan, progres tetap 0 (anti curang).
    quest?.trackActivity('habit.complete');
  };

  return <button onClick={handleCheckHabit}>Selesai</button>;
}`,
  },
  {
    id: 'trigger',
    label: 'Tombol & Modal Gulungan',
    title: 'OriasQuestScrollButton + OriasQuestModal — Terhubung ke Akun Global',
    code: `function QuestTriggerBar({ user, globalExp, onAwardGlobalExp }) {
  const quest = useOriasQuest();
  if (!quest) return null;

  return (
    <>
      <OriasQuestScrollButton
        state={quest.triggerState}
        activeCount={quest.counts.active}
        readyCount={quest.counts.readyToClaim}
        progressPercent={quest.averageProgress}
        onClick={() => quest.setOpen(true)}
      />

      <OriasQuestModal
        open={quest.open}
        onClose={() => quest.setOpen(false)}
        projectName="Habit Tracker"
        userName={user.name}
        globalExp={globalExp}
        bloopBalance={bloopBalance}
        onClaimQuest={({ quest: q, rewardExp, rewardBloop }) => {
          // Verifikasi & kirim +EXP dan +Bloop ke server TiDB akun global user
          onAwardGlobalReward(q.id, rewardExp, rewardBloop);
        }}
      />
    </>
  );
}`,
  },
] as const;

function QuestRealtimeDemo() {
  const quest = useOriasQuest();
  const [globalExp, setGlobalExp] = useState(15_490);
  const [bloopBalance, setBloopBalance] = useState(1_250);
  const [activityLog, setActivityLog] = useState<string>(
    'Coba klik aksi di bawah sebelum & sesudah mengambil misi di gulungan.'
  );

  if (!quest) return null;

  const triggerSimulatedAction = (eventKey: string, label: string) => {
    const result = quest.trackActivity(eventKey, 1);
    if (result.newlyCompleted.length > 0) {
      setActivityLog(
        `Aksi "${label}" terekam — "${result.newlyCompleted[0].title}" mencapai 100% dan siap diklaim! ✦`
      );
    } else if (result.updatedIds.length > 0) {
      setActivityLog(
        `Aksi "${label}" terdeteksi real-time — progres misi aktif bertambah otomatis!`
      );
    } else {
      setActivityLog(
        `Aksi "${label}" selesai, tetapi tidak ada misi aktif untuk aksi ini (ambil dulu di gulungan).`
      );
    }
  };

  return (
    <div className="space-y-10" data-testid="modals-subpage-quest">
      {/* 1. Interactive Enchanted Quest Scroll Playground */}
      <OriasPlaygroundCard
        title="01. Gulungan Quest"
        testId="quest-scroll-playground"
      >
        <div className="flex flex-col items-center justify-center py-5 gap-5">
          <div className="flex flex-col items-center gap-3">
            <OriasQuestScrollButton
              state={quest.triggerState}
              activeCount={quest.counts.active}
              readyCount={quest.counts.readyToClaim}
              progressPercent={quest.averageProgress}
              size={76}
              onClick={() => quest.setOpen(true)}
            />
            <p className="text-xs font-semibold text-[#1A1429] text-center">
              {quest.triggerState === 'ready'
                ? 'Ada misi selesai 100%! Klik gulungan untuk klaim +EXP ✦'
                : quest.triggerState === 'active'
                  ? `${quest.counts.active} misi aktif (${quest.averageProgress}%) — klik gulungan untuk pantau progres`
                  : 'Klik gulungan tersegel di atas untuk membentangkan daftar quest'}
            </p>
          </div>

          {/* External Real-App Action Simulator (outside the modal!) */}
          <div className="flex flex-col items-center gap-2.5 pt-2 border-t border-[#E6ECF8] w-full max-w-lg">
            <span className="font-mono text-[10px] font-bold text-[#64748B]">
              Simulasi aktivitas nyata di aplikasi (di luar modal):
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <OriasButton
                variant="outline"
                size="sm"
                onClick={() =>
                  triggerSimulatedAction('habit.complete', 'Centang Target Harian')
                }
              >
                Centang Target Harian
              </OriasButton>
              <OriasButton
                variant="ice"
                size="sm"
                onClick={() =>
                  triggerSimulatedAction('focus.session', 'Selesaikan Sesi Fokus')
                }
              >
                Selesaikan Sesi Fokus
              </OriasButton>
            </div>
            <p
              data-testid="quest-activity-log"
              className="text-[11px] font-medium text-[#5227CC] text-center min-h-[16px]"
            >
              {activityLog}
            </p>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* 2. Three Visual States of the Scroll Trigger */}
      <OriasPlaygroundCard
        title="02. Tiga Kondisi Tombol Gulungan"
        testId="quest-scroll-states-playground"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2">
          <div className="rounded-[16px] border border-[#E2E8F5] bg-white/85 p-4 flex flex-col items-center text-center gap-2.5">
            <OriasQuestScrollButton
              state="sealed"
              size={64}
              onClick={() => quest.setOpen(true)}
              ariaLabel="Pratinjau gulungan tersegel"
            />
            <div>
              <p className="font-display text-xs font-extrabold text-[#1A1429]">Tersegel</p>
              <p className="text-[11px] text-[#64748B] mt-0.5">
                0 quest aktif — tergulung rapi menunggu diambil
              </p>
            </div>
          </div>

          <div className="rounded-[16px] border border-[#C6DDFC] bg-white/85 p-4 flex flex-col items-center text-center gap-2.5">
            <OriasQuestScrollButton
              state="active"
              activeCount={2}
              progressPercent={65}
              size={64}
              onClick={() => quest.setOpen(true)}
              ariaLabel="Pratinjau gulungan aktif"
            />
            <div>
              <p className="font-display text-xs font-extrabold text-[#1A1429]">Aktif Berjalan</p>
              <p className="text-[11px] text-[#64748B] mt-0.5">
                Terbuka setengah dengan cincin progres real-time
              </p>
            </div>
          </div>

          <div className="rounded-[16px] border border-[#FFE066] bg-[#FFFDF2] p-4 flex flex-col items-center text-center gap-2.5">
            <OriasQuestScrollButton
              state="ready"
              activeCount={2}
              readyCount={1}
              progressPercent={100}
              size={64}
              onClick={() => quest.setOpen(true)}
              ariaLabel="Pratinjau gulungan siap klaim"
            />
            <div>
              <p className="font-display text-xs font-extrabold text-[#1A1429]">Siap Diklaim</p>
              <p className="text-[11px] text-[#64748B] mt-0.5">
                Berpendar emas memanggil untuk klaim hadiah +EXP
              </p>
            </div>
          </div>
        </div>
      </OriasPlaygroundCard>

      {/* Center-Outward Unfurling Quest Scroll Modal (Read-only progress, zero cheat button) */}
      <OriasQuestModal
        open={quest.open}
        onClose={() => quest.setOpen(false)}
        projectName="Habit Tracker"
        userName="Bayu Harlan"
        globalExp={globalExp}
        bloopBalance={bloopBalance}
        onClaimQuest={({ rewardExp, rewardBloop }) => {
          setGlobalExp((prev) => prev + rewardExp);
          setBloopBalance((prev) => prev + rewardBloop);
        }}
      />

      {/* Code Block */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Gulungan Quest
        </h2>
        <CodeBlock tabs={QUEST_SCROLL_CODE_TABS} />
      </section>
    </div>
  );
}

export function Quest() {
  return (
    <OriasQuestProvider>
      <QuestRealtimeDemo />
    </OriasQuestProvider>
  );
}
