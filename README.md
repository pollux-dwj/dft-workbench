<p align="center">
  <img src="icon.svg" width="96" alt="轻量 DFT 研究台图标" />
</p>

<h1 align="center">轻量 DFT 研究台</h1>

<p align="center"><strong>把你的 Slurm DFT 作业、收敛趋势和下一投递窗口，放回 DSH 侧边栏。</strong></p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow.svg"></a>
  <img alt="Node.js >= 20" src="https://img.shields.io/badge/Node.js-%E2%89%A520-339933.svg">
  <img alt="DSH Desktop plugin" src="https://img.shields.io/badge/DSH-Desktop%20plugin-5b5bd6.svg">
  <img alt="Slurm + SSH" src="https://img.shields.io/badge/Slurm-SSH-2f5cf6.svg">
</p>

一个面向个人计算化学研究的**本地优先轻量化工作台**。它以 DeepSeek Harness（DSH）Desktop 的 Web 客户端插件形式运行：一侧是作业台账、收敛分析、投递队列和项目知识，另一侧是只读的 SSH 采集；需要写入集群时，`sbatch` / `scancel` 必须经过页面内的显式确认。

> 这是工作台的 **v2 DSH 插件版本**。仓库只公开软件源码和脱敏后的通用示例，不包含真实计算数据、作业记录、集群主机名、账号或 SSH 配置。

---

## 🖼️ 界面预览

<p align="center">
  <a href="docs/screenshots/overview.png"><img src="docs/screenshots/overview.png" width="100%" alt="总览：运行作业、核数额度、下一投递窗口、收敛趋势与待办备忘"></a>
</p>
<p align="center"><sub><b>总览</b> · 一眼看到运行中的作业、核数额度、下一投递窗口、收敛曲线和待办备忘</sub></p>

<table>
<tr>
<td width="50%" valign="top">
<a href="docs/screenshots/tasks.png"><img src="docs/screenshots/tasks.png" width="100%" alt="任务台账：运行中、排队中、已完成作业及对比栏"></a>
<p align="center"><sub><b>任务台账</b> · 作业筛选、状态摘要、收敛进度与预计释放时间</sub></p>
</td>
<td width="50%" valign="top">
<a href="docs/screenshots/task-detail.png"><img src="docs/screenshots/task-detail.png" width="100%" alt="任务详情：力与能量收敛曲线、收敛判据、ETA 预测及 INCAR 快照"></a>
<p align="center"><sub><b>任务详情</b> · 力 / 能量收敛、ETA 预测、INCAR 快照</sub></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="docs/screenshots/queue.png"><img src="docs/screenshots/queue.png" width="100%" alt="投递队列：待投递计划、核数预算和窗口计算器"></a>
<p align="center"><sub><b>投递队列</b> · 待投递计划、核数计算器与下一次投递窗口</sub></p>
</td>
<td width="50%" valign="top">
<a href="docs/screenshots/server.png"><img src="docs/screenshots/server.png" width="100%" alt="服务器与同步：核数额度、分区与节点占用、释放时间线"></a>
<p align="center"><sub><b>服务器与同步</b> · 核数额度、分区占用与释放预测</sub></p>
</td>
</tr>
</table>

> [!NOTE]
> 以上是插件的界面预览：由仓库中的 `client.js` 与样式在无头 Chromium 中离线渲染，不包含 DSH 外壳。截图中的任务名、作业 ID、能量、受力、路径和集群信息均为**合成演示数据**，不对应真实计算或科研结果。来源与说明见 [docs/screenshots/README.md](docs/screenshots/README.md)。

---

## ✨ 功能

