import { Themes } from '../types/theme';

/** Browser tab title for the whole site (set in nuxt.config.ts app.head). */
export const SITE_TITLE = '神機喵算 Meowgic Snap';

/** Production address: share previews (og:image) and canonical links need absolute URLs. */
export const SITE_URL = 'https://meowgic-snap.agnes-kao.cc';

/** Site description for search results and share previews (pages can set their own). */
export const SITE_DESCRIPTION =
  '貼上姓名和金額，神機喵算自動幫你算出每個人需要幾張千元、百元鈔和多少硬幣。支援 Excel／CSV 匯入，可以複製或下載結果圖。免費使用，登入後還能保存兌換紀錄。';

/** Share preview image (square app icon, so the card type is `summary`). */
export const SITE_SHARE_IMAGE = `${SITE_URL}/web-app-manifest-512x512.png`;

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
