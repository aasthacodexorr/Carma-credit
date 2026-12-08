/* =========================
   Global Color Palette
   Single source of truth for all colors used throughout the application.
   
   Usage:
   - Import specific colors: import { COLORS } from '@/lib/colors'
   - Use in components: className={`bg-[${COLORS.primary.green}]`}
   - Use in Tailwind config: Add to theme.extend.colors
   
   All colors centralized here to enable easy theming and brand color updates.
========================= */

export const COLORS = {
  // ═══════════════════════════════════════════════════════════════════════════
  // PRIMARY / BRAND COLORS
  // ═══════════════════════════════════════════════════════════════════════════
  primary: {
    // Signature Orange - primary buttons and accents
    green: '#FF6B35',
    greenLight: '#FFF0E8',
    greenMedium: '#FF6B35',
    // Deep Petrol Blue - headlines, typography, secondary buttons, footer
    greenDark: '#002D42',
    green2: '#FF6B35',
    green3: '#002D42',
    greenAlt: '#FF6B35',
    greenAlpha: 'rgba(255, 107, 53, 0.25)',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // NEUTRAL / GRAY COLORS
  // ═══════════════════════════════════════════════════════════════════════════
  neutral: {
    white: '#ffffff',          // Pure white
    offWhite: '#F3F3F3',       // Alternate section backgrounds (Light Grey)
    lightGray: '#F3F3F3',      // Light grey backgrounds
    lightGray2: '#F3F3F3',     // Card / section backgrounds
    mediumGray: '#dadada',     // Borders, separators
    mediumGray2: '#e2e2e2',    // Review borders
    mediumGray3: '#555555',    // Supporting copy
    mediumDarkGray: '#555555', // Labels, badges
    darkGray: '#002D42',       // Deep Petrol Blue headings
    darkGray2: '#002D42',      // Deep Petrol Blue text
    darkGray3: '#555555',      // Body Text Grey
    darkGray4: '#555555',      // Supporting copy
    charcoal: '#002D42',       // Footer background (Deep Petrol Blue)
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BACKGROUND COLORS
  // ═══════════════════════════════════════════════════════════════════════════
  background: {
    primary: '#ffffff',        // Pure White main background
    secondary: '#F3F3F3',      // Light Grey alternate section background
    light: '#F3F3F3',          // Hover / light surface
    
    // Brand surface variants (Clean white / light grey / soft peach)
    heroBlue: '#FFFFFF',       // Hero section background (Pure White)
    lightBlue: '#F3F3F3',      // Vehicle info header, light backgrounds
    prequalifyBlue: '#FFF0E8', // Soft Peach selected states & subtle highlights
    reviewBlue: '#F3F3F3',     // Reviews section background (Light Grey)
    
    // Clean flat backgrounds (avoiding gradients per brand guidelines)
    greenGradientStart: '#FFF0E8',
    greenGradientMid: '#F3F3F3',
    greenGradientEnd: '#F3F3F3',
    greenGradientBorder: '#FFD6C4',
    greenCard: '#FFF0E8',
    greenTrack: '#E2E6E8',
    
    // Light backgrounds
    lightBeige: '#F3F3F3',     // Finance calculator section
    
    // Dark backgrounds
    darkBg: '#002D42',         // Deep Petrol Blue dark surface
    darkCard: '#002233',       // Deep Petrol Blue card surface
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BORDER / DIVIDER COLORS
  // ═══════════════════════════════════════════════════════════════════════════
  border: {
    light: '#dadada',         // Light borders, separators
    lightGray: '#cfcfcf',     // Input borders
    standard: '#ddd',         // Standard borders
    darkCharcoal: '#2a2b30',  // Dark theme borders
    system: 'hsl(214.3 31.8% 91.4%)', // System border from Tailwind
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SEMANTIC COLORS (Status, Feedback, Messages)
  // ═══════════════════════════════════════════════════════════════════════════
  semantic: {
    // Success
    success: '#FF6B35',
    successLight: '#FFF0E8',
    
    // Error
    error: 'hsl(0 84.2% 60.2%)',
    errorDark: 'hsl(0 62.8% 30.6%)',
    
    // Info / Blue
    info: '#002D42',
    infoAlt: '#002D42',
    
    // Warning
    warning: '#FF6B35',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEXT COLORS
  // ═══════════════════════════════════════════════════════════════════════════
  text: {
    primary: '#002D42',       // Deep Petrol Blue headlines & primary text
    secondary: '#555555',     // Body Text Grey supporting copy
    light: '#767676',         // Light text
    white: '#ffffff',         // White text on dark backgrounds
    muted: '#555555',         // Muted text
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SPECIAL COLORS
  // ═══════════════════════════════════════════════════════════════════════════
  special: {
    // Price display
    price: '#002D42',
    
    // Rating / Stars
    star: 'hsl(45 100% 51%)',  // Gold/yellow for star ratings
    starAmber: '#fbbf24',      // Amber star color (Tailwind amber-400)
    
    // Avatar
    avatar: '#002D42',         // Deep Petrol Blue for review avatars
    avatarPurple: '#002D42',   // Deep Petrol Blue avatar background
    
    // Accents
    accent: '#FF6B35',
    accentAlt: '#002D42',
    
    // Indicators
    indicatorGreen: '#FF6B35', // Slider dot indicator
    
    // Sold Overlay
    sold: '#5f5f5f',           // Sold ribbon background
    soldRed: '#dc2626',        // Sold badge red
    
    // Dark overlay
    darkOverlay: 'rgba(0, 45, 66, 0.25)',  // Dark semi-transparent overlay
    
    // Special highlights
    highlightYellow: '#FFF0E8', // Soft Peach highlight banner
    inputText: '#555555',       // Input placeholder text
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // COMPONENT-SPECIFIC COLORS
  // ═══════════════════════════════════════════════════════════════════════════
  component: {
    // Header
    header: {
      background: '#ffffff',
      navSeparator: 'rgba(0, 45, 66, 0.15)',
      phoneText: '#002D42',
    },
    
    // Footer
    footer: {
      background: '#002D42',
      text: '#ffffff',
    },
    
    // Buttons
    button: {
      primary: '#FF6B35',
      primaryHover: '#e85a26',
      border: '#FF6B35',
      secondary: '#002D42',
      secondaryBorder: '#002D42',
    },
    
    // Cards
    card: {
      background: '#ffffff',
      border: '#e5e7eb',
      hover: 'rgba(255, 240, 232, 0.6)',
    },
    
    // Accordion / FAQ
    accordion: {
      header: '#002D42',
      checkmark: '#FF6B35',
      text: '#ffffff',
    },
    
    // Modals / Tooltips
    tooltip: {
      background: '#002D42',
      text: '#ffffff',
    },
    
    // Shadows
    shadow: {
      light: 'rgba(0, 0, 0, 0.05)',
      lightAlt: 'rgba(0, 0, 0, 0.06)',
      medium: 'rgba(0, 0, 0, 0.1)',
      mediumHeavy: 'rgba(0, 0, 0, 0.12)',
      subtle: 'rgba(0, 0, 0, 0.01)',
      hover: 'rgba(0, 0, 0, 0.03)',
      buttonPress: '0 4px 0 0 #002D42',
      lightBlue: 'rgba(243, 243, 243, 1)',
      brandGreen: 'rgba(255, 107, 53, 0.2)',
      brandGreenDark: 'rgba(0, 45, 66, 0.1)',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TAILWIND CONFIG MAPPING
  // Use these when updating tailwind.config.ts
  // ═══════════════════════════════════════════════════════════════════════════
  tailwind: {
    'brand-green': '#FF6B35',
    'brand-green-light': '#FFF0E8',
    'brand-green-medium': '#FF6B35',
    'brand-green-dark': '#002D42',
    'hero-bg': '#FFFFFF',
    'light-blue': '#F3F3F3',
    'review-blue': '#F3F3F3',
    'prequalify-blue': '#FFF0E8',
    'header-bg': '#FFFFFF',
    'footer-bg': '#002D42',
    'light-gray': '#F3F3F3',
    'border-gray': '#dadada',
    'dark-gray': '#002D42',
    'sold-overlay': '#5f5f5f',
  },
};

// ═════════════════════════════════════════════════════════════════════════════
// CSS VARIABLE HELPERS (Single Source of Truth -> CSS Custom Properties)
// ═════════════════════════════════════════════════════════════════════════════

const toKebab = (str: string) => str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/**
 * Recursively generates CSS variable definitions from the COLORS object
 */
export const generateCSSVariables = (obj: Record<string, any>, prefix = '--color'): Record<string, string> => {
  const vars: Record<string, string> = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const kebabKey = toKebab(key);
      const varName = `${prefix}-${kebabKey}`;
      const value = obj[key];
      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        Object.assign(vars, generateCSSVariables(value, varName));
      } else if (typeof value === 'string' || typeof value === 'number') {
        vars[varName] = String(value);
      }
    }
  }
  return vars;
};

/**
 * Single source of truth CSS variables object for global injection (app/layout.tsx)
 */
export const CSS_VARIABLES: Record<string, string> = generateCSSVariables(COLORS);

/**
 * Create a color alias map for common use cases
 * Helpful for finding the right color when you know its purpose
 */
export const colorAliases = {
  // Primary actions
  'cta-primary': COLORS.primary.green,
  'cta-primary-hover': COLORS.primary.greenDark,
  
  // Buttons
  'button-success': COLORS.primary.green,
  'button-secondary': COLORS.neutral.white,
  'button-secondary-border': COLORS.primary.greenAlpha,
  'button-disabled': 'rgba(0, 0, 0, 0.1)',
  
  // Links
  'link-text': COLORS.primary.green,
  'link-hover': COLORS.primary.greenDark,
  
  // Text
  'text-primary': COLORS.text.primary,
  'text-secondary': COLORS.text.secondary,
  'text-muted': COLORS.text.muted,
  
  // Backgrounds
  'bg-light': COLORS.neutral.offWhite,
  'bg-dark': COLORS.background.darkBg,
  
  // Borders
  'border-light': COLORS.border.light,
  'border-primary': COLORS.primary.green,
  
  // Status
  'status-success': COLORS.semantic.success,
  'status-error': COLORS.semantic.error,
  'status-info': COLORS.semantic.info,
  'status-warning': COLORS.semantic.warning,
};

