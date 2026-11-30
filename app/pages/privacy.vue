<template>
  <div class="page-legal flex flex-col gap-5">
    <app-page-header title="隱私權政策" :description="`生效日期：${LEGAL_EFFECTIVE_DATE}`">
      <template #actions>
        <NuxtLink :to="{ name: RouteName.Index }">回首頁</NuxtLink>
      </template>
    </app-page-header>

    <app-card class="legal-card">
      <p>
        神機喵算 Meowgic Snap（以下稱「本服務」）重視你的隱私。這份政策說明本服務會收集哪些資料、怎麼使用、保存多久，以及你可以怎麼管理自己的資料。
      </p>
    </app-card>

    <app-card class="legal-card" title="一、我們收集哪些資料">
      <h2 class="legal-card__subtitle">未登入（訪客）</h2>
      <ul>
        <li>你貼上或匯入的姓名與金額只在你的瀏覽器裡計算，不會傳到我們的伺服器。</li>
        <li>偏好設定只存在你的瀏覽器（localStorage）。</li>
      </ul>
      <h2 class="legal-card__subtitle">登入（會員）</h2>
      <ul>
        <li>登入用的電子郵件地址。</li>
        <li>你設定的個人名稱與偏好設定。</li>
        <li>你選擇存檔的兌換紀錄：紀錄名稱、筆數、總金額、面額張數，以及每一行的姓名與金額。</li>
      </ul>
    </app-card>

    <app-card class="legal-card" title="二、資料的用途">
      <ul>
        <li>寄送登入連結、讓你登入。</li>
        <li>保存並顯示你的兌換紀錄與儀表板統計。</li>
        <li>在不同裝置間同步你的偏好設定。</li>
        <li>了解功能的使用情形，以改善本服務。</li>
      </ul>
      <p>我們不會出售你的資料，也不會把它用於廣告。</p>
    </app-card>

    <app-card class="legal-card" title="三、第三方服務">
      <p>本服務使用下列服務來運作，它們只在提供該服務所需的範圍內處理資料：</p>
      <ul>
        <li>Supabase：帳號、登入與資料庫。</li>
        <li>Resend：寄送登入信。</li>
        <li>Cloudflare：網站主機，以及登入時的人機驗證（Turnstile）。</li>
        <li>
          Google Analytics：網站使用統計。只會送出操作的種類與筆數，不會送出你貼上的姓名或金額。
        </li>
        <li>Google Fonts：網站字型。</li>
      </ul>
    </app-card>

    <app-card class="legal-card" title="四、Cookie 與瀏覽器儲存">
      <ul>
        <li>登入狀態：記住你已登入。</li>
        <li>主題：記住你選的亮色或黑貓主題。</li>
        <li>偏好設定：存在瀏覽器的 localStorage。</li>
        <li>Google Analytics：用來統計造訪次數的 cookie。</li>
      </ul>
    </app-card>

    <app-card class="legal-card" title="五、保存期間">
      <ul>
        <li>兌換紀錄保存 2 年，超過 2 年的紀錄會自動刪除。</li>
        <li>帳號資料保存到你刪除帳號為止。</li>
        <li>在設定頁刪除帳號後，帳號與全部紀錄會立即刪除，無法復原。</li>
      </ul>
    </app-card>

    <app-card class="legal-card" title="六、你的權利">
      <p>依個人資料保護法，你可以查詢、閱覽、取得複本、更正、停止使用或刪除你的個人資料：</p>
      <ul>
        <li>在紀錄頁把紀錄匯出成 CSV。</li>
        <li>在設定頁修改個人名稱，或刪除帳號與全部紀錄。</li>
        <li>其他請求，請寄信到 <a :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>。</li>
      </ul>
    </app-card>

    <app-card class="legal-card" title="七、你輸入的他人資料">
      <p>
        你貼上的姓名可能屬於其他人的個人資料。請確認你有權處理這些資料，並只輸入計算所需的資訊。
      </p>
    </app-card>

    <app-card class="legal-card" title="八、資料安全">
      <p>
        本服務全程使用 HTTPS 加密連線，資料庫也設有存取權限，每位會員只能讀取自己的紀錄。
      </p>
    </app-card>

    <app-card class="legal-card" title="九、政策更新與聯絡我們">
      <p>
        這份政策可能隨服務調整而更新，更新後會修改本頁的生效日期。有任何問題，請寄信到
        <a :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>。
      </p>
    </app-card>
  </div>
</template>

<script setup lang="ts">
import { RouteName } from '~/constants/navigation';
import { CONTACT_EMAIL, LEGAL_EFFECTIVE_DATE, SITE_TITLE } from '~/constants/site';

const title = `隱私權政策 · ${SITE_TITLE}`;
const description = '神機喵算 Meowgic Snap 的隱私權政策：說明我們收集哪些資料、怎麼使用、保存多久，以及你可以怎麼查詢、匯出或刪除自己的資料。';
useSeoMeta({ title, description, ogTitle: title, ogDescription: description });
</script>

<style scoped>
@reference "~/assets/css/main.css";

.legal-card {
  @apply flex flex-col gap-3 text-body-md text-ink-2;
}
.legal-card__subtitle {
  @apply text-base font-medium text-ink;
}
.legal-card ul {
  @apply flex list-disc flex-col gap-1 pl-6;
}
</style>
