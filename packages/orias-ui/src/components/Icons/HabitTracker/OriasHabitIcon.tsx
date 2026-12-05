import { useId, type CSSProperties, type ReactNode } from 'react';
import type { OriasHabitIconId } from '../../../lib/catalogs/Icons/habitTracker';
import {
  BuahSegarArt,
  MakanSaladArt,
  MasakSendiriArt,
  MinumAirArt,
  SarapanArt,
  TanpaGulaArt,
} from './Nutrisi';
import {
  GymArt,
  JalanKakiArt,
  LariArt,
  RenangArt,
  SepedaArt,
  YogaArt,
} from './Olahraga';
import {
  BerjemurArt,
  IstirahatMataArt,
  MinumObatArt,
  SikatGigiArt,
  SkincareArt,
  VitaminArt,
} from './Kesehatan';
import {
  BangunPagiArt,
  JadwalTidurArt,
  KualitasTidurArt,
  TanpaHpArt,
  TidurAwalArt,
  TidurSiangArt,
} from './Tidur';
import {
  AfirmasiArt,
  BersyukurArt,
  DetoksMedsosArt,
  JurnalArt,
  LatihanNapasArt,
  MeditasiArt,
} from './Mental';
import {
  BacaBukuArt,
  BahasaArt,
  CatatanArt,
  HafalanArt,
  KursusArt,
  PodcastArt,
} from './Belajar';
import {
  DeepWorkArt,
  InboxZeroArt,
  NgodingArt,
  RencanaArt,
  ReviewArt,
  TodoListArt,
} from './Fokus';
import {
  DesainArt,
  FotografiArt,
  MenggambarArt,
  MenulisArt,
  MusikArt,
  TanamanArt,
} from './Kreatif';
import {
  BudgetArt,
  CatatKeuanganArt,
  DanaDaruratArt,
  InvestasiArt,
  MenabungArt,
  TanpaImpulsifArt,
} from './Keuangan';
import {
  BersihBersihArt,
  CuciPiringArt,
  DeclutterArt,
  HewanArt,
  LaundryArt,
  RapikanKasurArt,
} from './Rumah';
import {
  EmpatiArt,
  KebaikanArt,
  KeluargaArt,
  KomunitasArt,
  PasanganArt,
  TemanArt,
} from './Sosial';
import {
  AlamArt,
  BacaKitabArt,
  IbadahArt,
  PuasaArt,
  RefleksiArt,
  SedekahArt,
} from './Spiritual';

export interface OriasHabitIconProps {
  /** Official Habit Tracker icon ID */
  id: OriasHabitIconId;
  /** Render pixel size (default 44) */
  size?: number;
  /** Enable playful magical ambient sparkle & float animations (default true) */
  animated?: boolean;
  /** Highlight completed/selected state with a subtle joyful pop */
  active?: boolean;
  /** Increment to replay the joyful click pop animation */
  playKey?: number;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  testId?: string;
}

