# Routing

> When to read: adding a page, changing navigation, or wiring a link.

| Path       | File                          | Status                                                                                     |
| ---------- | ----------------------------- | ------------------------------------------------------------------------------------------ |
| `/`        | `app/pages/index.vue`         | home: profile intro + course/video grid                                                    |
| `/blogs`   | `app/pages/blogs.vue`         | Building placeholder with an interactive grid background                                   |
| `/contact` | `app/pages/contact.vue`       | Building placeholder with an interactive grid background                                   |
| `/courses` | `app/pages/courses/index.vue` | course catalog: grouped by track, ordered by learning path (data in `app/data/courses.ts`) |

Nuxt generates routes from `app/pages/`. The paths above serve English. The equivalent Chinese routes have a `/zh` prefix.

Use `NuxtLinkLocale` or `useLocalePath()` for internal page links so the destination keeps the current language. Keep in-page anchors identical across languages.
