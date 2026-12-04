<template>
  <SwitchLocalePathLink
    :locale="targetLocale"
    :aria-label="$t('navigation.switchLanguage')"
    :title="$t('navigation.switchLanguage')"
    class="btn shrink-0 btn-ghost font-semibold btn-sm"
  >
    <span :lang="targetLocale === 'zh' ? 'zh-CN' : 'en'">
      {{ targetLocale === 'zh' ? '中文' : 'EN' }}
    </span>
  </SwitchLocalePathLink>
</template>

<script setup lang="ts">
const { locale } = useI18n();
const targetLocale = computed(() => (locale.value === 'en' ? 'zh' : 'en'));
</script>
