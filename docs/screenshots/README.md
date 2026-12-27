# 界面预览截图

本目录保存「轻量 DFT 研究台」v2 的界面预览图，用于主仓库的 [README](../../README.md#-界面预览) 展示。

| 文件 | 视图 | 展示内容 |
| --- | --- | --- |
| [overview.png](overview.png) | 总览 | 运行作业、核数额度、下一投递窗口、收敛趋势、待办备忘 |
| [tasks.png](tasks.png) | 任务台账 | 作业筛选、状态摘要、对比栏、收敛进度与预计释放时间 |
| [task-detail.png](task-detail.png) | 任务详情 | `maxF` / 能量曲线、收敛判据、ETA 预测、INCAR 快照 |
| [queue.png](queue.png) | 投递队列 | 待投递计划、核数预算、窗口计算器与编排规则 |
| [server.png](server.png) | 服务器 | 核数占用、分区与节点统计、释放时间线 |

## 数据与渲染说明

- **全部数据均为合成演示数据。** 主机名 `demo-hpc`、SSH 别名 `demo-ssh`、作业名、Slurm Job ID（`910xxx`）、能量、受力、核数、目录（`/path/to/hpc/work/demo/...`）与项目名等均为 UI 展示而虚构，**不对应任何真实计算、科研结果或集群**。
- **不是设计稿。** 截图由仓库中实际构建的 `client.js` 与 `src/styles/*.css` 在无头 Chromium 中离线渲染；状态通过 `/dft-bench-api/state` 的模拟响应注入，演示状态由公开的 `src/domain.js` 领域函数构建并汇总。
- **不接触真实环境。** 渲染过程没有连接 DSH Host、SSH、Slurm 或 HPC，也没有读取被 `.gitignore` 忽略的 `data/workbench-state.json`。
- 截图展示的是**插件自己的页面**，不包含 DSH Desktop 的外壳、会话列表和侧边栏。
- 截图分辨率为 1800 × 1313 至 1800 × 1625，设备像素比 1.25；链接均指向原图。

> 更换截图时，请保持这里和主 README 的引用一致，并确认新图中没有真实主机名、用户名、路径、作业 ID、计算结果或密钥。`npm test` 会检查这些文件是否存在、是否为 PNG 以及是否被主 README 引用。
