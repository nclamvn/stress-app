/**
 * Design System Configuration
 *
 * Defines all design tokens for the Stress Relief app.
 * Style: Playful + Mint (calming, fresh, friendly)
 *
 * Usage:
 * - Import tokens directly: `import { colors, radii } from '@/lib/config/design-system'`
 * - Use theme object: `import { playfulMintTheme } from '@/lib/config/design-system'`
 * - Generate CSS vars: `import { generateCSSVariables } from '@/lib/config/design-system'`
 */

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/** Color scale from lightest (50) to darkest (900) */
export type ColorScale = {
  readonly 50: string;
  readonly 100: string;
  readonly 200: string;
  readonly 300: string;
  readonly 400: string;
  readonly 500: string;
  readonly 600: string;
  readonly 700: string;
  readonly 800: string;
  readonly 900: string;
};

/** All color palettes in the design system */
export type DesignColors = {
  readonly primary: ColorScale;      // Mint - main brand color
  readonly accentBlue: ColorScale;   // Sky blue - trust, calm
  readonly accentYellow: ColorScale; // Pastel yellow - warmth, hope
  readonly neutral: ColorScale;      // Grays for text, borders
  readonly success: ColorScale;      // Positive feedback
  readonly warning: ColorScale;      // Caution states
  readonly danger: ColorScale;       // Error, crisis states
};

/** Semantic color tokens for specific UI purposes */
export type SemanticColors = {
  readonly background: {
    readonly primary: string;
    readonly secondary: string;
    readonly tertiary: string;
    readonly inverse: string;
  };
  readonly text: {
    readonly primary: string;
    readonly secondary: string;
    readonly tertiary: string;
    readonly inverse: string;
    readonly link: string;
  };
  readonly border: {
    readonly default: string;
    readonly focus: string;
    readonly error: string;
  };
  readonly interactive: {
    readonly primary: string;
    readonly primaryHover: string;
    readonly primaryActive: string;
    readonly secondary: string;
    readonly secondaryHover: string;
  };
  readonly feedback: {
    readonly success: string;
    readonly successBg: string;
    readonly warning: string;
    readonly warningBg: string;
    readonly error: string;
    readonly errorBg: string;
    readonly info: string;
    readonly infoBg: string;
  };
  readonly stress: {
    readonly minimal: string;    // Very low stress
    readonly low: string;        // Low stress
    readonly moderate: string;   // Moderate stress
    readonly high: string;       // High stress
    readonly critical: string;   // Crisis level
  };
};

/** Border radius tokens */
export type DesignRadii = {
  readonly none: string;
  readonly sm: string;
  readonly md: string;
  readonly lg: string;
  readonly xl: string;
  readonly '2xl': string;
  readonly full: string;
};

/** Shadow tokens */
export type DesignShadows = {
  readonly none: string;
  readonly sm: string;
  readonly md: string;
  readonly lg: string;
  readonly xl: string;
  readonly inner: string;
  readonly focus: string;
};

/** Typography configuration */
export type DesignTypography = {
  readonly fontFamily: {
    readonly heading: string;
    readonly body: string;
    readonly mono: string;
  };
  readonly fontSize: {
    readonly xs: string;
    readonly sm: string;
    readonly base: string;
    readonly lg: string;
    readonly xl: string;
    readonly '2xl': string;
    readonly '3xl': string;
    readonly '4xl': string;
  };
  readonly fontWeight: {
    readonly normal: number;
    readonly medium: number;
    readonly semibold: number;
    readonly bold: number;
  };
  readonly lineHeight: {
    readonly tight: string;
    readonly normal: string;
    readonly relaxed: string;
  };
};

/** Spacing scale */
export type DesignSpacing = {
  readonly 0: string;
  readonly 1: string;
  readonly 2: string;
  readonly 3: string;
  readonly 4: string;
  readonly 5: string;
  readonly 6: string;
  readonly 8: string;
  readonly 10: string;
  readonly 12: string;
  readonly 16: string;
  readonly 20: string;
  readonly 24: string;
};

/** Animation/transition configuration */
export type DesignMotion = {
  readonly duration: {
    readonly fast: string;
    readonly normal: string;
    readonly slow: string;
  };
  readonly easing: {
    readonly default: string;
    readonly in: string;
    readonly out: string;
    readonly inOut: string;
    readonly bounce: string;
  };
};

/** Complete theme configuration */
export type AppTheme = {
  readonly name: string;
  readonly mode: 'light' | 'dark';
  readonly colors: DesignColors;
  readonly semanticColors: SemanticColors;
  readonly radii: DesignRadii;
  readonly shadows: DesignShadows;
  readonly typography: DesignTypography;
  readonly spacing: DesignSpacing;
  readonly motion: DesignMotion;
};

// ============================================================================
// COLOR PALETTES
// ============================================================================

