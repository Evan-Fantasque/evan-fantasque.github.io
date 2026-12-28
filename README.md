# Evan-Fantasque · 开发作品集

[中文首页](https://evan-fantasque.github.io/) · [English](https://evan-fantasque.github.io/?lang=en)

## 在线演示

- [EwerTrace](https://evan-fantasque.github.io/EwerTrace-Showcase/) 展示 Agent 如何通过 MCP 核对图形采集记录、处理丢失的回执并决定是否补采。[展示仓库](https://github.com/Evan-Fantasque/EwerTrace-Showcase)
- [TierRouter](https://evan-fantasque.github.io/TierRouter-Showcase/) 展示多模型调度、群聊上下文预算与成员记忆隔离。[展示仓库](https://github.com/Evan-Fantasque/TierRouter-Showcase)

两个页面使用预先生成的演示数据。各自从独立仓库发布，首页不保存采集记录、聊天记录或部署凭据。

## 非开源项目

- **Project Pygoscelis（企鹅计划）** 是单人动作 RPG 原型，介绍北行选路、施法与走位、战斗结算重试和特效性能优化。
- **PASS Practice** 是面向同伴学习辅导员的团队项目，介绍本地音视频分析、用 JSON 文本生成练习反馈，以及同一段录像的两种输入方式对照。

此处仅展示项目简介和限定测试条件的汇总结果。项目源码、原始素材和评测数据均未收录。

## 自动化工具

[autodoriUI](https://github.com/Evan-Fantasque/autodoriUI) 基于 [EvATive7/autodori](https://github.com/EvATive7/autodori) 增加图形界面和调试功能。后续项目 [MAautodori](https://github.com/Evan-Fantasque/MAautodori) 使用 MaaFramework 和 MXU，实现单人任务编排、运行诊断与客户端更新。

## 维护

首页通过 GitHub Pages 发布。HTML 和 CSS 提供主体内容，JavaScript 用于切换语言，图形来自本仓库的 SVG 文件。

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1` 可以本地预览。两个演示链接使用各自的站点子路径，需要在已部署的域名下访问，或在本地为这两个子目录提供对应的静态文件。

各项目的来源与使用许可见对应仓库。