function renderHabitArtwork(
  id: OriasHabitIconId,
  uid: string,
  animated: boolean
): ReactNode {
  switch (id) {
    // ── 01. Nutrisi ──
    case 'minum-air':
      return <MinumAirArt uid={uid} animated={animated} />;
    case 'makan-salad':
      return <MakanSaladArt uid={uid} animated={animated} />;
    case 'buah-segar':
      return <BuahSegarArt uid={uid} animated={animated} />;
    case 'sarapan':
      return <SarapanArt uid={uid} animated={animated} />;
    case 'masak-sendiri':
      return <MasakSendiriArt uid={uid} animated={animated} />;
    case 'tanpa-gula':
      return <TanpaGulaArt uid={uid} animated={animated} />;

    // ── 02. Olahraga ──
    case 'lari':
      return <LariArt uid={uid} animated={animated} />;
    case 'gym':
      return <GymArt uid={uid} animated={animated} />;
    case 'yoga':
      return <YogaArt uid={uid} animated={animated} />;
    case 'sepeda':
      return <SepedaArt uid={uid} animated={animated} />;
    case 'renang':
      return <RenangArt uid={uid} animated={animated} />;
    case 'jalan-kaki':
      return <JalanKakiArt uid={uid} animated={animated} />;

    // ── 03. Kesehatan ──
    case 'skincare':
      return <SkincareArt uid={uid} animated={animated} />;
    case 'sikat-gigi':
      return <SikatGigiArt uid={uid} animated={animated} />;
    case 'vitamin':
      return <VitaminArt uid={uid} animated={animated} />;
    case 'minum-obat':
      return <MinumObatArt uid={uid} animated={animated} />;
    case 'berjemur':
      return <BerjemurArt uid={uid} animated={animated} />;
    case 'istirahat-mata':
      return <IstirahatMataArt uid={uid} animated={animated} />;

    // ── 04. Tidur ──
    case 'tidur-awal':
      return <TidurAwalArt uid={uid} animated={animated} />;
    case 'bangun-pagi':
      return <BangunPagiArt uid={uid} animated={animated} />;
    case 'tidur-siang':
      return <TidurSiangArt uid={uid} animated={animated} />;
    case 'tanpa-hp':
      return <TanpaHpArt uid={uid} animated={animated} />;
    case 'kualitas-tidur':
      return <KualitasTidurArt uid={uid} animated={animated} />;
    case 'jadwal-tidur':
      return <JadwalTidurArt uid={uid} animated={animated} />;

    // ── 05. Mental ──
    case 'meditasi':
      return <MeditasiArt uid={uid} animated={animated} />;
    case 'latihan-napas':
      return <LatihanNapasArt uid={uid} animated={animated} />;
    case 'jurnal':
      return <JurnalArt uid={uid} animated={animated} />;
    case 'bersyukur':
      return <BersyukurArt uid={uid} animated={animated} />;
    case 'detoks-medsos':
      return <DetoksMedsosArt uid={uid} animated={animated} />;
    case 'afirmasi':
      return <AfirmasiArt uid={uid} animated={animated} />;

    // ── 06. Belajar ──
    case 'baca-buku':
      return <BacaBukuArt uid={uid} animated={animated} />;
    case 'kursus':
      return <KursusArt uid={uid} animated={animated} />;
    case 'bahasa':
      return <BahasaArt uid={uid} animated={animated} />;
    case 'catatan':
      return <CatatanArt uid={uid} animated={animated} />;
    case 'podcast':
      return <PodcastArt uid={uid} animated={animated} />;
    case 'hafalan':
      return <HafalanArt uid={uid} animated={animated} />;

    // ── 07. Fokus ──
    case 'deep-work':
      return <DeepWorkArt uid={uid} animated={animated} />;
    case 'ngoding':
      return <NgodingArt uid={uid} animated={animated} />;
    case 'todo-list':
      return <TodoListArt uid={uid} animated={animated} />;
    case 'rencana':
      return <RencanaArt uid={uid} animated={animated} />;
    case 'review':
      return <ReviewArt uid={uid} animated={animated} />;
    case 'inbox-zero':
      return <InboxZeroArt uid={uid} animated={animated} />;

    // ── 08. Kreatif ──
    case 'menggambar':
      return <MenggambarArt uid={uid} animated={animated} />;
    case 'musik':
      return <MusikArt uid={uid} animated={animated} />;
    case 'menulis':
      return <MenulisArt uid={uid} animated={animated} />;
    case 'fotografi':
      return <FotografiArt uid={uid} animated={animated} />;
    case 'tanaman':
      return <TanamanArt uid={uid} animated={animated} />;
    case 'desain':
      return <DesainArt uid={uid} animated={animated} />;

    // ── 09. Keuangan ──
    case 'menabung':
      return <MenabungArt uid={uid} animated={animated} />;
    case 'catat-keuangan':
      return <CatatKeuanganArt uid={uid} animated={animated} />;
    case 'investasi':
      return <InvestasiArt uid={uid} animated={animated} />;
    case 'tanpa-impulsif':
      return <TanpaImpulsifArt uid={uid} animated={animated} />;
    case 'budget':
      return <BudgetArt uid={uid} animated={animated} />;
    case 'dana-darurat':
      return <DanaDaruratArt uid={uid} animated={animated} />;

    // ── 10. Rumah ──
    case 'rapikan-kasur':
      return <RapikanKasurArt uid={uid} animated={animated} />;
    case 'bersih-bersih':
      return <BersihBersihArt uid={uid} animated={animated} />;
    case 'cuci-piring':
      return <CuciPiringArt uid={uid} animated={animated} />;
    case 'laundry':
      return <LaundryArt uid={uid} animated={animated} />;
    case 'hewan':
      return <HewanArt uid={uid} animated={animated} />;
    case 'declutter':
      return <DeclutterArt uid={uid} animated={animated} />;

    // ── 11. Sosial ──
    case 'keluarga':
      return <KeluargaArt uid={uid} animated={animated} />;
    case 'teman':
      return <TemanArt uid={uid} animated={animated} />;
    case 'kebaikan':
      return <KebaikanArt uid={uid} animated={animated} />;
    case 'pasangan':
      return <PasanganArt uid={uid} animated={animated} />;
    case 'komunitas':
      return <KomunitasArt uid={uid} animated={animated} />;
    case 'empati':
      return <EmpatiArt uid={uid} animated={animated} />;

    // ── 12. Spiritual ──
    case 'ibadah':
      return <IbadahArt uid={uid} animated={animated} />;
    case 'baca-kitab':
      return <BacaKitabArt uid={uid} animated={animated} />;
    case 'puasa':
      return <PuasaArt uid={uid} animated={animated} />;
    case 'sedekah':
      return <SedekahArt uid={uid} animated={animated} />;
    case 'refleksi':
      return <RefleksiArt uid={uid} animated={animated} />;
    case 'alam':
      return <AlamArt uid={uid} animated={animated} />;
  }
}

/**
 * OriasHabitIcon — Playful, Glossy, Detailed Magical Charm Icons for Habit Trackers.
 * Crisp at 28px–64px with deep Orias ink outlines, juicy specular highlights & starlight accents.
 */
export function OriasHabitIcon({
  id,
  size = 44,
  animated = true,
  active = false,
  playKey = 0,
  className = '',
  style,
  ariaLabel,
  testId,
}: OriasHabitIconProps) {
  const rawId = useId();
  const uid = `hb-${rawId.replace(/:/g, '')}`;

  return (
    <svg
      key={playKey}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      data-testid={testId ?? `orias-habit-icon-${id}`}
      data-habit-id={id}
      data-active={active ? 'true' : 'false'}
      className={`inline-block shrink-0 select-none overflow-visible ${
        active && playKey > 0 ? 'orias-ico-pop' : ''
      } ${className}`}
      style={style}
    >
      {renderHabitArtwork(id, uid, animated)}
    </svg>
  );
}
