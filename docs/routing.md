# Routing

> When to read: adding a page, changing navigation, or wiring a link.

| Path       | File                          | Status                                                                                     |
| ---------- | ----------------------------- | ------------------------------------------------------------------------------------------ |
| `/`        | `app/pages/index.vue`         | home: profile intro + course/video grid                                                    |
| `/blogs`   | `app/pages/blogs.vue`         | placeholder (just `<h1>blogs</h1>`); navigation currently shows a "Coming soon" toast      |
| `/contact` | `app/pages/contact.vue`       | empty placeholder                                                                          |
| `/courses` | `app/pages/courses/index.vue` | course catalog: grouped by track, ordered by learning path (data in `app/data/courses.ts`) |

To add a page, drop a `.vue` file under `app/pages/`; the route is generated automatically. Use `<NuxtLink to="...">` for internal navigation, never a bare `<a href>`.
