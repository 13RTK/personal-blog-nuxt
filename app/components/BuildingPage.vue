<template>
  <div
    class="relative isolate grid min-h-[65svh] place-items-center overflow-hidden px-6 py-16"
  >
    <div
      aria-hidden="true"
      class="absolute inset-y-0 left-1/2 w-full max-w-[960px] -translate-x-1/2 mask-[radial-gradient(ellipse_at_center,black_15%,transparent_72%)]"
    >
      <UiInteractiveGridPattern
        class-name="inset-auto top-1/2 left-1/2 size-[960px] -translate-1/2 border-none"
        squares-class-name="stroke-base-content/15 motion-reduce:transition-none"
      />
    </div>
    <h1
      lang="en"
      class="relative text-center text-5xl font-semibold tracking-tight sm:text-7xl"
    >
      Building
    </h1>
  </div>
</template>
