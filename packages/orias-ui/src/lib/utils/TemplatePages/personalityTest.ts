/**
 * Pure psychometric scoring, 7-point Likert scale tokens, 16 Orias MBTI archetypes,
 * and default question bank for OriasPersonalityTest template.
 */

export type OriasPersonalityAnswerStyle =
  | 'crystal-scale'
  | 'astral-compass'
  | 'elixir-meter';

export type OriasLikertValue = 3 | 2 | 1 | 0 | -1 | -2 | -3;

export interface OriasPersonalityPole {
  code: string;
  label: string;
  color: string;
}

export interface OriasPersonalityDimension {
  id: string;
  name: string;
  leftPole: OriasPersonalityPole;
  rightPole: OriasPersonalityPole;
}

export interface OriasPersonalityQuestion {
  id: string;
  dimensionId: string;
  prompt: string;
  tag?: string;
  /** `1` means agreeing (+3) favors leftPole; `-1` means agreeing (+3) favors rightPole */
  direction?: 1 | -1;
}

export interface OriasPersonalityArchetype {
  code: string;
  title: string;
  tagline: string;
  summary: string;
  strengths: readonly string[];
  realm: string;
  accentColor: string;
}

export interface OriasDimensionScore {
  dimension: OriasPersonalityDimension;
  leftPct: number;
  rightPct: number;
  dominant: 'left' | 'right';
  dominantCode: string;
  dominantLabel: string;
}

export interface OriasPersonalityResult {
  typeCode: string;
  archetype: OriasPersonalityArchetype;
  dimensions: OriasDimensionScore[];
  answeredCount: number;
  totalCount: number;
}

export interface OriasLikertOption {
  value: OriasLikertValue;
  keyHint: string;
  shortLabel: string;
  fullLabel: string;
  side: 'agree' | 'neutral' | 'disagree';
  /** Visual crystal size weight 1..3 */
  weight: 1 | 2 | 3;
  /** Scale tilt in degrees for Crystal Scale */
  tiltDeg: number;
  /** Compass angle in degrees (-72..+72 from top center) */
  compassDeg: number;
}

export const ORIAS_LIKERT_OPTIONS: readonly OriasLikertOption[] = [
  {
    value: -3,
    keyHint: '1',
    shortLabel: 'Sangat Tidak',
    fullLabel: 'Sangat Tidak Setuju',
    side: 'disagree',
    weight: 3,
    tiltDeg: -13,
    compassDeg: -72,
  },
  {
    value: -2,
    keyHint: '2',
    shortLabel: 'Tidak Setuju',
    fullLabel: 'Tidak Setuju',
    side: 'disagree',
    weight: 2,
    tiltDeg: -8.5,
    compassDeg: -48,
  },
  {
    value: -1,
    keyHint: '3',
    shortLabel: 'Agak Tidak',
    fullLabel: 'Agak Tidak Setuju',
    side: 'disagree',
    weight: 1,
    tiltDeg: -4,
    compassDeg: -24,
  },
  {
    value: 0,
    keyHint: '4',
    shortLabel: 'Netral',
    fullLabel: 'Netral / Seimbang',
    side: 'neutral',
    weight: 1,
    tiltDeg: 0,
    compassDeg: 0,
  },
  {
    value: 1,
    keyHint: '5',
    shortLabel: 'Agak Setuju',
    fullLabel: 'Agak Setuju',
    side: 'agree',
    weight: 1,
    tiltDeg: 4,
    compassDeg: 24,
  },
  {
    value: 2,
    keyHint: '6',
    shortLabel: 'Setuju',
    fullLabel: 'Setuju',
    side: 'agree',
    weight: 2,
    tiltDeg: 8.5,
    compassDeg: 48,
  },
  {
    value: 3,
    keyHint: '7',
    shortLabel: 'Sangat Setuju',
    fullLabel: 'Sangat Setuju',
    side: 'agree',
    weight: 3,
    tiltDeg: 13,
    compassDeg: 72,
  },
] as const;