| 视图 | 能做什么 |
| --- | --- |
| **总览** | 一眼看到当前活跃作业、核数额度、项目分布、收敛进程、预计释放时间线、风险提示和待办备忘 |
| **任务台账** | 按状态、项目、关键词筛选运行中 / 排队中 / 已结束的作业；打开详情查看阶段、INCAR、运行时长和图表；可将已停止任务归档 |
| **收敛分析** | 从任务快照读取离子步的 `maxF`、`E₀` 或静态 SCF 的残差曲线；用最近若干步做启发式 ETA 拟合，并区分观测值、预测与 Slurm 时限上界 |
| **对比台** | 勾选多个任务并排比较力 / 能量曲线、阶段、步数、当前 `maxF`、`E₀` / 总能、预测状态、ENCUT、EDIFFG、核数等 |
| **投递队列** | 为每个项目管理待投递计划，拖好顺序，估算核数与耗时；容量卡和服务器页会给出“下次投递窗口”的容量估算 |
| **服务器** | 显示宿主机名 / SSH 别名、最后同步时间、核数使用、分区与节点占用、活跃项目台账、同步快照与错误 |
| **项目与知识** | 项目工作区（任务 + 待投计划 + 最近结论与备忘）、结论文档（证据作业 ID、置信度、项目、标签）、备忘与完成节奏 |
| **Agent 分析** | 基于当前任务、结论或备忘的上下文快照，在页面抽屉里提问；可选择 DSH 会话的模型，也可把当前分析交接回主会话继续 |

### 几个设计取舍

- **快照 ≠ 实时 Slurm。** 所有 SSH 采集都在用户主动同步或后台定时同步时进行；页面显示的是最后一次成功同步的快照。采集失败时保留上一份快照并标记为过期。
- **预测不冒充结论。** ETA 是对最近 `log(maxF)` 的线性趋势外推；若数据不足、力下降不单调或属于静态 SCF，会明确显示“数据不足 / 暂不外推 / 静态 SCF”，而不是编一个时间。核数窗口同样只是容量估算。
- **读取和写入分开。** 周期同步与“查看快照”的采集脚本只读；`sbatch` 和 `scancel` 是独立动作，必须先经过确认。预览、提交、取消都会走本机 Host 的白名单目录校验。
- **本地数据优先。** 你的台账、项目、结论和 Agent 上下文只保存在本机的 `data/workbench-state.json`（或 `DFT_BENCH_DATA_DIR` 指向的位置）。该文件默认被 `.gitignore` 忽略。

---

## 🚀 快速开始

### 前置条件

- **DeepSeek Harness（DSH）Desktop**：需要其 Web 客户端提供 `slots`、`layout`、`sessions`、`remote`、`remote.session`、`remote.models`、`uiWorkspace`、`uiSession` 等服务（见 `src/client.template.js` 的 `inject` 列表）。这不是一个能在普通浏览器里直接打开的独立网页。
- **Node.js ≥ 20**：仅用于构建和运行仓库自检，全部脚本只使用 Node 内置模块，不需要 `npm install`。
- **到 HPC 的 SSH 别名**：本机 `~/.ssh/config` 中配置好可免密登录的别名；远端能运行 `python`（兼容 Python 2.7 与 3）以及 Slurm 的 `squeue` / `sinfo` / `sacct` / `sbatch` / `scancel` 等命令。
- 如果要使用“真实投递”能力，远端作业目录里需要事先准备好可用的 `submit.slurm`；本插件不会生成输入文件或 SLURM 脚本。

### 1. 获取代码

```bash
git clone https://github.com/pollux-dwj/dft-workbench.git
cd dft-workbench
```

### 2. 安装到 DSH

在 DSH Desktop 中打开 **插件（Plugins）→ 添加插件（Add plugin）**，选择该仓库所在的本地目录。该包通过 `cordis.patch.yml` 注册为本地 bundle，并在左侧栏显示“轻量 DFT 研究台”。

> 这个插件依赖 Host 侧的 Web 服务和本机 SSH，因此只在 DSH Desktop 环境里工作。如果之前已经安装过同一包名 / ID 的本地副本，先移除或停用旧副本再安装，避免重复注册。

### 3. 配置本机环境

在**启动 DSH 的环境**中设置变量（变量在 Host 插件加载时读取；修改后需要重新加载 / 重启 DSH）。以下为 PowerShell 示例，路径和别名均为占位符：

