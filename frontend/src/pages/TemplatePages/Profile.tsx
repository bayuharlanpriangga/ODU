import { useState } from 'react';
import { CodeBlock } from '../../components/CodeBlock';
import {
  OriasButton,
  OriasDrawer,
  OriasProfileLayout,
  OriasTextarea,
  type OriasAvatarFrameId,
  type OriasChatBubbleSkinId,
  type OriasNameSkinId,
  type OriasProfileSkinId,
  type OriasProfileSkinSelection,
  type OriasProfileSkinSlot,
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
          id: 'programming',
          kind: 'programming',
          name: 'Programming',
          iconId: 'terminal',
          exp: 5180,
          programming: {
            topicsCompleted: 46,
            modulesCompleted: 8,
            questsCompleted: 64,
            currentStreak: '14 Hari',
            bestStreak: '39 Hari',
            // Kirim semua modul user — 100% & 0% otomatis disaring, tampil Top 3 tertinggi
            modules: [
              { name: 'HTML & CSS Dasar', completedTopics: 14, totalTopics: 14 }, // 100% -> masuk Modul Selesai
              { name: 'TypeScript', completedTopics: 12, totalTopics: 13 },
              { name: 'React & SVG', completedTopics: 18, totalTopics: 21 },
              { name: 'Arsitektur UI', completedTopics: 16, totalTopics: 20 },
              { name: 'Node.js API', completedTopics: 4, totalTopics: 12 },
            ],
          },
          quests: [], // 0 quest aktif -> blok progres otomatis tidak tampil
        },
        {
          id: 'akuntansi',
          kind: 'akuntansi',
          name: 'Akuntansi',
          iconId: 'chart-bar',
          exp: 3890,
          accounting: {
            // Mengikuti setelan periode akun di web Akuntansi ('monthly' | 'quarterly' | 'semiannual' | 'annual' | 'custom')
            periodCycle: 'monthly',
            closedPeriodsCount: 14,
            journalsPosted: 1280,
            entitiesCount: 2,
            questsCompleted: 52,
            currentStreak: '42 Hari',
            bestStreak: '85 Hari',
            highlights: [
              { label: 'Neraca Seimbang', value: '100%', ratio: 100, tone: 'emerald' },
              { label: 'Rekonsiliasi Bank', value: '98%', ratio: 98, tone: 'ice' },
              { label: 'Closing Tepat Waktu', value: '96%', ratio: 96, tone: 'citrine' },
            ],
          },
        },
        {
          id: 'metafisika',
          name: 'Metafisika',
          iconId: 'spark-magic',
          exp: 4760,
          badge: '78 Quest Selesai',
          metrics: [
            { label: 'Sistem Aktif', value: '6 Sistem' },
            { label: 'Bacaan Chart', value: '34' },
            { label: 'Quest Selesai', value: '78' },
            { label: 'Streak Saat Ini', value: '27 Hari' },
            { label: 'Streak Terpanjang', value: '64 Hari' },
          ],
          metaphysics: {
            astrology: [
              { body: 'sun', sign: 'leo', degree: '14°' },
              { body: 'moon', sign: 'pisces', degree: '22°' },
              { body: 'ascendant', sign: 'scorpio', degree: '08°' },
              { body: 'mercury', sign: 'virgo', degree: '03°' },
              { body: 'venus', sign: 'libra', degree: '19°' },
              { body: 'mars', sign: 'aries', degree: '27°' },
            ],
            humanDesign: {
              type: 'Manifesting Generator',
              profile: '6/2',
              channels: [
                { code: '20-34', name: 'Charisma', side: 'both' },       // Hitam + Merah
                { code: '13-33', name: 'Prodigal', side: 'personality' }, // Hitam
                { code: '10-57', name: 'Perfected Form', side: 'design' }, // Merah
              ],
            },
            numerology: { selfNumber: 4, birthFormula: '14 · 08 · 1998', archetype: 'Sang Pembangun' },
            bazi: {
              pillars: [
                { pillar: 'Tahun', stem: '戊 Wu', branch: '寅 Yin', stemElement: 'earth', branchElement: 'wood' },
                { pillar: 'Bulan', stem: '庚 Geng', branch: '申 Shen', stemElement: 'metal', branchElement: 'metal' },
                { pillar: 'Hari', stem: '甲 Jia', branch: '午 Wu', stemElement: 'wood', branchElement: 'fire', isDayMaster: true },
                { pillar: 'Jam', stem: '壬 Ren', branch: '申 Shen', stemElement: 'water', branchElement: 'metal' },
              ],
              tenGods: [
                { hanzi: '偏財', name: 'Indirect Wealth', code: 'IW' },
                { hanzi: '七殺', name: 'Seven Killings', code: '7K' },
              ],
            },
            ziWeiPalaces: [
              { palace: 'Ming', meaning: 'Diri', branch: '寅', stars: 'Zi Wei · Tian Fu', isLifePalace: true },
              // ... total 12 palace
            ],
            tzolkin: { kin: 147 },
          },
          quests: [
            { id: 'mq1', title: 'Catat Transit Planet & Jurnal Refleksi 7 Hari', meta: '5 / 7 Hari', progress: 71, rewardExp: 140 },
          ],
        },
      ]}
    />
  );
}`,
  },
] as const;

export interface ProfilPageProps {
  bannerSkin?: OriasProfileSkinId;
  avatarFrame?: OriasAvatarFrameId | 'none';
  nameSkin?: OriasNameSkinId | 'none';
  chatBubbleSkin?: OriasChatBubbleSkinId | 'none';
  entranceEffect?: OriasProfileSkinId | 'none';
  ownedBanners?: readonly OriasProfileSkinId[];
  ownedFrames?: readonly OriasAvatarFrameId[];
  ownedNameSkins?: readonly OriasNameSkinId[];
  ownedChatBubbles?: readonly OriasChatBubbleSkinId[];
  ownedEffects?: readonly OriasProfileSkinId[];
  bloopBalance?: number;
  onSkinChange?: (selection: OriasProfileSkinSelection) => void;
  onOpenShop?: (slot?: OriasProfileSkinSlot) => void;
}

export function Profil({
  bloopBalance = 1250,
  bannerSkin = 'prism-orbit',
  avatarFrame = 'prism-orbit',
  nameSkin = 'prism-orbit',
  chatBubbleSkin = 'prism-orbit',
  entranceEffect = 'prism-orbit',
  ownedFrames = [
    'prism-orbit',
    'crystal-crown',
    'cyber-prism',
    'inferno-blaze',
    'neko-crystal',
    'angelic-wings',
  ],
  ownedChatBubbles = [
    'prism-orbit',
    'neko-crystal',
    'inferno-blaze',
    'angelic-wings',
    'pixel-arcade',
  ],
  ownedBanners = [
    'prism-orbit',
    'celestial-astrolabe',
    'frost-aurora',
    'sakura-bloom',
    'eclipse-halo',
  ],
  ownedNameSkins = [
    'prism-orbit',
    'crystal-crown',
    'thunder-volt',
    'angelic-wings',
  ],
  ownedEffects = [
    'prism-orbit',
    'eclipse-halo',
    'inferno-blaze',
    'starlight-cloud',
  ],
  onSkinChange,
  onOpenShop,
}: ProfilPageProps = {}) {
  const [dmOpen, setDmOpen] = useState(false);
  const [dmText, setDmText] = useState('');
  const [dmSent, setDmSent] = useState(false);

  return (
    <div
      className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10"
      data-testid="template-subpage-profil"
    >
      <OriasProfileLayout
        bloopBalance={bloopBalance}
        bannerSkin={bannerSkin}
        avatarFrame={avatarFrame}
        nameSkin={nameSkin}
        chatBubbleSkin={chatBubbleSkin}
        entranceEffect={entranceEffect}
        name="Bayu Harlan"
        handle="@bayuharlan"
        avatarSrc={ORIAS_SAMPLE_PORTRAIT}
        ownedFrames={ownedFrames}
        ownedChatBubbles={ownedChatBubbles}
        ownedBanners={ownedBanners}
        ownedNameSkins={ownedNameSkins}
        ownedEffects={ownedEffects}
        onSkinChange={onSkinChange}
        onOpenShop={onOpenShop}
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
