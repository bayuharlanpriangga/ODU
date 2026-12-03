import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasDrawer,
  OriasProfileLayout,
  OriasTextarea,
} from '@orias/ui';
import { ORIAS_SAMPLE_PORTRAIT } from '../Skins/samplePortrait';

const PROFILE_CODE_TABS = [
  {
    id: 'ecosystem',
    label: 'Lintas Ekosistem + Quest + Unified EXP',
    title: 'OriasProfileLayout.tsx — Level Gabungan, Daily/Weekly/Monthly & Quest Ber-Deadline',
    code: `import { OriasProfileLayout } from '@bayuharlanpriangga/orias-ui';

export function UnifiedProfilePage({ user }) {
  return (
    <OriasProfileLayout
      name="Bayu Harlan"
      handle="@bayuharlan"
      avatarSrc="/avatar.png"
      followerCount={1284}
      followingCount={196}
      // Level otomatis dihitung dari gabungan EXP seluruh ekosistem!
      bannerSkin={user.equippedBanner}
      avatarFrame={user.equippedFrame}
      nameSkin={user.equippedNameSkin}
      chatBubbleSkin={user.equippedChatBubble}
      entranceEffect={user.equippedEffect}
      ownedBanners={user.ownedBanners}
      ownedFrames={user.ownedFrames}
      ownedNameSkins={user.ownedNameSkins}
      ownedChatBubbles={user.ownedChatBubbles}
      ownedEffects={user.ownedEffects}
      onLockedSkinClick={(slot, skinId) => openRedeemModal(slot, skinId)}
      ecosystems={[
        {
          id: 'habit-tracker',
          name: 'Habit Tracker',
          exp: 6420,
          cadenceStats: [
            { period: 'Daily', totalList: 9, currentStreak: '21 Hari', bestStreak: '68 Hari' },
            { period: 'Weekly', totalList: 5, currentStreak: '9 Minggu', bestStreak: '24 Minggu' },
            { period: 'Monthly', totalList: 3, currentStreak: '6 Bulan', bestStreak: '11 Bulan' },
          ],
          metrics: [
            { label: 'Quest Selesai', value: '148' },
            { label: 'Habit Daily', value: '9' },
            { label: 'Habit Weekly', value: '5' },
            { label: 'Habit Monthly', value: '3' },
          ],
          // Quest otomatis hilang dari profil saat lewat expiresAt (atau kosong jika tidak ambil quest)
          quests: [
            {
              id: 'q1',
              title: 'Selesaikan 5 Habit Daily',
              meta: '4 / 5',
              progress: 80,
              rewardExp: 120,
              expiresAt: '2026-12-03T18:00:00Z',
            },
          ],
        },
        {
          id: 'belajar',
          name: 'Belajar',
          exp: 5180,
          metrics: [
            { label: 'Topik Selesai', value: '46' },
            { label: 'Modul Selesai', value: '8' },
            { label: 'Quest Selesai', value: '64' },
            { label: 'Streak Saat Ini', value: '14 Hari' },
            { label: 'Streak Terpanjang', value: '39 Hari' },
          ],
          quests: [], // 0 quest aktif -> blok progres otomatis tidak tampil
        },
      ]}
    />
  );
}`,
  },
] as const;

export function Profil() {
  const [dmOpen, setDmOpen] = useState(false);
  const [dmText, setDmText] = useState('');
  const [dmSent, setDmSent] = useState(false);

  return (
    <div
      className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10"
      data-testid="template-subpage-profil"
    >
      <OriasProfileLayout
        skin="prism-orbit"
        name="Bayu Harlan"
        handle="@bayuharlan"
        avatarSrc={ORIAS_SAMPLE_PORTRAIT}
        ownedFrames={[
          'prism-orbit',
          'crystal-crown',
          'cyber-prism',
          'inferno-blaze',
          'neko-crystal',
          'angelic-wings',
        ]}
        ownedChatBubbles={[
          'prism-orbit',
          'neko-crystal',
          'inferno-blaze',
          'angelic-wings',
          'pixel-arcade',
        ]}
        ownedBanners={[
          'prism-orbit',
          'celestial-astrolabe',
          'frost-aurora',
          'sakura-bloom',
          'eclipse-halo',
        ]}
        ownedNameSkins={[
          'prism-orbit',
          'crystal-crown',
          'thunder-volt',
          'angelic-wings',
        ]}
        ownedEffects={[
          'prism-orbit',
          'eclipse-halo',
          'inferno-blaze',
          'starlight-cloud',
        ]}
        showStyleEditor
        onMessage={() => {
          setDmSent(false);
          setDmOpen(true);
        }}
        onShare={() => {
          if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href).catch(() => {});
          }
        }}
      />

      {/* Quick Message Drawer triggered by "Pesan" (using official OriasTextarea) */}
      <OriasDrawer
        open={dmOpen}
        onClose={() => setDmOpen(false)}
        placement="right"
        size="sm"
        eyebrow="Pesan Langsung"
        title="Bayu Harlan"
        subtitle="@bayuharlan · Online"
        footer={
          <div className="flex justify-end gap-2">
            <OriasButton variant="outline" size="sm" onClick={() => setDmOpen(false)}>
              <span>Tutup</span>
            </OriasButton>
            <OriasButton
              variant="primary"
              size="sm"
              onClick={() => {
                setDmSent(true);
                setDmText('');
              }}
            >
              <span>{dmSent ? 'Terkirim ✓' : 'Kirim'}</span>
            </OriasButton>
          </div>
        }
      >
        <div className="space-y-3">
          <OriasTextarea
            label="Pesan"
            value={dmText}
            onChange={(e) => {
              setDmText(e.target.value);
              setDmSent(false);
            }}
            rows={4}
            placeholder="Tulis pesan untuk Bayu..."
          />
          {dmSent && (
            <p className="font-mono text-xs font-bold text-[#10B981]">
              Pesan terkirim ke @bayuharlan
            </p>
          )}
        </div>
      </OriasDrawer>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#1A1429]">
          Spesifikasi Kode Profil
        </h2>
        <CodeBlock tabs={PROFILE_CODE_TABS} />
      </section>
    </div>
  );
}