/** Mint green - Primary brand color (calming, fresh) */
export const primaryColors: ColorScale = {
  50: '#ECFDF5',
  100: '#D1FAE5',
  200: '#A7F3D0',
  300: '#6EE7B7',
  400: '#34D399',
  500: '#10B981',
  600: '#059669',
  700: '#047857',
  800: '#065F46',
  900: '#064E3B',
} as const;

/** Sky blue - Accent for trust and calm */
export const accentBlueColors: ColorScale = {
  50: '#F0F9FF',
  100: '#E0F2FE',
  200: '#BAE6FD',
  300: '#7DD3FC',
  400: '#38BDF8',
  500: '#0EA5E9',
  600: '#0284C7',
  700: '#0369A1',
  800: '#075985',
  900: '#0C4A6E',
} as const;

/** Pastel yellow - Warmth and hope */
export const accentYellowColors: ColorScale = {
  50: '#FEFCE8',
  100: '#FEF9C3',
  200: '#FEF08A',
  300: '#FDE047',
  400: '#FACC15',
  500: '#EAB308',
  600: '#CA8A04',
  700: '#A16207',
  800: '#854D0E',
  900: '#713F12',
} as const;

/** Neutral grays */
export const neutralColors: ColorScale = {
  50: '#FAFAFA',
  100: '#F5F5F5',
  200: '#E5E5E5',
  300: '#D4D4D4',
  400: '#A3A3A3',
  500: '#737373',
  600: '#525252',
  700: '#404040',
  800: '#262626',
  900: '#171717',
} as const;

/** Success green */
export const successColors: ColorScale = {
  50: '#F0FDF4',
  100: '#DCFCE7',
  200: '#BBF7D0',
  300: '#86EFAC',
  400: '#4ADE80',
  500: '#22C55E',
  600: '#16A34A',
  700: '#15803D',
  800: '#166534',
  900: '#14532D',
} as const;

/** Warning amber */
export const warningColors: ColorScale = {
  50: '#FFFBEB',
  100: '#FEF3C7',
  200: '#FDE68A',
  300: '#FCD34D',
  400: '#FBBF24',
  500: '#F59E0B',
  600: '#D97706',
  700: '#B45309',
  800: '#92400E',
  900: '#78350F',
} as const;

/** Danger/Error red */
export const dangerColors: ColorScale = {
  50: '#FEF2F2',
  100: '#FEE2E2',
  200: '#FECACA',
  300: '#FCA5A5',
  400: '#F87171',
  500: '#EF4444',
  600: '#DC2626',
  700: '#B91C1C',
  800: '#991B1B',
  900: '#7F1D1D',
} as const;

/** All color palettes */
export const colors: DesignColors = {
  primary: primaryColors,
  accentBlue: accentBlueColors,
  accentYellow: accentYellowColors,
  neutral: neutralColors,
  success: successColors,
  warning: warningColors,
  danger: dangerColors,
} as const;

// ============================================================================
// SEMANTIC COLORS
// ============================================================================

export const semanticColors: SemanticColors = {
  background: {
    primary: '#FFFFFF',
    secondary: neutralColors[50],
    tertiary: neutralColors[100],
    inverse: neutralColors[900],
  },
  text: {
    primary: neutralColors[900],
    secondary: neutralColors[600],
    tertiary: neutralColors[400],
    inverse: '#FFFFFF',
    link: primaryColors[600],
  },
  border: {
    default: neutralColors[200],
    focus: primaryColors[500],
    error: dangerColors[500],
  },
  interactive: {
    primary: primaryColors[500],
    primaryHover: primaryColors[600],
    primaryActive: primaryColors[700],
    secondary: primaryColors[100],
    secondaryHover: primaryColors[200],
  },
  feedback: {
    success: successColors[600],
    successBg: successColors[50],
    warning: warningColors[600],
    warningBg: warningColors[50],
    error: dangerColors[600],
    errorBg: dangerColors[50],
    info: accentBlueColors[600],
    infoBg: accentBlueColors[50],
  },
  // Stress level visualization colors
  stress: {
    minimal: primaryColors[300],   // Light mint - very calm
    low: primaryColors[400],       // Mint - calm
    moderate: accentYellowColors[400], // Yellow - caution
    high: warningColors[500],      // Orange - high alert
    critical: dangerColors[500],   // Red - crisis
  },
} as const;

// ============================================================================
// DESIGN TOKENS
// ============================================================================

/** Border radius - Playful style uses larger, softer radii */
export const radii: DesignRadii = {
  none: '0',
  sm: '0.375rem',    // 6px
  md: '0.5rem',      // 8px
  lg: '0.75rem',     // 12px
  xl: '1rem',        // 16px - default for cards
  '2xl': '1.5rem',   // 24px - for prominent elements
  full: '9999px',    // Pills, avatars
} as const;

