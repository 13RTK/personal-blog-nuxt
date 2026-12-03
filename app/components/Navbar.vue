<template>
  <div class="navbar text-black dark:text-white">
    <!-- Start -->
    <div class="navbar-start">
      <div class="dropdown">
        <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h8m-8 6h16"
            />
          </svg>
        </div>
        <ul
          tabindex="0"
          class="dropdown-content menu z-1 mt-3 w-52 menu-sm rounded-box bg-white p-2 text-black shadow dark:bg-black dark:text-white"
        >
          <li>
            <NuxtLink to="/">Home</NuxtLink>
          </li>
          <li>
            <a
              @click="
                () =>
                  toast.info({ title: 'Coming soon', position: 'topCenter' })
              "
              >Blogs</a
            >
          </li>
          <li>
            <a
              @click="
                () =>
                  toast.info({ title: 'Coming soon', position: 'topCenter' })
              "
              >Courses</a
            >
          </li>
          <li>
            <a
              @click="
                () =>
                  toast.info({ title: 'Coming soon', position: 'topCenter' })
              "
              >Contact Me</a
            >
          </li>
        </ul>
      </div>
      <NuxtLink
        to="/"
        class="inline-flex items-center bg-gradient-to-r from-cyan-300 to-pink-500 bg-clip-text px-3 py-1 text-sm font-semibold text-transparent sm:text-3xl"
      >
        Alex John'Blog</NuxtLink
      >
    </div>

    <!-- Nav -->
    <div class="navbar-center hidden lg:flex">
      <DockNav />
    </div>

    <!-- End -->
    <div class="navbar-end">
      <ThemeSwap />
    </div>
  </div>
</template>

<script setup lang="ts">
const toast = useToast();
</script>
