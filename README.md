# 小手机 · AI 角色生活模拟（PWA）

一台跑在浏览器里的虚拟手机：QQ 聊天、微博、小红书、圈子、今天，角色卡与记忆跨应用共享。

装上主屏幕后可以像 App 一样全屏运行。**不包含任何 API Key**，需要你自己在「设置 → API」里填。

---

## 功能概览

| 模块 | 说明 |
|---|---|
| QQ | 聊天、群聊、通话、表情包、未读、免打扰、主动消息 |
| 微博 | 角色发博、评论互动、赛后微博 |
| 小红书 | 双列瀑布流、笔记详情、AI 生成封面 |
| 圈子 | 7 支电竞战队 × 7 人（5 首发 + 2 替补），关注 / 关系阶段 / 加好友 |
| 今天 | 游戏内时钟、日程、快进、睡觉 |
| 说明 | 已移除 X / Instagram / 微信 / LINE 相关入口与代码 |
| 剧本 | 互动小说，多角色卡参与 |
| 图书 / 音乐 / 地图 / 占卜 / KOOK | 辅助模块 |
| 设置 | API、提示词、用户卡、角色卡、模板分享、主动消息、记忆调试、存储、美化 |
| 记忆 | 按角色卡聚合，跨应用共享；约定 / 纪念日 / 事件流 |

---

## 本地运行

浏览器的模块与 Service Worker 需要 `http(s)`，**不能直接双击 index.html**。

```bash
# Python
python -m http.server 8080

# 或 Node
npx serve .
```

然后打开 <http://localhost:8080>。

---

## 部署到 GitHub Pages

1. 新建仓库，把本文件夹内容推到 `main` 分支根目录
2. 仓库 → **Settings → Pages** → Source 选 `Deploy from a branch` → `main` / `root`
3. 等一分钟，访问 `https://<用户名>.github.io/<仓库名>/`
4. 手机上用浏览器打开，选择「添加到主屏幕」

> `.nojekyll` 已包含，避免 GitHub Pages 用 Jekyll 处理文件。

---

## 安装为 App

| 平台 | 操作 |
|---|---|
| iPhone（Safari） | 分享 → 添加到主屏幕 |
| Android（Chrome） | 地址栏右侧「安装」或菜单 → 添加到主屏幕 |
| 桌面 Chrome/Edge | 地址栏安装图标 |

---

## 数据与备份

- 主要数据保存在浏览器 **IndexedDB**（库名 `miniphone-store`），不再受 localStorage 5MB 限制
- localStorage 只保留一个极小的标记，用于判断是否需要从 IndexedDB 恢复
- 图片目前仍以 base64 存在数据内（后续会改为 Blob + 编号引用）
- **换浏览器 / 换设备 / 换域名，数据不会自动带过去**

备份入口：设置 → 存储

| 按钮 | 说明 |
|---|---|
| 导出整机备份 | 完整数据 JSON，自动剔除 API Key |
| 导出整合包（.zip） | 文字 + 图片，图片从 base64 拆成 media/ 文件 |
| 导出媒体包 | 只含图片素材的 zip，适合分次备份 |
| 仅文字备份 | 去掉所有图片，文件很小 |
| 从备份恢复 | 支持 .json / .zip，覆盖当前数据并重启 |

## 自带 API Key

本项目不自带任何密钥。请在「设置 → API」中填入兼容 OpenAI Chat Completions 的接口地址、Key 与模型名。

- Key 只保存在你的浏览器本地
- 请勿把含 Key 的备份文件提交到公开仓库
- 部分接口可能因 CORS 限制无法从浏览器直接调用，可改用支持 CORS 的服务或自建代理

---

## 目录结构

```
index.html                 页面骨架
css/app.css                全部样式
js/store.js                存储层（IndexedDB）+ 备份（JSON / zip）+ 离线与更新提示
js/core.js                 应用主体逻辑
js/boot.js                 启动与定时器
icons/                     图标
.nojekyll                  禁用 Jekyll
```

---

## Roadmap

- [x] 存储迁移至 IndexedDB（文字 / 角色 / 记忆 / 图片 base64）
- [x] 备份 v2：剔除 API Key、新增仅文字备份
- [x] PWA 收尾：离线提示条、新版本刷新提示
- [ ] 图片改为 Blob + 编号引用（进一步省内存）
- [～] 代码拆分：store / core / boot 已拆；按领域细分待做
- [x] 整机 zip 备份（文字与媒体分离）
- [x] 正史规则（设置 → 记忆：聊天 / 群聊 / 社交动态 可单独关闭写入）

## 许可

MIT，见 [LICENSE](LICENSE)。

本项目为虚构设定与角色扮演工具，与任何真实人物、公司无关。
