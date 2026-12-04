<template>
  <BuildingPage />
</template>

<script setup lang="ts">
const { t } = useI18n();

useHead(() => ({ title: t('navigation.contact') }));
</script>