export const ORIAS_DEFAULT_MBTI_DIMENSIONS: readonly OriasPersonalityDimension[] = [
  {
    id: 'EI',
    name: 'Arah Energi',
    leftPole: { code: 'E', label: 'Ekstrovert', color: '#5227CC' },
    rightPole: { code: 'I', label: 'Introvert', color: '#49A6F2' },
  },
  {
    id: 'SN',
    name: 'Cara Melihat Dunia',
    leftPole: { code: 'N', label: 'Intuitif', color: '#7C5AF0' },
    rightPole: { code: 'S', label: 'Observan', color: '#0A549E' },
  },
  {
    id: 'TF',
    name: 'Pengambilan Keputusan',
    leftPole: { code: 'F', label: 'Perasa', color: '#E5B800' },
    rightPole: { code: 'T', label: 'Pemikir', color: '#5227CC' },
  },
  {
    id: 'JP',
    name: 'Ritme & Rencana',
    leftPole: { code: 'J', label: 'Terstruktur', color: '#49A6F2' },
    rightPole: { code: 'P', label: 'Fleksibel', color: '#7C5AF0' },
  },
] as const;

export const ORIAS_DEFAULT_MBTI_QUESTIONS: readonly OriasPersonalityQuestion[] = [
  {
    id: 'q1',
    dimensionId: 'EI',
    tag: 'Arah Energi',
    prompt: 'Bertemu orang baru dan berdiskusi di keramaian membuat energiku terasa penuh kembali.',
    direction: 1,
  },
  {
    id: 'q2',
    dimensionId: 'SN',
    tag: 'Imajinasi & Pola',
    prompt: 'Aku lebih sering membayangkan kemungkinan masa depan dan makna tersembunyi daripada detail fakta saat ini.',
    direction: 1,
  },
  {
    id: 'q3',
    dimensionId: 'TF',
    tag: 'Hati & Logika',
    prompt: 'Saat membuat keputusan penting, dampak emosional terhadap orang lain lebih utama bagiku daripada efisiensi murni.',
    direction: 1,
  },
  {
    id: 'q4',
    dimensionId: 'JP',
    tag: 'Ritme Hidup',
    prompt: 'Aku merasa jauh lebih tenang ketika jadwal harian dan daftar tugasku sudah tersusun rapi sebelumnya.',
    direction: 1,
  },
  {
    id: 'q5',
    dimensionId: 'EI',
    tag: 'Ruang Pribadi',
    prompt: 'Setelah seharian beraktivitas sosial, aku wajib punya waktu menyendiri yang tenang agar tidak kelelahan.',
    direction: -1,
  },
  {
    id: 'q6',
    dimensionId: 'SN',
    tag: 'Realitas Praktis',
    prompt: 'Aku lebih percaya pada langkah nyata yang sudah terbukti berhasil dibandingkan teori abstrak yang belum diuji.',
    direction: -1,
  },
  {
    id: 'q7',
    dimensionId: 'TF',
    tag: 'Objektivitas',
    prompt: 'Dalam perdebatan, kebenaran objektif dan konsistensi logika lebih penting daripada menjaga suasana tetap manis.',
    direction: -1,
  },
  {
    id: 'q8',
    dimensionId: 'JP',
    tag: 'Spontanitas',
    prompt: 'Aku menikmati ruang spontanitas dan sering mendapat ide terbaik justru saat mendekati tenggat waktu.',
    direction: -1,
  },
  {
    id: 'q9',
    dimensionId: 'EI',
    tag: 'Inisiatif Sosial',
    prompt: 'Di kelompok baru, aku biasanya yang lebih dulu membuka obrolan atau mencairkan suasana.',
    direction: 1,
  },
  {
    id: 'q10',
    dimensionId: 'SN',
    tag: 'Visi Kreatif',
    prompt: 'Aku senang menghubungkan ide-ide yang tampak tidak berkaitan menjadi sebuah konsep baru yang unik.',
    direction: 1,
  },
  {
    id: 'q11',
    dimensionId: 'TF',
    tag: 'Empati',
    prompt: 'Aku mudah menangkap perubahan suasana hati orang di sekitarku meski mereka tidak mengatakannya.',
    direction: 1,
  },
  {
    id: 'q12',
    dimensionId: 'JP',
    tag: 'Ketuntasan',
    prompt: 'Aku lebih suka menyelesaikan satu pekerjaan sampai tuntas sebelum mulai bersantai atau berpindah ke hal lain.',
    direction: 1,
  },
] as const;