```powershell
$env:DFT_BENCH_SSH_HOST = 'my-hpc'                       # ~/.ssh/config 中的别名
$env:DFT_BENCH_ALLOWED_WORKDIR_ROOT = '/path/to/hpc/work/ops'
$env:DFT_BENCH_REMOTE_ROOT = '/path/to/hpc/work'
$env:DFT_BENCH_REMOTE_USER = 'yourname'
$env:DFT_BENCH_OPS_DIR = '/path/to/hpc/work/ops'
$env:DFT_BENCH_STATE_FILE = '/path/to/hpc/work/state.json'
```

确认本机可以这样登录并读取快照：

```powershell
ssh my-hpc "python -c 'import socket; print(socket.gethostname())'"
```

打开 DSH 的“轻量 DFT 研究台”后，第一次状态是空的。点击服务器页的**立即同步**（或等待默认的自动同步）即可用采集结果填充台账。只使用本地台账而不连接集群也可以：没有设置 SSH 别名时，同步会报错提示，但项目、备忘、草案等本地操作仍可用。

### 4. 关于真实投递 / 取消

1. 在“投递队列”里创建待投递计划，填写项目、核数、预计耗时和远端作业目录。
2. 作业目录必须位于 `DFT_BENCH_ALLOWED_WORKDIR_ROOT` 之下，且不能包含 `..`；否则只能保存为草案、无法投递。
3. 点击**预览**，Host 会在该目录执行 `sbatch --test-only submit.slurm`。
4. 点击**提交**并确认后，才会执行 `sbatch submit.slurm`；点击取消作业并再次确认后，才会执行 `scancel`。
5. 未配置 `DFT_BENCH_ALLOWED_WORKDIR_ROOT` 时，预览和提交会被拒绝；`DFT_BENCH_SSH_HOST` 未配置时，同步和远端操作会被拒绝。

---

## ⚙️ 配置变量

| 变量 | 是否必需 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `DFT_BENCH_SSH_HOST` | 使用 SSH 时必需 | 无 | 本机 SSH config 中的别名；不配置时不能同步或投递 |
| `DFT_BENCH_SSH` | 否 | Windows 优先使用系统 OpenSSH 的 `ssh.exe`，否则用 `PATH` 中的 `ssh` | SSH 可执行文件路径 |
| `DFT_BENCH_ALLOWED_WORKDIR_ROOT` | 使用预览 / 投递时必需 | 无 | 允许提交作业的远端目录根路径；Host 会自动规范化并强制路径前缀检查 |
| `DFT_BENCH_DATA_DIR` | 否 | 仓库目录下的 `data/` | 本机台账目录；状态文件是其下的 `workbench-state.json` |
| `DFT_BENCH_REMOTE_USER` | 否 | 远端 `getpass.getuser()` | 传给采集脚本的远端 Slurm 用户名 |
| `DFT_BENCH_REMOTE_ROOT` | 建议设置 | 空 | 远端项目根目录；采集脚本在这里找配置、状态和作业输出 |
| `DFT_BENCH_OPS_DIR` | 否 | `DFT_BENCH_REMOTE_ROOT` | 远端操作 / 作业目录根；采集脚本扫描其下子目录 |
| `DFT_BENCH_STATE_FILE` | 否 | `DFT_BENCH_REMOTE_ROOT/ACCELERATION_STATE.json` | 可选的远端配额 / 进度状态文件 |

后四个远端变量会由 Host 注入到通过 SSH stdin 执行的采集脚本环境中；在 Host 环境里设置的非空值优先于远端环境。未配置远端目录时采集仍可能返回队列信息，但不会得到完整的作业输出分析，因此建议把 `DFT_BENCH_REMOTE_ROOT` 和 `DFT_BENCH_OPS_DIR` 设为实际目录。远端状态文件、采集字段以及只读保证详见 [remote/README.md](remote/README.md)。

---

## 🔐 数据、隐私与安全边界


