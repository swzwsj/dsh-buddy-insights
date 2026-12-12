# Buddy Insights · Harness 用量与账号

在 DeepSeek Harness 的 **设置 → 用量与账号** 查看本机新产生的模型请求、Token、缓存命中率和异常次数。支持按来源、模型、匿名工作区和日期筛选，导出不含工作区及会话标识的 CSV。独立社区插件，界面为简体中文。

## 安装

适用于已验证的 DeepSeek Harness 0.2.2-rc.5 环境，运行时需要支持 node:sqlite 的 Node 24 或更新版本。先阅读本仓库代码及权限说明，再决定是否安装。

1. 在插件页启用实验性的「自定义插件索引」并打开「发现」。
2. 添加本仓库根目录 index.json 的 GitHub Raw 链接。首次使用请核对来源仓库和版本。
3. 选择 Buddy Insights，核对安装目标后确认。按 Harness 提示重新加载。进入设置里的「用量与账号」。

## 统计口径

- 从启用开始记录新的模型回复及未完成的尝试。以北京时间划分日期，包含重试。异常次数计入未完成的尝试和被中断的回复，不能据此判定任务失败。
- 优先采用提供方的总量。只有输入和输出均已上报时才按分项求和。命中率按缓存读取除以普通输入、缓存读取、缓存写入之和计算。无分母时显示 —。不反推价格或额度。
- 只处理当时收到的路由和用量事件。未获知模型时归为其他模型。工作区用本机独有的短标识显示。支持 1、7、30、90 天筛选，页面可见时每 30 秒刷新。
- 可选的「连接本机面板」只适用于已经另外安装并配置了兼容 WorkBuddy 账号池接口的用户。无依赖时可直接使用统计功能。连接后只请求当前 Harness 同源的只读看板，兼容面板可能请求服务商账单。断开后停止该面板轮询，重新进入本页面需再次连接。本包不提供登录、签到、模型转发或切换账号功能。

## 数据与卸载

插件在本机 DSH_HOME 下的 dsh-buddy-insights/usage.sqlite 保存带随机盐的匿名标识、日期、模型类别和计数。未指定 DSH_HOME 时使用主目录下的 .dsh。统计窗口为最近 90 个自然日，处理新回执时清理过期记录。无历史对话扫描，不保存提示词、回复正文、原始会话 ID、完整目录或凭据。SQLite 写入失败不阻止对话。

本插件只通过 Harness 本机接口展示统计，未开启遥测、账号备份或第三方云同步。导出由用户手动发起。停用插件后停止采集。如需清空历史，在完全退出 Harness 后删除上述专用统计目录，勿删除 DSH_HOME 本身。

## English

Local, Chinese-language usage dashboard for DeepSeek Harness. Tracks new assistant events only. Optional account cards require an independently configured local dashboard. No bundled accounts, credentials or remote telemetry. Disable the plugin and quit Harness before removing its dedicated local database.
