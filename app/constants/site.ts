import { Themes } from '../types/theme';

/** Browser tab title for the whole site (set in nuxt.config.ts app.head). */
export const SITE_TITLE = '神機喵算 Meowgic Snap';

/**
 * <meta name="theme-color"> per theme: the page background (--ms-bg in tokens/colors.css).
 * The light value is also theme_color / background_color in public/site.webmanifest.
 */
export const THEME_COLORS: Record<Themes, string> = {
  [Themes.Light]: '#FFF4EA',
  [Themes.Dark]: '#1C1B1F',
};

/** Public contact address (footer 聯絡我們, 隱私權政策, 使用條款). */
export const CONTACT_EMAIL = 'contact@agnes-kao.cc';

/** Date the current 隱私權政策 and 使用條款 took effect (shown on both pages). */
export const LEGAL_EFFECTIVE_DATE = '2026 年 11 月 30 日';