export const ORIAS_MBTI_ARCHETYPES: Record<string, OriasPersonalityArchetype> = {
  INFJ: {
    code: 'INFJ',
    title: 'Sang Penjaga Bintang',
    tagline: 'Visioner lembut dengan intuisi mendalam dan empati tulus.',
    summary:
      'Kamu melihat pola tersembunyi di balik perasaan manusia dan selalu terdorong menciptakan makna yang membawa kebaikan jangka panjang.',
    strengths: ['Intuisi Tajam', 'Empati Mendalam', 'Visi Jangka Panjang', 'Tenang & Reflektif'],
    realm: 'Ordo Astral',
    accentColor: '#5227CC',
  },
  INFP: {
    code: 'INFP',
    title: 'Penyair Cahaya Bulan',
    tagline: 'Idealis kreatif yang setia pada nilai hati dan keaslian diri.',
    summary:
      'Dunia batinmu kaya imajinasi dan kehangatan. Kamu peka terhadap keindahan kecil dan mampu menginspirasi lewat karya yang jujur.',
    strengths: ['Kreativitas Orisinal', 'Autentik', 'Peka Perasaan', 'Berpikiran Terbuka'],
    realm: 'Taman Mimpi',
    accentColor: '#7C5AF0',
  },
  ENFJ: {
    code: 'ENFJ',
    title: 'Pemimpin Aurora',
    tagline: 'Karismatik hangat yang menyalakan potensi terbaik di sekitar.',
    summary:
      'Kamu secara alami merangkul orang lain, menyatukan visi bersama, dan menghadirkan energi positif yang mendorong pertumbuhan tim.',
    strengths: ['Komunikasi Hangat', 'Kepemimpinan Alami', 'Penggerak Tim', 'Suportif'],
    realm: 'Menara Cahaya',
    accentColor: '#5227CC',
  },
  ENFP: {
    code: 'ENFP',
    title: 'Pengelana Komet',
    tagline: 'Antusias, penuh ide segar, dan pembawa keceriaan spontan.',
    summary:
      'Setiap hari bagimu adalah petualangan penuh kemungkinan. Kamu cepat menjalin koneksi dan menyulut semangat baru ke setiap proyek.',
    strengths: ['Ide Melimpah', 'Ceria & Ekspresif', 'Adaptif', 'Mudah Akrab'],
    realm: 'Langit Komet',
    accentColor: '#FFD426',
  },
  INTJ: {
    code: 'INTJ',
    title: 'Arsitek Konstelasi',
    tagline: 'Pemikir strategis yang merancang sistem masa depan dengan presisi.',
    summary:
      'Kamu memadukan imajinasi visioner dengan logika tajam. Sekali menetapkan tujuan, kamu menyusun peta langkah paling efektif untuk mencapainya.',
    strengths: ['Strategi Tajam', 'Mandiri', 'Analitis', 'Fokus Tujuan'],
    realm: 'Observatorium Kristal',
    accentColor: '#3B1899',
  },
  INTP: {
    code: 'INTP',
    title: 'Alkemis Logika',
    tagline: 'Penjelajah gagasan yang gemar membedah cara kerja semesta.',
    summary:
      'Rasa ingin tahumu tak pernah habis. Kamu melihat hubungan logis yang luput dari orang lain dan merangkai solusi inovatif tanpa terikat aturan lama.',
    strengths: ['Analisis Mendalam', 'Inovatif', 'Objektif', 'Cepat Belajar'],
    realm: 'Laboratorium Prisma',
    accentColor: '#49A6F2',
  },
  ENTJ: {
    code: 'ENTJ',
    title: 'Komandan Prisma',
    tagline: 'Tegas, berorientasi hasil, dan piawai mengubah visi jadi nyata.',
    summary:
      'Kamu melihat tantangan besar sebagai peluang strategis. Kejelasan arah dan ketegasanmu membantu tim bergerak cepat dan terukur.',
    strengths: ['Eksekusi Cepat', 'Visi Jelas', 'Tegas', 'Pengambil Keputusan'],
    realm: 'Benteng Amethyst',
    accentColor: '#5227CC',
  },
  ENTP: {
    code: 'ENTP',
    title: 'Pencetus Kilat',
    tagline: 'Cerdas, lincah berargumen, dan penuh terobosan tak terduga.',
    summary:
      'Kamu menyukai tantangan intelektual dan senang menguji ide dari segala sudut. Kelincahan berpikirmu sering melahirkan inovasi brilian.',
    strengths: ['Berpikir Lateral', 'Cepat Tanggap', 'Berani Eksperimen', 'Persuasif'],
    realm: 'Atelier Kilat',
    accentColor: '#49A6F2',
  },
  ISTJ: {
    code: 'ISTJ',
    title: 'Penjaga Kronik',
    tagline: 'Andal, teliti, dan menjaga standar kualitas dengan konsisten.',
    summary:
      'Kamu adalah tulang punggung yang bisa diandalkan. Keteraturan, tanggung jawab, dan ketelitianmu membuat setiap rencana berjalan mulus.',
    strengths: ['Sangat Andal', 'Teliti', 'Terorganisir', 'Komitmen Tinggi'],
    realm: 'Arsip Perak',
    accentColor: '#0A549E',
  },
  ISFJ: {
    code: 'ISFJ',
    title: 'Pelindung Embun',
    tagline: 'Setia, penuh perhatian, dan mencipta rasa aman bagi sesama.',
    summary:
      'Kamu mengingat detail kecil tentang orang yang kamu pedulikan dan hadir dengan dukungan nyata yang menenangkan tanpa banyak pamrih.',
    strengths: ['Penuh Perhatian', 'Sabar & Setia', 'Praktis', 'Menenangkan'],
    realm: 'Lembah Embun',
    accentColor: '#49A6F2',
  },
  ESTJ: {
    code: 'ESTJ',
    title: 'Kurator Tata Surya',
    tagline: 'Terstruktur, sigap mengoordinasi, dan menjaga ketertiban nyata.',
    summary:
      'Kamu membawa kejelasan di tengah kekacauan. Dengan standar yang jelas dan etos kerja kuat, kamu memastikan setiap target tercapai tepat waktu.',
    strengths: ['Manajemen Rapi', 'Disiplin', 'Langsung pada Inti', 'Bertanggung Jawab'],
    realm: 'Balai Kristal',
    accentColor: '#0A549E',
  },
  ESFJ: {
    code: 'ESFJ',
    title: 'Harmoni Lentera',
    tagline: 'Ramah, kooperatif, dan ahli menjaga kehangatan komunitas.',
    summary:
      'Kamu senang melihat semua orang merasa diterima dan dihargai. Kepedulian sosialmu menjadikan lingkungan kerja maupun pertemanan terasa hidup.',
    strengths: ['Ramah & Akrab', 'Kolaboratif', 'Peduli Detail Sosial', 'Suportif'],
    realm: 'Alun-Alun Lentera',
    accentColor: '#E5B800',
  },
  ISTP: {
    code: 'ISTP',
    title: 'Perajin Mekanik Kristal',
    tagline: 'Tenang di bawah tekanan, taktis, dan jago memecahkan masalah nyata.',
    summary:
      'Kamu belajar paling cepat lewat praktik langsung. Saat situasi genting, kepala dinginmu menemukan cara paling efisien untuk membereskannya.',
    strengths: ['Tenang & Taktis', 'Hands-On', 'Efisien', 'Mandiri'],
    realm: 'Bengkel Kristal',
    accentColor: '#0A549E',
  },
  ISFP: {
    code: 'ISFP',
    title: 'Pelukis Pelangi Es',
    tagline: 'Estetis, lembut, dan menikmati momen hidup dengan sepenuh rasa.',
    summary:
      'Kamu memiliki selera visual dan kepekaan rasa yang tinggi. Kamu mengekspresikan diri lewat tindakan hangat, gaya unik, dan ketenangan yang memikat.',
    strengths: ['Rasa Estetis Tinggi', 'Hangat & Tulus', 'Fleksibel', 'Hadir di Momen'],
    realm: 'Galeri Es',
    accentColor: '#7C5AF0',
  },
  ESTP: {
    code: 'ESTP',
    title: 'Penakluk Meteor',
    tagline: 'Berani bertindak, energik, dan jeli menangkap peluang langsung.',
    summary:
      'Kamu hidup di garda depan aksi. Daripada terlalu lama menimbang teori, kamu langsung bergerak, beradaptasi cepat, dan membawa energi penuh adrenalin.',
    strengths: ['Sigap Bertindak', 'Berani', 'Cerdas Situasional', 'Penuh Energi'],
    realm: 'Arena Meteor',
    accentColor: '#E5B800',
  },
  ESFP: {
    code: 'ESFP',
    title: 'Bintang Panggung Citrine',
    tagline: 'Spontan, hangat, dan selalu menghidupkan suasana di mana pun berada.',
    summary:
      'Kehadiranmu membawa tawa dan keakraban instan. Kamu jeli melihat sisi menyenangkan dari hidup dan senang berbagi kebahagiaan dengan orang sekitar.',
    strengths: ['Menghidupkan Suasana', 'Optimis', 'Spontan', 'Hangat'],
    realm: 'Festival Citrine',
    accentColor: '#FFD426',
  },
};

