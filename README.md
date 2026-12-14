# 把麦当劳吃成一张中国地图

<p align="center"><img src="https://raw.githubusercontent.com/Jay1023CN/mcd-china-map/main/docs/readme-assets/banner.svg" alt="把麦当劳吃成一张中国地图：9,276 条公开门店资料，31 家精选门店分布在 21 座城市" width="960"></p>

<p align="center">在完整中国地图上找门店、看实景照片；首页优先展示所在城市的精选门店照片，并持续轮换。手动记下一餐，或连接自己的订单，把每次探店留成一页手账。</p>

<p align="center">
  <a href="https://jay1023cn.github.io/mcd-china-map/"><img src="https://raw.githubusercontent.com/Jay1023CN/mcd-china-map/main/docs/readme-assets/open-map-v2.svg" alt="打开麦麦中国地图手机体验版" width="240"></a>
  &nbsp;
  <a href="https://github.com/Jay1023CN/mcd-china-map/releases/latest"><img src="https://raw.githubusercontent.com/Jay1023CN/mcd-china-map/main/docs/readme-assets/download-v2.svg" alt="下载 Windows 完整版" width="240"></a>
</p>

## 全国门店，在地图上找到下一站

按省份、城市、店名或路名搜索门店，查看地址、介绍和实景照片，再把想去的店收进清单。全国目录有 **9,276 条公开门店资料**；其中 **31 家精选门店分布在 21 座城市**，配有实景照片。资料条数不等于当前营业门店总数。

在线首页会根据访问 IP 推断所在城市，优先轮换当地精选门店照片；当地没有精选照片时，会选附近有照片的城市。不会请求设备 GPS。静态网页使用全国照片轮换。

<p><picture><source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/Jay1023CN/mcd-china-map/main/docs/readme-assets/discover-v2-mobile.png"><img src="https://raw.githubusercontent.com/Jay1023CN/mcd-china-map/main/docs/readme-assets/discover-v2.png" alt="全国门店地图、门店搜索和精选店实景照片页面" width="960"></picture></p>

## 餐品菜单可搜索，订单连接完全可选

不连接订单也能手动记餐、收藏门店。餐品菜单可以搜索和按分类浏览，没找到的餐品也能自己补上；想少做些录入，可以连接自己的麦当劳中国 MCP，同步已完成订单。

## 把每一餐拼成手账，按城市和月份回看

用餐品、照片和随手记整理成拼贴式探店页；想去清单可以排日期、写下出发理由。吃过的记录还能按城市整理成回忆册，按月份做成小报。

<p><picture><source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/Jay1023CN/mcd-china-map/main/docs/readme-assets/journal-v2-mobile.png"><img src="https://raw.githubusercontent.com/Jay1023CN/mcd-china-map/main/docs/readme-assets/journal-v2.png" alt="餐品菜单与拼贴式手账，包含探店记录、城市回忆册和月报" width="960"></picture></p>

## 分享一站，也把记录带走

生成中国足迹卡、探店分享卡或下一站邀约卡，换照片、标题和文字后保存或分享。手账和照片保存在当前浏览器，可导出 JSON 备份并在另一台设备导入；目前不提供跨设备云同步。

<p><picture><source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/Jay1023CN/mcd-china-map/main/docs/readme-assets/share-v2-mobile.png"><img src="https://raw.githubusercontent.com/Jay1023CN/mcd-china-map/main/docs/readme-assets/share-v2.png" alt="中国足迹卡、探店分享卡和下一站邀约卡示例" width="960"></picture></p>

## 手机体验、订单连接和 Windows 完整版

- **手机体验：** [打开麦麦中国地图](https://jay1023cn.github.io/mcd-china-map/)。适合手动查店、收藏和记餐，不需要 Token，也不提供订单同步。
- **订单连接：** [打开 Render 版](https://mcd-china-map.onrender.com/)。连接麦当劳中国 MCP、同步官方订单时使用，需要个人 MCP Token。
- **Windows 完整版：** [下载最新 Release](https://github.com/Jay1023CN/mcd-china-map/releases/latest)。普通手账无需安装 Python；使用 MCP 同步订单时需要 Python 3.10+ 和个人 Token。

<details>
<summary>数据、备份与开发资料</summary>

记录保存在当前浏览器。更换设备、浏览器或清理网站数据前，请先导出 JSON 备份；照片会随备份导出。地图资料和公开示例不包含个人 Token、订单或照片。

[Windows 使用说明](docs/LOCAL_WINDOWS.md) · [网页版说明](docs/WEB.md) · [开发与构建](docs/DEVELOPMENT.md) · [验证记录](docs/VALIDATION.md) · [MCP 接入](MCP_INTEGRATION.md) · [素材来源](docs/SOURCES.md) · [宣传文案](docs/GROWTH.md)

</details>

## 项目仓库

<p align="center">
  <a href="https://github.com/Jay1023CN/mcd-china-map">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github-stats-extended.vercel.app/api/pin/?username=Jay1023CN&amp;repo=mcd-china-map&amp;title_color=efc67d&amp;text_color=e6dccb&amp;icon_color=eb7a66&amp;bg_color=292621&amp;border_color=50483c&amp;border_radius=12&amp;card_width=520&amp;description_lines_count=3&amp;locale=cn">
      <img src="https://github-stats-extended.vercel.app/api/pin/?username=Jay1023CN&amp;repo=mcd-china-map&amp;title_color=b33f2e&amp;text_color=514738&amp;icon_color=b33f2e&amp;bg_color=fff9eb&amp;border_color=eadcc7&amp;border_radius=12&amp;card_width=520&amp;description_lines_count=3&amp;locale=cn" alt="麦麦中国地图 GitHub 项目卡片：全国门店、餐品菜单、订单连接、拼贴手账与城市月报" width="520">
    </picture>
  </a>
</p>

<p align="center"><a href="https://github.com/Jay1023CN/mcd-china-map/issues/new/choose"><img src="https://raw.githubusercontent.com/Jay1023CN/mcd-china-map/main/docs/readme-assets/feedback-v2.svg" alt="推荐门店或提建议" width="240"></a></p>

<p align="center">社区独立作品 · 原创代码 <a href="LICENSE">MIT</a> · <a href="NOTICE">使用与第三方声明</a> · <a href="https://github.com/M-China/mcd-developer-innovation-challenge/issues/139">参赛作品</a> · <a href="docs/ROADMAP.md">接下来做什么</a></p>
