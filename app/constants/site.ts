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