/**
 * Resolves a personality archetype profile for any computed typeCode, with graceful fallback.
 */
export function resolvePersonalityArchetype(
  typeCode: string,
  customArchetypes?: Record<string, OriasPersonalityArchetype>
): OriasPersonalityArchetype {
  const key = typeCode.toUpperCase();
  if (customArchetypes?.[key]) return customArchetypes[key];
  if (ORIAS_MBTI_ARCHETYPES[key]) return ORIAS_MBTI_ARCHETYPES[key];
  return {
    code: key || 'ORIAS',
    title: 'Penjelajah Prisma Unik',
    tagline: 'Kombinasi karakter seimbang dengan potensi kreatif lintas dimensi.',
    summary:
      'Pola jawabanmu membentuk spektrum kepribadian yang adaptif dan seimbang — mampu menyesuaikan energi sesuai konteks dan tujuanmu.',
    strengths: ['Adaptif', 'Seimbang', 'Reflektif', 'Kreatif'],
    realm: 'Astral Atelier',
    accentColor: '#5227CC',
  };
}

/**
 * Computes normalized bipolar dimension percentages and combined personality type code.
 */
export function computePersonalityScores(
  dimensions: readonly OriasPersonalityDimension[],
  questions: readonly OriasPersonalityQuestion[],
  answers: Readonly<Record<string, OriasLikertValue>>,
  customArchetypes?: Record<string, OriasPersonalityArchetype>
): OriasPersonalityResult {
  const dimScores: OriasDimensionScore[] = dimensions.map((dim) => {
    const dimQuestions = questions.filter((q) => q.dimensionId === dim.id);
    let netScore = 0;
    let maxPossible = 0;

    for (const q of dimQuestions) {
      const ans = answers[q.id];
      if (ans === undefined) continue;
      const dir = q.direction ?? 1;
      netScore += ans * dir;
      maxPossible += 3;
    }

    const normalized = maxPossible > 0 ? netScore / maxPossible : 0; // -1..+1
    const leftPct = Math.round(50 + normalized * 50);
    const boundedLeft = Math.min(99, Math.max(1, leftPct));
    const rightPct = 100 - boundedLeft;
    const dominant: 'left' | 'right' = boundedLeft >= 50 ? 'left' : 'right';

    return {
      dimension: dim,
      leftPct: boundedLeft,
      rightPct,
      dominant,
      dominantCode: dominant === 'left' ? dim.leftPole.code : dim.rightPole.code,
      dominantLabel: dominant === 'left' ? dim.leftPole.label : dim.rightPole.label,
    };
  });

  const typeCode = dimScores.map((d) => d.dominantCode).join('');
  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;

  return {
    typeCode,
    archetype: resolvePersonalityArchetype(typeCode, customArchetypes),
    dimensions: dimScores,
    answeredCount,
    totalCount: questions.length,
  };
}

