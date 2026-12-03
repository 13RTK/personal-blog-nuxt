# 路由

> 何时读：新增页面、改导航、做跳转时。

| 路径 | 文件 | 状态 |
| --- | --- | --- |
| `/` | `app/pages/index.vue` | 首页：个人简介 + 课程/视频网格 |
| `/blogs` | `app/pages/blogs.vue` | 占位（仅 `<h1>blogs</h1>`），导航里目前用 toast 提示 "Coming soon" |
| `/contact` | `app/pages/contact.vue` | 空文件占位 |
| `/courses` | `app/pages/courses/index.vue` | Aurora 背景 + Motion 入场动画的「建设中」页 |

新增页面只需在 `app/pages/` 下加 `.vue` 文件，路由自动生成。站内跳转用 `<NuxtLink to="...">`，不要用裸 `<a href>`。
