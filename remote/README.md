# 远端快照采集器

`collect_snapshot.py` 是轻量 DFT 研究台的只读采集脚本。Host 通过 `ssh <别名> "python -"` 把脚本从 stdin 送进远端 Python，脚本只向 stdout 输出一份 JSON；所有日志都写 stderr，不会在远端创建或修改文件。

- 面向 Python 2.7 与 Python 3 编写（集群的旧 Python 环境很常见）。
- 只调用 `squeue`、`sinfo`、`scontrol`、`sacct` 等查询类 Slurm 命令；**不包含** `sbatch`、`scancel` 或其他会改变集群状态的命令。
- 采集时间有上限（约 24 秒）；单个作业分析失败会记入 `errors`，不会让整次同步静默地变成一份空成功。

## 由 Host 调用

在 DSH 环境里配置下表中的变量后，客户端点击“立即同步”即可。Host 会：

1. 读取 `remote/collect_snapshot.py`；
2. 把已配置的远端变量注入为采集脚本顶部的 `os.environ[...]` 赋值（不通过 shell 拼接路径）；
3. 通过 SSH stdin 运行 `python -`，再从 stdout 解析 JSON。

因此不需要手动在 HPC 上上传本文件，也不需要把任何敏感配置写进脚本源码。

## 配置

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `DFT_BENCH_REMOTE_USER` | 远端 `getpass.getuser()` | 传给 `squeue -u <用户>` 的用户名，也用于从状态文件里读取该用户的已分配核数 |
| `DFT_BENCH_REMOTE_ROOT` | 空 | 远端项目 / 采集根目录。设置后默认的 `OPS_DIR` 与状态文件路径都相对于它 |
| `DFT_BENCH_OPS_DIR` | `DFT_BENCH_REMOTE_ROOT` | 需要扫描和匹配输出目录的根目录；不设且无 `DFT_BENCH_REMOTE_ROOT` 时，作业仍能通过队列统计出现，但不会做目录内输出分析 |
| `DFT_BENCH_STATE_FILE` | `DFT_BENCH_REMOTE_ROOT/ACCELERATION_STATE.json` | 可选的状态 / 配额 JSON；不存在或不可读时只给出 warning，不阻断队列采集 |

示例（占位符，替换成自己的 HPC 路径）：

```powershell
$env:DFT_BENCH_REMOTE_USER = 'yourname'
$env:DFT_BENCH_REMOTE_ROOT = '/path/to/hpc/work'
$env:DFT_BENCH_OPS_DIR = '/path/to/hpc/work/ops'
$env:DFT_BENCH_STATE_FILE = '/path/to/hpc/work/state.json'
```

这些值同时也可以由 Host 的大环境变量读取；非空值优先。`DFT_BENCH_SSH_HOST` 和 `DFT_BENCH_ALLOWED_WORKDIR_ROOT` 是 Host 侧变量，不会传入采集脚本。

直接手工运行（仅用于调试；Host 的注入方式更安全）：

```powershell
Get-Content -Raw -Encoding UTF8 .\remote\collect_snapshot.py |
  ssh your-hpc-alias "DFT_BENCH_REMOTE_ROOT='/path/to/hpc/work' DFT_BENCH_OPS_DIR='/path/to/hpc/work/ops' DFT_BENCH_STATE_FILE='/path/to/hpc/work/state.json' python -"
```

## 输出约定

stdout 恰好是一段 ASCII JSON（默认 `ensure_ascii=True`，Python 2/3 均可被 Host 解析）。顶层字段：

- `ok`：没有致命错误，或至少采集到了一个队列作业；
- `collector`：脚本名、版本与远端 Python 版本；
- `hostname`、`collectedAtMs`、`collectedAt`、`durationMs`；
- `source`：`root` / `opsDir` / `stateFile`（回显本次配置，不用于 Host 写路径）；
- `jobs[]`：每个 Slurm 作业的快照，包括队列信息、工作目录、阶段、INCAR / KPOINTS 摘要、力与能量时间序列、当前结构信息等；只包含成功识别的文件内容，字段缺失时为 `null`；
- `usage`：核数容量、各分区 / 节点使用概览和队列分类统计；
- `stateSnapshot`：从可选状态文件提取的阶段、更新时刻、权重排序建议、配额等元信息；
- `priorityOrder`、`nextRequiredAction`、`suggestions`：来自状态文件的非权威辅助信息，界面只作为提示展示；
- `notes` / `warnings` / `errors`：诊断文本。

如果采集器自身异常退出，最外层仍会尝试输出一个带 `ok: false`、`error`、`errors` 的最小 JSON；不会向 stdout 混入 traceback。

### 关于 `stateSnapshot`

这是一个可选的、兼容你自定义研究流程的轻量状态文件约定，不是本项目的核心依赖：

- 根对象可含 `phase`、`workflow`、`updated_at`、`next_required_action`、`priority_order`，以及带时间戳的阶段分区；
- `running_jobs` 可含 `allocated_<用户名>_cpus` 与 `free_cpus_under_280_cap`，采集器据此推算 quota cap；若找不到该用户的 key，会退而读取第一个形如 `allocated_*_cpus` 的数值；
- `suggestions` 只从带 ready/staged/queued 类键名的最新分区读取，并在备注中提醒“自由文本状态可能过期，必须以实时 squeue 为准”。

这类文件完全是可选的：没有它时采集器使用默认 quota cap 并正常返回队列与作业输出分析。

## 只读保证与限制

- 脚本不会写远端文件、不会 `mkdir`、不会提交或取消作业；在 DSH 中真正执行 `sbatch` / `scancel` 的是 Host 侧另一个受确认与目录白名单保护的操作，不在本脚本中。
- 读取的作业输出可能很大（单个 `OUTCAR` 等），脚本只读取有限大小的尾部 / 头部片段；解析仍是尽力而为，遇到未知格式会返回 warning / null 字段，不伪造数值。
- 脚本假设远端有普通的 Slurm 命令（`squeue`、`sinfo`、`scontrol`、`sacct`）；如果你的集群命令名或字段不同，请按实际环境调整。
- 报警 / 诊断只走 stderr 或 JSON，不包含任何密钥。