/**
 * Clamps the horizontal center position of the floating Kaca Magis (scrying preview lens)
 * inside its trail container while letting the energy beam remain anchored to `nodeCenterX`.
 */
export function clampScryingLensX(
  nodeCenterX: number,
  containerWidth: number,
  lensWidth: number,
  edgePadding = 10
): number {
  if (containerWidth <= 0) return nodeCenterX;
  const effectiveHalf = Math.min(lensWidth / 2, Math.max(0, containerWidth / 2 - edgePadding));
  const minX = edgePadding + effectiveHalf;
  const maxX = Math.max(minX, containerWidth - edgePadding - effectiveHalf);
  return Math.min(maxX, Math.max(minX, nodeCenterX));
}

/**
 * Finds the next unanswered question index starting after `afterIndex` (wrapping around to 0).
 * Returns -1 when every question has been answered.
 */
export function findNextUnansweredIndex(
  questions: readonly OriasPersonalityQuestion[],
  answers: Readonly<Record<string, OriasLikertValue>>,
  afterIndex = -1
): number {
  const total = questions.length;
  if (total === 0) return -1;
  for (let offset = 1; offset <= total; offset += 1) {
    const idx = (afterIndex + offset + total) % total;
    if (answers[questions[idx].id] === undefined) {
      return idx;
    }
  }
  return -1;
}

