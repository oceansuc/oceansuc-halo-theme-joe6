<p align="center">\n  <img src="./templates/assets/img/Joe6.svg" alt="Halo Theme Joe6" width="100%"/>\n</p>\n\n<h1 align="center">Halo Theme Joe6</h1>

<p align="center">
  <a href="https://halo.run" target="_blank">
    <img src="https://img.shields.io/badge/Halo-%3E%3D2.22.2-71a9e8" alt="Halo 2.22.2 or later"/>
  </a>
  <a href="https://github.com/oceansuc/oceansuc-halo-theme-joe6/releases" target="_blank">
    <img src="https://img.shields.io/github/v/release/oceansuc/oceansuc-halo-theme-joe6" alt="Latest release"/>
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-orange" alt="CC BY-NC-SA 4.0"/>
  </a>
</p>

**Joe6** 是基于 [halo-theme-joe3.0](https://github.com/jiewenhuang/halo-theme-joe3.0) 继续维护和改进的 Halo 博客主题。项目以保留 Joe3 原有视觉风格、页面结构和使用习惯为前提，主要进行兼容性维护、缺陷修复、资源整理及细节优化，不以重新设计主题为目标。

Joe6 使用独立的主题标识、设置标识和 ConfigMap 标识，可以与原版 Joe3 并行安装。两个主题的配置相互独立；安装 Joe6 后需要在 Halo 后台选择 Joe6，并按需重新配置主题选项。

## 功能概览

- 卡片式布局与响应式页面
- 浅色、深色及自动主题模式
- 首页文章列表、轮播图、精品分类及加载方式设置
- 文章目录、代码高亮、复制、折叠和行号等代码块功能
- 文章元信息、相关文章、点赞、分享、打赏和评论展示
- 侧边栏组件、博主信息、标签云及文章推荐
- 友链、朋友圈、日志、相册和留言等页面模板
- 全局链接跳转策略：保留原有行为，并提供智能模式
- 图片懒加载、加载失败兜底和主题资源路径优化
- 页脚信息、备案信息及外观细节自定义

实际可用选项以当前版本的 Halo 主题设置页面为准。

## 安装与升级

### 从 Release 安装

1. 前往 [Joe6 Releases](https://github.com/oceansuc/oceansuc-halo-theme-joe6/releases) 下载最新主题安装包。
2. 登录 Halo Console，进入主题管理页面。
3. 上传主题安装包并完成安装。
4. 启用 **Theme Joe6**，进入主题设置，根据需要重新保存和调整配置。

### 从源码安装

也可以在仓库首页选择 **Code → Download ZIP** 下载源码压缩包，再通过 Halo Console 上传安装。

### 从 Joe3 切换到 Joe6

Joe6 使用独立配置标识，不会直接继承 Joe3 的主题设置，也不会覆盖已安装的 Joe3。切换时建议：

1. 保留原版 Joe3，不要先卸载或删除。
2. 安装并启用 Joe6。
3. 在 Joe6 的主题设置中重新配置外观、导航、侧边栏、文章页和页脚等选项。
4. 检查自定义页面模板、菜单和插件功能是否正常后，再决定是否停用 Joe3。

## 运行要求

- Halo：**2.22.2 或更高版本**。
- 部分功能依赖 Halo 官方插件。请根据实际使用的页面和功能安装、启用对应插件。
- 评论系统可使用 Halo 默认评论组件或配置 Waline；Waline 需要自行部署服务端并填写服务地址。
- 友链、朋友圈、相册、瞬间等内容由对应 Halo 插件提供数据支持，主题负责页面展示。

常用插件：

- [评论组件](https://github.com/halo-sigs/plugin-comment-widget)
- [搜索组件](https://github.com/halo-sigs/plugin-search-widget)
- [友情链接](https://github.com/halo-sigs/plugin-links)
- [瞬间](https://github.com/halo-sigs/plugin-moments)
- [图库](https://github.com/halo-sigs/plugin-photos)

插件版本及兼容性请以各插件项目说明为准。

## 配置说明

主题设置按功能分组，主要包括基本设置、首页、主题外观、轮播图、美化、导航、博主信息、代码块、社交、侧边栏、文章页、标签页、分类页、归档页、日志页、相册页、友链、朋友圈、留言页、广告和页脚等。

### Waline 评论

选择 Waline 评论系统后，需要填写 Waline 服务端地址，并按需配置 CSS、JS 地址及基础 JSON 配置。图片上传可使用默认方式，或按需配置兰空图床 API 地址和 Token。

基础配置示例：

```json
{
  "search": false,
  "reaction": true,
  "login": "force",
  "locale": {
    "placeholder": "欢迎评论"
  },
  "emoji": [
    "//unpkg.com/@waline/emojis@1.2.0/weibo",
    "//unpkg.com/@waline/emojis@1.2.0/bmoji"
  ]
}
```

更多配置项请参考 [Waline 官方文档](https://waline.js.org/)。

### 菜单图标

菜单图标支持使用 [Iconfont](https://www.iconfont.cn/) 图标。按主题设置项要求填写 Font Family 和图标类名，例如：

```text
jiewen joe-icon-tupian
```

### 自定义标签

文章内容中的自定义标签样式可参考 [Joe3 样式说明](https://www.jiewen.run/archives/joe3style)。原有 Joe3 内容样式在 Joe6 中尽量保持兼容；具体效果以当前主题版本为准。

### 代码注入

自定义 CSS、JavaScript 等站点级代码建议使用 Halo 自带的代码注入功能管理，不再依赖主题内已移除的旧注入设置。

## 构建

需要安装 Node.js 和 pnpm。在仓库根目录执行：

```bash
pnpm install
pnpm build
```

构建脚本会先编译主题静态资源，再调用 Halo Theme Package CLI 生成主题安装包。

## 维护与反馈

Joe6 以稳定维护和修复问题为主。遇到问题或有改进建议，请在 [GitHub Issues](https://github.com/oceansuc/oceansuc-halo-theme-joe6/issues) 提交，并尽量附上：

- Halo 版本和 Joe6 主题版本
- 问题发生的页面及复现步骤
- 浏览器控制台报错或相关截图（如有）

代码改进可通过 Pull Request 提交到 `main` 分支。

## 上游来源与致谢

Joe6 基于 [jiewenhuang/halo-theme-joe3.0](https://github.com/jiewenhuang/halo-theme-joe3.0) 维护升级。Joe3.0 由 [qinhua/halo-theme-joe2.0](https://github.com/qinhua/halo-theme-joe2.0) 适配而来。感谢上述项目作者及所有贡献者。

同时感谢以下项目和社区提供的支持：

- [Halo](https://halo.run)
- [Halo Theme Starter](https://github.com/halo-dev/theme-starter)
- [Typecho Themes Joe](https://github.com/HaoOuBa/Joe)
- [Halo Theme Joe2.0](https://github.com/qinhua/halo-theme-joe2.0)
- [Halo Theme Hao](https://github.com/liuzhihang/halo-theme-hao)
- [Halo Theme Sakura](https://github.com/LIlGG/halo-theme-sakura)
- Halo 官方插件生态及所有相关贡献者

## 许可证

本项目仓库中的许可文件为 [CC BY-NC-SA 4.0](./LICENSE)。使用、修改和再发布时，请遵守许可证条款，并保留适用的来源与署名信息。
