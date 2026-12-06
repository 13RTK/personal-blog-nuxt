<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { cn } from '@/lib/utils';

interface Props {
  src: string;
  alt?: string;
  class?: string;
  /** Responsive candidates, see `srcsetFor()` in app/lib/images.ts. */
  srcset?: string;
  sizes?: string;
}

const props = withDefaults(defineProps<Props>(), {
  alt: '',
  class: '',
  srcset: undefined,
  sizes: undefined,
});

// Cover art is a large photo, so it is blurred until the browser has decoded it
// instead of popping in half-painted.
const isLoading = ref(true);
const imageRef = ref<HTMLImageElement | null>(null);

function handleLoad() {
  isLoading.value = false;
}

// A cached image can finish loading before hydration attaches the listener.
onMounted(() => {
  if (imageRef.value?.complete) isLoading.value = false;
});
</script>

<template>
  <img
    ref="imageRef"
    :src="props.src"
    :srcset="props.srcset"
    :sizes="props.sizes"
    :alt="props.alt"
    loading="lazy"
    decoding="async"
    :class="
      cn(
        'transition duration-500',
        isLoading ? 'blur-sm' : 'blur-0',
        props.class,
      )
    "
    @load="handleLoad"
  />
</template>
