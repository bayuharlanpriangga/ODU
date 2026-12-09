import { ALL_COLOR_TOKENS, COLOR_FAMILIES, MOTION_TOKENS } from '@orias/ui';

/* ---------------- DEMO FORM VALIDATION (Web Docs) ---------------- */

export interface DemoFormInput {
  projectName: string;
  email: string;
  scope: string;
}

export interface DemoFormErrors {
  projectName?: string;
  email?: string;
}

export function validateDemoForm(input: DemoFormInput): {
  isValid: boolean;
  errors: DemoFormErrors;
} {
  const errors: DemoFormErrors = {};

  if (!input.projectName.trim() || input.projectName.trim().length < 3) {
    errors.projectName = 'Nama ruang kerja minimal 3 karakter.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim()) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Format email belum valid (contoh: tim@domain.id).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/* ---------------- EXPORT GENERATORS (TokenExportModal & ColorPage) ---------------- */

export const SCROLLBAR_CSS_SNIPPET = `/* Orias Gradient Scrollbar */
::-webkit-scrollbar { width: 12px; height: 12px; }
::-webkit-scrollbar-track {
  background: linear-gradient(180deg, #F4F5F8 0%, #E9ECF2 100%);
  border-left: 1px solid #D4DBE6;
}
::-webkit-scrollbar-thumb {
  background: linear-gradient(
    180deg,
    #5227CC 0%, #49A6F2 46%,
    #93D2FF 72%, #FFD426 100%
  );
  border: 2px solid #E9ECF2;
  border-radius: 3px;
}`;

export const ACTIVE_HIGHLIGHT_CSS_SNIPPET = `/* Orias Palette-Gradient Active Navigation & Tab Highlight */
.orias-nav-active,
.orias-tab-active {
  position: relative;
  color: #1A1429;
  border: 1px solid transparent;
  background-image:
    linear-gradient(96deg, #EFEAFE 0%, #E5F4FF 48%, #FFFFFF 72%, #FFF8D4 100%),
    linear-gradient(90deg, #5227CC 0%, #49A6F2 46%, #93D2FF 72%, #FFD426 100%);
  background-origin: border-box;
  background-clip: padding-box, border-box;
}
.orias-tab-active::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0; height: 2.5px;
  background: linear-gradient(90deg, #5227CC 0%, #49A6F2 46%, #93D2FF 72%, #FFD426 100%);
}`;

export function generateCssVariables(): string {
  const lines = [
    '/* Orias SaaS Design System — CSS Custom Properties */',
    ':root {',
    '  /* Tipografi */',
    '  --font-display: "Bricolage Grotesque", sans-serif;',
    '  --font-sans: "Plus Jakarta Sans", sans-serif;',
    '  --font-mono: "JetBrains Mono", monospace;',
    '',
  ];

  for (const family of COLOR_FAMILIES) {
    lines.push(`  /* ${family.title} (${family.allocation}) */`);
    for (const token of family.tokens) {
      lines.push(`  ${token.cssVar}: ${token.hex};`);
    }
    lines.push('');
  }

  lines.push('  /* Kurva Animasi (Motion) */');
  for (const motion of MOTION_TOKENS) {
    lines.push(`  ${motion.cssVar}: ${motion.curve};`);
  }

  lines.push('');
  lines.push('  /* Geometri Khas Chamfer */');
  lines.push(
    '  --orias-chamfer-sm: polygon(0 0, calc(100% - 9px) 0, 100% 9px, 100% 100%, 0 100%);'
  );
  lines.push(
    '  --orias-chamfer-md: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%);'
  );
  lines.push(
    '  --orias-chamfer-lg: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%);'
  );
  lines.push('');
  lines.push('  /* Scrollbar Gradien Gabungan Palet */');
  lines.push('  --orias-scrollbar-track: transparent;');
  lines.push(
    '  --orias-scrollbar-gradient-y: linear-gradient(180deg, #5227CC 0%, #49A6F2 46%, #93D2FF 72%, #FFD426 100%);'
  );
  lines.push(
    '  --orias-scrollbar-gradient-x: linear-gradient(90deg, #5227CC 0%, #49A6F2 46%, #93D2FF 72%, #FFD426 100%);'
  );
  lines.push('}');
  lines.push('');
  lines.push(SCROLLBAR_CSS_SNIPPET);
  lines.push('');
  lines.push(ACTIVE_HIGHLIGHT_CSS_SNIPPET);
  return lines.join('\n');
}

export function generateTailwindTheme(): string {
  const lines = [
    '/* Orias SaaS Design System — Tailwind CSS v4 @theme */',
    '@theme {',
    '  --font-display: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif;',
    '  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;',
    '  --font-mono: "JetBrains Mono", ui-monospace, monospace;',
    '',
  ];

  for (const token of ALL_COLOR_TOKENS) {
    lines.push(`  ${token.cssVar}: ${token.hex};`);
  }

  lines.push('');
  for (const motion of MOTION_TOKENS) {
    lines.push(`  ${motion.cssVar}: ${motion.curve};`);
  }

  lines.push('}');
  return lines.join('\n');
}

export function generateJsonTokens(): string {
  const payload = {
    system: 'Orias SaaS Design System',
    aesthetic: 'Presisi Bezel Perak & Chamfer 45°',
    typography: {
      display: 'Bricolage Grotesque',
      body: 'Plus Jakarta Sans',
      mono: 'JetBrains Mono',
    },
    colors: Object.fromEntries(
      COLOR_FAMILIES.map((fam) => [
        fam.id,
        Object.fromEntries(fam.tokens.map((t) => [t.id, t.hex])),
      ])
    ),
    motion: Object.fromEntries(
      MOTION_TOKENS.map((m) => [
        m.id,
        { curve: m.curve, durationMs: m.durationMs },
      ])
    ),
  };
  return JSON.stringify(payload, null, 2);
}
