<script setup>
import { useLocale } from "@/composables/useLocale";
import { useRoute } from "vue-router";

const { locale, t } = useLocale();
const route = useRoute();

// A full navigation keeps the URL as the locale's single source of truth,
// so the toggle and the prerendered /pt pages always agree.
const toggleLocale = () => {
  const nextLocale = locale.value === "en-US" ? "pt-BR" : "en-US";
  const path = route.path.replace(/^\/pt(?:-br)?(?=\/|$)/i, "") || "/";
  window.location.assign(nextLocale === "pt-BR" ? `/pt${path}` : path);
};
</script>

<template>
  <button
    type="button"
    class="font-mono text-xs uppercase tracking-wide text-muted transition-colors duration-150 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    :aria-label="(locale === 'en-US' ? t('common.portugueseCode') : t('common.englishCode')) + ' – ' + (locale === 'en-US' ? t('common.switchToPortuguese') : t('common.switchToEnglish'))"
    @click="toggleLocale"
  >
    {{ locale === "en-US" ? t("common.portugueseCode") : t("common.englishCode") }}
  </button>
</template>