export interface OriasCloudSpherePoint {
  index: number;
  x: number;
  y: number;
  z: number;
  /** Organic radial multiplier (0.82..1.08) so tiles nestle naturally at varied depths inside cloud puffs */
  radialFactor: number;
}

export interface OriasProjectedSpherePoint {
  /** Horizontal offset from sphere center in pixels */
  sx: number;
  /** Vertical offset from sphere center in pixels */
  sy: number;
  /** Rotated normalized depth (-1.1 far back .. +1.1 front) */
  sz: number;
  /** Perspective scale factor */
  scale: number;
  /** Normalized depth in [0, 1] where 1 is closest to viewer */
  depthNorm: number;
}

/**
 * Generates deterministic 3D Golden-Angle Fibonacci sphere coordinates for any number of questions
 * (scales cleanly from 12 to hundreds of questions with natural depth nesting inside volumetric clouds).
 */
export function buildCloudSphereNodes(count: number): OriasCloudSpherePoint[] {
  const safeCount = Math.max(0, Math.floor(count));
  if (safeCount === 0) return [];
  if (safeCount === 1) {
    return [{ index: 0, x: 0, y: 0, z: 1, radialFactor: 1 }];
  }

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const points: OriasCloudSpherePoint[] = [];

  for (let i = 0; i < safeCount; i += 1) {
    // Keep poles slightly inset so tiles never bunch awkwardly at exact +/-90deg
    const y = 1 - ((i + 0.5) / safeCount) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;
    // Deterministic organic radial offset so crystals tuck between cloud layers
    const jitter = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
    const frac = jitter - Math.floor(jitter);
    const radialFactor = 0.86 + frac * 0.2;

    points.push({ index: i, x, y, z, radialFactor });
  }

  return points;
}

/**
 * Rotates a 3D sphere point by yaw (`rotY`) then pitch (`rotX`) and applies perspective projection.
 */
export function projectSpherePoint(
  point: Pick<OriasCloudSpherePoint, 'x' | 'y' | 'z' | 'radialFactor'>,
  rotX: number,
  rotY: number,
  radiusPx: number,
  fovPx = 680
): OriasProjectedSpherePoint {
  const r = radiusPx * point.radialFactor;
  const px = point.x * r;
  const py = point.y * r;
  const pz = point.z * r;

  // Yaw around Y axis
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = px * cosY + pz * sinY;
  const z1 = -px * sinY + pz * cosY;

  // Pitch around X axis
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = py * cosX - z1 * sinX;
  const z2 = py * sinX + z1 * cosX;

  const safeDenom = Math.max(120, fovPx - z2);
  const scale = fovPx / safeDenom;
  const sx = x1 * scale;
  const sy = y2 * scale;
  const sz = radiusPx > 0 ? z2 / radiusPx : 0;
  const depthNorm = Math.min(1, Math.max(0, (sz + 1.08) / 2.16));

  return { sx, sy, sz, scale, depthNorm };
}

/**
 * Computes `(rotX, rotY)` angles that smoothly spin the 3D cloud sphere so `point` faces the viewer (+Z).
 */
export function computeTargetRotationForPoint(
  point: Pick<OriasCloudSpherePoint, 'x' | 'y' | 'z'>
): { rotX: number; rotY: number } {
  const rotY = -Math.atan2(point.x, point.z);
  const horiz = Math.hypot(point.x, point.z);
  const rotX = Math.atan2(point.y, horiz);
  return { rotX, rotY };
}
