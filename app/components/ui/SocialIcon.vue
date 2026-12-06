<template>
  <!-- Custom platform marks live in social-platforms.json as SVG bodies, so
       they are rendered directly instead of going through an icon library. -->
  <svg
    :viewBox="`0 0 ${icon.width} ${icon.height}`"
    aria-hidden="true"
    v-html="icon.body"
  />
</template>

<script setup lang="ts">
interface Props {
  icon: { body: string; width: number; height: number };
}

defineProps<Props>();
</script>
