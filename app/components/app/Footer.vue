<template>
  <footer class="app-footer">
    <img src="~/assets/text_logo.svg" class="app-footer__logo" alt="神機喵算 Meowgic Snap" />
    <nav class="app-footer__links" aria-label="網站資訊">
      <NuxtLink :to="{ name: RouteName.Privacy }">隱私權政策</NuxtLink>
      <NuxtLink :to="{ name: RouteName.Terms }">使用條款</NuxtLink>
      <a :href="`mailto:${CONTACT_EMAIL}`">聯絡我們</a>
    </nav>
    <p class="app-footer__copyright">© {{ year }} {{ SITE_TITLE }}</p>
  </footer>
</template>

<script setup lang="ts">
import { RouteName } from '~/constants/navigation';
import { CONTACT_EMAIL, SITE_TITLE } from '~/constants/site';

/** Site footer (every layout): logo, 隱私權政策 / 使用條款 / 聯絡我們, and the copyright line. */
const year = new Date().getFullYear();
</script>

<style>
@reference "~/assets/css/main.css";
/* Declare Tailwind's layer order first: this stylesheet can load before main.css,
   and a layer registered early would otherwise end up below `base` (preflight). */
@layer theme, base, components, utilities;

@layer components {
  .app-footer { @apply flex flex-col items-center gap-3 p-4 text-center; }
  .app-footer__logo { @apply h-15; }
  .app-footer__links { @apply flex flex-wrap justify-center gap-x-4 gap-y-1 text-helper; }
  .app-footer__copyright { @apply text-xs text-muted; }
}
</style>