- **插件不附送集群身份。** 源码中没有硬编码的集群主机名、用户名、项目根目录、Slurm 分区、账号或密钥。所有部署相关的值都来自你本机的 SSH config 和环境变量。
- **只读采集。** `remote/collect_snapshot.py` 通过 stdin 在远端执行，只运行读取类 Slurm 命令并读取输出文件，不创建、修改或删除远端文件；它向 stdout 输出一份 JSON，诊断信息走 stderr。
- **受控的远端写操作。** 只有主机侧 `/dft-bench-api/job-action` 的 `submit-plan` 与 `cancel-job` 会调用 `sbatch` / `scancel`，并且要求请求中带 `confirm: true`；页面会先显示将要执行的命令和目录。提交目录还受 `DFT_BENCH_ALLOWED_WORKDIR_ROOT` 约束。
- **同源、需认证的本地接口。** Host 通过 DSH 的 `webServer` 在 `/dft-bench-api` 注册路由，`auth: 'required'`。不要把 DSH 的本地端口暴露到不可信网络。
- **Agent 的边界。** 页面内分析使用最后一次同步的快照上下文，不直接刷新 Slurm；它被设定为只读分析，不会自动修改台账、写结论或提交 / 取消作业。分析请求由 DSH 提供的会话 / 模型服务处理，其数据去向取决于你的 DSH 配置。
- **无内置遥测。** 插件本身不向外部服务发送数据；网络访问只来自你配置的 SSH 命令、DSH 本地接口以及 DSH 的模型会话。

---

## 🧱 架构

```mermaid
flowchart LR
    subgraph Browser["DSH Web 客户端"]
        UI["client.js<br/>src/ui/*.js + src/styles/*.css"]
    end

    subgraph Host["DSH 本机 Host（Node.js）"]
        API["/dft-bench-api<br/>auth: required"]
        DOMAIN["src/domain.js<br/>状态机 · 校验 · 预测合并"]
        STATE[("workbench-state.json<br/>本机持久化")]
        SSH["ssh 别名<br/>本机配置"]
    end

    subgraph HPC["你的 HPC / Slurm"]
        COL["collect_snapshot.py<br/>只读采集"]
        SLURM["squeue · sinfo · sacct<br/>sbatch · scancel"]
        OUT["OUTCAR / OSZICAR / 状态文件"]
    end

    UI -- 同源 HTTP --> API
    API --> DOMAIN
    DOMAIN --> STATE
    API --> SSH
    SSH --> COL
    COL --> SLURM
    COL --> OUT
    API -- "显式确认后" --> SLURM
    UI <-- "DSH slots / sessions / remote" --> DSH["DSH 会话与模型服务"]
```

> 图里 `ssh 别名` 的说明：SSH 目标来自你本机的 `~/.ssh/config`；仓库不保存它的地址或密钥。

**分层说明：**

- `src/domain.js` 是 Host 侧的纯函数领域层：空状态、状态迁移校验、合并远端快照、收敛 / 窗口预测与摘要。它不接触网络或文件系统。
- `src/index.js` 是 Host 插件入口：持有唯一的状态对象，负责本机 JSON 持久化、HTTP API、SSH 调用、路径白名单、同步合并以及经确认的 `sbatch` / `scancel`。
- `src/client.template.js` + `src/ui/*.js` + `src/styles/*.css` 构成 DSH Web 客户端视图。`scripts/build.mjs` 把它们拼成 `client.js`；UI 只通过 `/dft-bench-api` 读取和修改状态。
- `remote/collect_snapshot.py` 是随插件分发、通过 SSH stdin 运行的采集器，兼容 Python 2.7 和 Python 3，输出一个 JSON 快照。

---

## 📁 仓库结构

