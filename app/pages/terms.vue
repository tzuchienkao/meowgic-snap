<template>
  <div class="page-legal flex flex-col gap-5">
    <app-page-header title="使用條款" :description="`生效日期：${LEGAL_EFFECTIVE_DATE}`">
      <template #actions>
        <NuxtLink :to="{ name: RouteName.Index }">回首頁</NuxtLink>
      </template>
    </app-page-header>

    <app-card class="legal-card">
      <p>
        歡迎使用神機喵算 Meowgic Snap（以下稱「本服務」）。使用本服務，即表示你同意以下條款。
      </p>
    </app-card>

    <app-card class="legal-card" title="一、服務內容">
      <p>本服務是免費的計算工具，會把你輸入的金額換算成各種面額的張數。登入後可以存檔、查看紀錄與儀表板。</p>
    </app-card>

    <app-card class="legal-card" title="二、計算結果僅供參考">
      <ul>
        <li>計算結果僅供參考，實際發放或使用前，請自行核對金額與張數。</li>
        <li>因輸入錯誤、計算結果或使用本服務所造成的任何損失，本服務不負賠償責任。</li>
      </ul>
    </app-card>

    <app-card class="legal-card" title="三、帳號">
      <ul>
        <li>本服務以寄到你信箱的登入連結登入，請妥善保管你的電子郵件帳號。</li>
        <li>你可以隨時在設定頁刪除帳號，帳號與全部紀錄會一併刪除。</li>
      </ul>
    </app-card>

    <app-card class="legal-card" title="四、使用規範">
      <p>使用本服務時，請不要：</p>
      <ul>
        <li>攻擊、入侵本服務，或干擾本服務的正常運作。</li>
        <li>以程式大量自動送出請求。</li>
        <li>輸入違法內容，或未經同意處理他人的個人資料。</li>
      </ul>
      <p>違反上述規範時，本服務得暫停或終止你的帳號。</p>
    </app-card>

    <app-card class="legal-card" title="五、紀錄保存">
      <p>
        兌換紀錄保存 2 年，超過 2 年會自動刪除。如需長期保存，請在紀錄頁匯出 CSV 自行備份。資料的處理方式詳見
        <NuxtLink :to="{ name: RouteName.Privacy }">隱私權政策</NuxtLink>。
      </p>
    </app-card>

    <app-card class="legal-card" title="六、服務變更與中斷">
      <p>
        本服務可能隨時調整、暫停或終止部分或全部功能，並不保證服務不中斷或沒有錯誤。如有重大變更，會盡量事先在網站上公告。
      </p>
    </app-card>

    <app-card class="legal-card" title="七、條款修改與準據法">
      <ul>
        <li>本條款可能修改，修改後會更新本頁的生效日期；修改後繼續使用，即表示你同意修改後的條款。</li>
        <li>本條款以中華民國法律為準據法。</li>
      </ul>
    </app-card>

    <app-card class="legal-card" title="八、聯絡我們">
      <p>
        對本條款有任何問題，請寄信到 <a :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>。
      </p>
    </app-card>
  </div>
</template>

<script setup lang="ts">
import { RouteName } from '~/constants/navigation';
import { CONTACT_EMAIL, LEGAL_EFFECTIVE_DATE, SITE_TITLE } from '~/constants/site';

const title = `使用條款 · ${SITE_TITLE}`;
const description = '神機喵算 Meowgic Snap 的使用條款：服務內容、計算結果僅供參考、帳號與使用規範、紀錄保存與服務變更。';
useSeoMeta({ title, description, ogTitle: title, ogDescription: description });
</script>

<style scoped>
@reference "~/assets/css/main.css";

.legal-card {
  @apply flex flex-col gap-3 text-body-md text-ink-2;
}
.legal-card ul {
  @apply flex list-disc flex-col gap-1 pl-6;
}
</style>