/** Shadows - Soft, mint-tinted for playful feel */
export const shadows: DesignShadows = {
  none: 'none',
  sm: '0 1px 2px 0 rgba(16, 185, 129, 0.05)',
  md: '0 4px 6px -1px rgba(16, 185, 129, 0.07), 0 2px 4px -2px rgba(16, 185, 129, 0.05)',
  lg: '0 10px 15px -3px rgba(16, 185, 129, 0.08), 0 4px 6px -4px rgba(16, 185, 129, 0.05)',
  xl: '0 20px 25px -5px rgba(16, 185, 129, 0.1), 0 8px 10px -6px rgba(16, 185, 129, 0.05)',
  inner: 'inset 0 2px 4px 0 rgba(16, 185, 129, 0.05)',
  focus: `0 0 0 3px ${primaryColors[200]}`,
} as const;

/** Typography */
export const typography: DesignTypography = {
  fontFamily: {
    heading: '"Poppins", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    body: '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
  fontSize: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75',
  },
} as const;

/** Spacing scale (4px base) */
export const spacing: DesignSpacing = {
  0: '0',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  5: '1.25rem',   // 20px
  6: '1.5rem',    // 24px
  8: '2rem',      // 32px
  10: '2.5rem',   // 40px
  12: '3rem',     // 48px
  16: '4rem',     // 64px
  20: '5rem',     // 80px
  24: '6rem',     // 96px
} as const;

/** Motion/Animation */
export const motion: DesignMotion = {
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
  },
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },
} as const;

// ============================================================================
// THEME OBJECT
// ============================================================================

/** Complete Playful Mint theme */
export const playfulMintTheme: AppTheme = {
  name: 'playful-mint',
  mode: 'light',
  colors,
  semanticColors,
  radii,
  shadows,
  typography,
  spacing,
  motion,
} as const;

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Generates CSS custom properties from the theme
 * Useful for injecting into :root or a theme provider
 */
export function generateCSSVariables(theme: AppTheme = playfulMintTheme): string {
  const vars: string[] = [];

  // Color palettes
  Object.entries(theme.colors).forEach(([paletteName, scale]) => {
    Object.entries(scale).forEach(([shade, value]) => {
      vars.push(`--color-${paletteName}-${shade}: ${value};`);
    });
  });

  // Semantic colors (flattened)
  const flattenObject = (obj: object, prefix = ''): void => {
    Object.entries(obj).forEach(([key, value]) => {
      const varName = prefix ? `${prefix}-${key}` : key;
      if (typeof value === 'string') {
        vars.push(`--${varName}: ${value};`);
      } else if (typeof value === 'object') {
        flattenObject(value, varName);
      }
    });
  };
  flattenObject(theme.semanticColors, 'semantic');

  // Radii
  Object.entries(theme.radii).forEach(([name, value]) => {
    vars.push(`--radius-${name}: ${value};`);
  });

  // Shadows
  Object.entries(theme.shadows).forEach(([name, value]) => {
    vars.push(`--shadow-${name}: ${value};`);
  });

  // Typography
  Object.entries(theme.typography.fontFamily).forEach(([name, value]) => {
    vars.push(`--font-${name}: ${value};`);
  });
  Object.entries(theme.typography.fontSize).forEach(([name, value]) => {
    vars.push(`--text-${name}: ${value};`);
  });

  // Spacing
  Object.entries(theme.spacing).forEach(([name, value]) => {
    vars.push(`--space-${name}: ${value};`);
  });

  // Motion
  Object.entries(theme.motion.duration).forEach(([name, value]) => {
    vars.push(`--duration-${name}: ${value};`);
  });
  Object.entries(theme.motion.easing).forEach(([name, value]) => {
    vars.push(`--easing-${name}: ${value};`);
  });

  return vars.join('\n');
}

/**
 * Get stress level color based on score
 * @param score - Stress score (0-21 for GAD-7, etc.)
 * @param maxScore - Maximum possible score
 */
export function getStressLevelColor(score: number, maxScore: number = 21): string {
  const percentage = score / maxScore;

  if (percentage < 0.24) return semanticColors.stress.minimal;
  if (percentage < 0.43) return semanticColors.stress.low;
  if (percentage < 0.62) return semanticColors.stress.moderate;
  if (percentage < 0.81) return semanticColors.stress.high;
  return semanticColors.stress.critical;
}

/**
 * Get stress level label based on score
 */
export function getStressLevelLabel(score: number, maxScore: number = 21): string {
  const percentage = score / maxScore;

  if (percentage < 0.24) return 'Rất nhẹ';
  if (percentage < 0.43) return 'Nhẹ';
  if (percentage < 0.62) return 'Trung bình';
  if (percentage < 0.81) return 'Cao';
  return 'Rất cao';
}

// Default export
export default playfulMintTheme;