```text
dft-workbench/
├─ client.js                 # 构建产物：DSH Web 客户端 bundle
├─ index.js                  # 构建产物：Host 入口（由 src/index.js 生成）
├─ src/
│  ├─ domain.js              # 纯领域逻辑：状态机、合并、预测、摘要
│  ├─ index.js               # Host API、SSH、持久化
│  ├─ client.template.js     # DSH 客户端模板（slots、布局、注入）
│  ├─ ui/                    # 按编号拼接的界面模块（00-foundation … 80-app）
│  └─ styles/                # 按编号拼接的 CSS
├─ remote/
│  ├─ collect_snapshot.py    # 只读 HPC 快照采集器
│  └─ README.md              # 采集器配置与输出约定
├─ scripts/
│  ├─ build.mjs              # 零依赖构建：生成 client.js / index.js
│  └─ check.mjs              # 零依赖自检：构建新鲜度、语法、领域测试
├─ docs/screenshots/         # README 使用的界面预览 PNG 与数据说明
├─ locale/                   # 中英文插件元数据
├─ data/.gitkeep             # 仅占位；运行时的台账 JSON 不入库
├─ cordis.patch.yml          # DSH bundle 注册补丁
├─ package.json              # DSH 插件清单与脚本
├─ icon.svg
├─ LICENSE                   # MIT
└─ README.md
```

### 核心数据流

1. **同步：** Host 通过 `ssh <别名>` 将采集脚本从 stdin 送入远端 `python -`，得到 JSON；`src/domain.js` 的 `mergeSync` 将 Slurm 队列、OUTCAR/OSZICAR 统计、配额和状态合并进本机状态并原子保存。
2. **本地操作：** UI 将动作（如 `project.create`、`plan.create`、`settings.update`）发给 `/action`；Host 调 `reduceAction` 校验并更新状态，如果携带的 `expectedRevision` 过时则返回冲突。
3. **投递：** UI 先调 `job-action` 的 `preview-submit` 做 `--test-only`；用户确认后才发 `submit-plan`，Host 执行 `sbatch submit.slurm`，成功后登记 Slurm Job ID。`cancel-job` 同理，必须确认后才会 `scancel`。
4. **Agent：** 页面从当前任务 / 结论 / 备忘与快照组装上下文，通过 DSH 的 `sessions` / `remote.models` 服务开独立会话分析；Agent 的回答不会自动写入台账，需要用户自己编辑保存。

---

## 🛠️ 开发与测试

```bash
npm run build   # 由 src/ 重新生成 client.js 与 index.js
npm test        # 等价于 npm run check；不需要 SSH、HPC、浏览器或真实状态文件
```

也可以直接运行：

```bash
node scripts/build.mjs
node scripts/check.mjs
```

自检覆盖：插件清单和 MIT 许可文件、源码模块和构建产物是否同步、两个构建文件的语法检查、领域层空状态 / 设置校验 / 项目→计划→提交的迁移与 JSON 往返、README 必备配置说明和 `.gitignore` 边界、示例截图文件与 README 引用是否完整。

**修改 UI 时：** 只改 `src/ui/*.js`、`src/styles/*.css` 或 `src/client.template.js`；只改 `src/index.js` 的 Host 逻辑时也请运行构建，因为 `index.js` 是复制生成物。提交前请同时提交重新构建的 `client.js` / `index.js`，并确认 `npm test` 全部通过。

> 自检只使用内存中的领域夹具，不读取、创建或修改 `data/workbench-state.json`。也请不要为了“让测试通过”而把真实的 `workbench-state.json` 加进仓库。

---

## ⚠️ 已知边界

- 主要目标是 **SSH + Slurm** 的个人或小团队工作流；不实现通用调度器适配层，也不生成 DFT 输入或 `submit.slurm`。
- UI 强依赖 DSH Desktop 的 Web 客户端注入服务，**不能**当作独立网页部署；源码版本以当前 DSH 宿主 API 为准。
- ETA、核数释放窗口和“下次投递窗口”都是基于快照的启发式估算，不是集群承诺；Slurm 时限上界和观测进度是不同证据等级。
- 状态是单机单用户 JSON 文件，写操作由 Host 进程串行执行，带 revision 冲突检查；没有多用户协作、数据库或云同步。
- 仓库不包含真实示例台账或科研结论；首次运行从空台账开始，需要通过同步采集你自己的 Slurm 任务来填充。

---

## 📄 License

[MIT](LICENSE) © 2026 pollux-dwj

欢迎读代码、提 Issue 或按自己的集群适配；涉及真实路径、账号、作业输出和 API 密钥的内容请不要贴到公开讨论里。
