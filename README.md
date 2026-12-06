# openchamber-skills

English | [简体中文](#简体中文)

## English

**Skills Manager** enables or disables OpenCode global skills by renaming their entry files, without editing skill bodies. It also checks entry conflicts, translates names and descriptions to Chinese on demand, and offers editable groups for batch toggling.

### Highlights

- Toggle `SKILL.md` ↔ `SKILL.md.disabled` and flat `<id>.md` ↔ `<id>.md.disabled`.
- SDK search field (`/` to focus, `Esc` to clear), state filter (All / Enabled / Disabled / Issues), estimated-token descending sort, per-skill `~tok` badges, and a per-skill menu (copy entry path, copy ID, or retranslate a single skill).
- Conflict detection for duplicate entries, unreadable files and malformed frontmatter, surfaced with a sidebar badge.
- Optional Chinese translation of names and descriptions using the host's small model with segmented view tabs and live batch progress; cached with `0600` permissions.
- Local service on `127.0.0.1` with Bearer-token checks; only manages `~/.config/opencode/skills`.
- This extension does not cover MCP skills (skills served by MCP servers). It only manages filesystem skills under `~/.config/opencode/skills`.
- Editable groups with member search filter, step-order adjustments (`↑` / `↓`), and local persistence for batch toggling; disabling the extension does not re-enable skills.
- Group tabs on wide panels, and a host-native group dropdown below 380px so every group stays visible in a narrow sidebar.
- Fresh installs start with no groups. Create, rename or delete your own, or import six example groups on demand; existing names and IDs are never overwritten. Configuration is stored at `~/.config/openchamber/skills-manager/groups.json` with `0600` permissions.

- On OpenChamber 2.7.0, a translation that finishes after the panel closes is kept and merged on the next open.
- Panel and Work Status copy follow the host language (Simplified Chinese or English).
### Screenshot

<img src="docs/screenshots/panel.jpg" alt="Skills Manager panel" width="420">

*Synthetic preview with sample skills. No real skill files are read or changed.*

### Install

In OpenChamber, open **Settings → Extensions → Add extension** and paste:

```text
https://github.com/chenyuhao0628/openchamber-skills
```

Version **0.5.2**, verified **2026-11-29**. Requires OpenChamber **2.7.0 or newer**, using SDK **^2.8.1** (locked to 2.8.1). The `model` capability is used only for the optional translation action; permissions have not expanded.

### 0.5.2 symlink false positives

A symlink anywhere in the skill tree no longer marks the whole root as unreadable. Resource links (`references/`, `scripts/`, `_icon.svg`, …) are ignored, so they cannot block other skills. An entry file that is itself a symlink is listed as **External link (read-only)**: the target's frontmatter is read for display only, while the switch, group actions, bulk operations and conflict resolution never write through the link. A symlinked skill root or configuration parent is still rejected.

Read-only scan of the real global directory: 37 skills, 15 external links, 0 read errors and 0 blocking conflicts; every editable group resolves its members. Release-clone validation: `npm ci`, `npm run typecheck`, `npm test` (build plus **55/55 tests**) and `git diff --check` passed. No real skill file was renamed.

### 0.5.1 dropdown fix

The state and sort dropdowns now write their selected value back to the controlled SDK select in each `onChange` handler. Labels and checked options stay in sync with the filtered/sorted list, and switching back to All or the default order no longer appears stuck.

The synthetic preview's **测试筛选与排序** button exercises the real bundled SDK controls with pointer and keyboard input: repeated selection, label and checked-state updates, filtered rows, token ordering, restoration of the default order, and empty-state reset. The same browser regression failed before the fix and passed afterward in the source workspace; it does not read or modify real skills. Existing 0.5.0 screenshots below remain layout evidence, not new 0.5.1 captures.

0.5.1 release-clone validation: `npm run typecheck`, `npm test` (rebuild plus **55/55 tests**), the SDK 2.8.1 `check-guest.ts` check, and `git diff --check` passed. Reloading the actual installed host extension remains separate manual acceptance.

### 0.5.0 reliability fixes and limits

- One default SDK client retains the normal request timeout and the separate 960-second generation deadline. Translation batches contain at most four items and stay within the SDK's 64,000-character JSON prompt limit; an oversized individual item stops the run before it is sent.
- Normal and late translations must match the original request ID, name, description, content hash and a persisted per-item request ticket. `/translations/begin` reserves tickets before generation; `/translations` merges item patches into the latest cache. Newer tickets supersede older requests, retries retain their tickets, and duplicate delivery cannot replace the first saved result. Legacy results without tickets are ignored; existing cached translations remain readable.
- Group saves require the revision returned by the preceding read. Stale windows are rejected instead of overwriting newer groups. Group operations submit all member IDs; any missing member blocks the entire batch before changes.
- Group and translation stores validate the existing file and recheck its raw snapshot immediately before replacing it. External corruption is preserved and reported rather than silently reset.
- The canonical fixed skill root is enforced during scanning, reading and moving, and a symlinked root or configuration parent is rejected. 0.5.0 originally skipped every visible symlink and blocked writes until the links were removed; 0.5.2 narrows that to entry links, which are read-only, and ignores resource links.
- Nested entries remain inventoried even below an enabled parent. Children shadowed by a parent are not counted as model-visible. Bulk operations cover all scanned entries and rescan to verify their final state. Remaining directories beyond the six-level scan limit block writes rather than reporting incomplete work as success.
- Moves and conflict recovery create a hard link without clobbering the destination, then remove the original directory entry. Skill bodies are never edited. Unsupported hard links fail safely without falling back to overwriting `rename`. Incomplete rollback returns `rollback-incomplete` and `recovery` paths/existence/error details; copies and conflict backups remain available for manual recovery.
- There is no cross-process lock, cross-file transaction, or OS-level CAS. Path/inode checks and snapshot comparisons cannot eliminate the final interval between system calls. A process crash between link and unlink may leave both entries; rescan and inspect them. Real host reload, late-result delivery after closing the panel, and actual OpenCode model visibility still require separate manual acceptance.

SDK contract checked against the installed 2.8.1 package and the [SDK API](https://github.com/openchamber/openchamber/blob/main/packages/sdk/API.md) on 2026-11-27. Tests and previews use synthetic data only, never real skill files or model calls.

Release-clone validation: `npm ci`, `npm run typecheck`, `npm test` (build plus **55/55 tests**) and `git diff --check` passed. A credential-pattern/local-absolute-path scan found no matches. Synthetic browser checks covered 400px/light and 280px/dark layouts, disabled actions for missing group members, single-item translation and revision-aware group saving; the browser reported no errors. The search slot now uses content height instead of a vertical 180px flex basis. CSS regression coverage and synthetic DOM assertions verify a 32px slot/input and a 6px filter gap at both widths. Updated evidence: [400px light](docs/screenshots/skills-0.5.0-400-light.jpg), [280px dark](docs/screenshots/skills-0.5.0-280-dark.jpg). The original screenshot and license are unchanged.

> Click **Enable all** before disabling or uninstalling the extension. The panel and Work Status copy follow the host language (Simplified Chinese or English). The full Chinese documentation is below.

---

## 简体中文

当前版本 **0.5.2**，核对日期 **2026-11-29**。面板文案跟随宿主语言在简体中文和英文间切换。只管理 OpenCode 全局技能目录 `~/.config/opencode/skills`：按入口文档启停、状态筛选与估算 Token 排序、中文翻译与单技能重译、按可编辑的联动分组批量开关（支持成员步骤顺序微调），并检查入口冲突。不改写技能正文，不新增技能，不碰其他 agent 的技能目录。本扩展不覆盖 MCP 技能（由 MCP 服务器提供的技能）。

## 安装

从 GitHub 安装：在 OpenChamber **设置 → 扩展 → 添加扩展 → URL** 填入仓库地址，宿主会拉取已构建的 `panel/main.js` 和 `service/main.js`：

```text
https://github.com/chenyuhao0628/openchamber-skills
```

0.5.2 修正符号链接误报：技能目录里的资源链接（`references/`、`scripts/`、`_icon.svg` 等）不再把整个根目录判为不可读，也不再连坐其他技能。入口文件本身是链接时按“外部链接（只读）”列出，只读取目标 frontmatter 用于展示；单个开关、分组、批量与冲突处理都跳过或拒绝写入，链接目标保持原样。根目录或配置父目录是链接时仍拒绝扫描。

真实目录只读扫描：37 个技能、15 个外部链接、0 项读取错误、0 项阻断，所有分组不再报缺失。0.5.2 发布克隆验证：`npm ci`、`npm run typecheck`、`npm test`（构建及 **55/55 项测试**）、`git diff --check` 通过；未执行真实改名。

0.5.1 修复状态与排序下拉框“选中不变、切回默认像卡住”的问题：在两个 `onChange` 中通过 `.update({ value })` 回写 SDK 受控选择器，保持显示标签、选中标记与实际筛选/排序同步。权限范围不变。

合成预览新增“测试筛选与排序”按钮，使用真实打包的 SDK 控件验证鼠标与键盘选择、重复切换、标签/选中标记、筛选结果、Token 排序、恢复默认和空结果重置。同一浏览器回归在源码工作区修复前 FAIL、修复后 PASS，不读取或改写真实技能。下方保留的 0.5.0 截图仅作布局证据，并非 0.5.1 新截图。

0.5.1 发布克隆验证：`npm run typecheck`、`npm test`（重新构建及 **55/55 项测试**）、SDK 2.8.1 `check-guest.ts` 检查和 `git diff --check` 均通过。实际已安装扩展的宿主重载仍需单独人工验收。

0.5.0 将 `@openchamber/sdk` 升级至 `^2.8.1`（锁定 2.8.1），保留 `engines.openchamber >=2.7.0`。修复生成短超时、符号链接越界、嵌套漏扫、目标覆盖竞态、回滚错误被吞、迟到译文错配/多窗口覆盖、缺失分组成员被跳过及外部损坏被保存覆盖。权限范围不变。

0.2.0 新增“模型调用”能力用于中文翻译；0.2.1 修正清单位置；0.3.0 增加可编辑分组并持久化到本地配置；0.3.1 把窄栏的分组标签收成下拉框，避免被裁切；0.3.2 首次安装不再预置作者分组，示例分组改为手动导入；0.3.4 在 OpenChamber 2.7.0 上接住面板关闭后到达的翻译结果，下次打开自动合并并保存；0.4.0 新增 SDK 搜索框、状态筛选、按估算 Token 排序、分段翻译页签与进度条、单技能重译/复制菜单及分组步骤顺序微调（`↑` / `↓`）。更新或重装时仍会出现模型调用权限提示。

从本地目录安装（开发时）：

```sh
npm ci
npm run typecheck
npm test
```

`npm test` 会先构建。然后在 **设置 → 扩展 → 添加扩展 → 文件夹** 选择本目录，允许本地服务运行。

服务由宿主启动，仅监听 `127.0.0.1`，每个请求都检查宿主 Bearer token。它只扫描和改名 `~/.config/opencode/skills`，不读凭据、不写 `opencode.json`、不发起外部网络请求。

## 开关方式

- 关闭：`SKILL.md` → `SKILL.md.disabled`；平铺技能 `<id>.md` → `<id>.md.disabled`
- 开启：改回原名

OpenCode 的扫描器只认名为 `SKILL.md` 的文件和源根目录的 `*.md`。改名后技能不会被注册：模型可用列表里没有，`skill` 工具也找不到。下一次扫描后生效；当前会话里已经加载过的正文不会撤回。

扩展继续扫描启用父技能下面的嵌套入口，全部列入管理清单；父技能启用时，被其遮蔽的子入口不计入模型可见数量。单独关闭父技能可能使仍启用的子入口可见。全部关闭会处理所有扫描到的父子入口，并重新扫描验证；超过 6 层限制仍有子目录时阻止写入，不报告虚假的全部成功。

## 中文翻译

- 面板顶部通过 SDK 分段页签切换 **“翻译 / 原文”**，存在未译项时提供“补充翻译”，翻译过程中显示进度。
- 点“翻译”会把当前技能的**名称和描述**用宿主小模型译成简体中文；每项菜单支持单独重译；技能 ID、命令、路径和代码保持原样。
- 只翻译面板显示，不改 OpenCode 实际加载的英文描述；模型看到的仍是原文。
- 译文缓存到 `~/.config/openchamber/skills-manager/translations.json`（0600）。技能内容变化后 hash 不匹配，会显示原文并允许重新翻译。
- 默认只翻名称和描述，不翻完整 SKILL.md；按下“翻译”才调用模型。每批最多 4 项，同时按实际 JSON 长度拆批，确保不超过 SDK 的 64,000 字符 prompt 上限；单项超限会提示并停止本轮，不截断原文或发送超限请求。
- 翻译失败保留原文并提示原因；不会阻塞技能开关。
- 支持迟到结果的宿主会在面板关闭后保留结果。普通/迟到译文均须匹配原请求 ID、名称、描述、内容 hash 和持久化逐项请求票据。损坏请求、无原始项、旧版无票据请求、来源变化或已被新请求替代的结果不会覆盖缓存。
- 生成前由 `/translations/begin` 保存票据，结果通过 `/translations` 提交本次条目补丁，由服务串行读取最新文件、复核来源并按项合并，保护其他窗口不同技能的译文。同项只接受最新票据，重试沿用原票据，重复投递不覆盖首次保存。
- 使用一个默认 `connectHost()` 客户端，普通请求保留 SDK 默认超时，`generate` 保留 960 秒期限，不被 30 秒连接选项覆盖。参数核对来源：[SDK API](https://github.com/openchamber/openchamber/blob/main/packages/sdk/API.md) 与安装的 2.8.1 包（2026-11-27）。
- 需要“模型调用”能力；使用 OpenChamber 已配置的小模型，不新增 API Key。

## 联动分组

分组是面板元数据，不是技能，不增加模型上下文。首次安装没有分组，组标签只显示“全部”，需要时在编辑器里手动导入示例：

| 组 | 技能 |
| --- | --- |
| macOS UI | appkit-interop → swiftui-patterns → window-management → liquid-glass → view-refactor |
| macOS 构建 | build-run-debug → test-triage → swiftpm-macos → signing-entitlements → packaging-notarization → telemetry |
| 逆向工程 | reverse-engineering-unpacking → kuna-decompiler → reverse-engineer-anything |
| Cloudflare | cloudflare → workers-best-practices → wrangler |
| 视频 | yichen-jianying-edit |
| 浏览器 | browser-skill |

- 点组标签右侧的**编辑分组**可新建分组、改名、勾选成员、删除分组或导入示例分组；成员顺序按勾选先后保存，并决定列表里的步骤号。
- 分组配置写入 `~/.config/openchamber/skills-manager/groups.json`（0600），支持最多 50 个分组、40 字符组名；组名不能重复，分组 ID 在改名时保持不变。
- 示例分组只是导入源，不会自动生效。导入时只追加当前不存在的分组；同名或同 ID 的分组会跳过，现有分组不会被覆盖。导入后与自建分组一样可改可删。
- 示例里的技能 ID 来自作者环境，导入后可能显示“缺失”；按需移除即可。
- 0.3.1 及更早版本默认显示这六组；升级到 0.3.2 后如果没有保存过 `groups.json`，组标签会变空，点一次“导入示例分组”即可恢复。
- 保存后立即刷新组标签和筛选，不改技能文件，也不改变模型上下文。读取返回内容 revision，保存必须携带同一 revision；其他窗口已保存或文件被外部修改时返回冲突，保留原文件与当前草稿，重新读取后决定如何合并。
- 顶部组标签显示可用技能数量；选中后列表只显示该组，并按顺序标注步骤号。
- **启用整组 / 关闭整组**提交完整成员 ID，不过滤缺失项；界面阻止缺失组操作，服务写前再次校验，任一缺失则整批不执行。
- **仅启用本组**会关闭其他组的文件技能，适合控制上下文；执行前就地确认。
- 组内有冲突或缺失技能时阻止组操作；缺失会明确显示，可在编辑器里单独移除。
- 分组仅联动入口启停，不保证嵌套、无描述或仅手动调用的技能实际对模型可见，也不强制模型按顺序使用；本版不增加额外规则/路由技能。
- `groups.json` 损坏或无法读取时，面板禁止编辑且不使用示例兜底；修复或备份文件后点“重新读取”，不会静默覆盖原文件。

## 面板

- 顶部：模型可见数量、总数、约 token 估算；翻译/原文按钮和翻译进度。
- 组标签：全部 + 自定义分组（首次为空），右侧固定“编辑分组”入口；面板窄于 380px 时改用分组下拉框，保留全部组和数量。
- 组操作栏：启用整组、关闭整组、仅启用本组。
- 搜索框；技能行显示中文名称/描述或原文、ID、状态和开关。
- 有冲突时才显示冲突区；没有冲突不占版面。
- 全部启用/全部关闭需要就地确认。

## 冲突检查

| 类型 | 行为 |
| --- | --- |
| 同目录同时有 `SKILL.md` 和 `SKILL.md.disabled` | 阻塞；提供“保留启用”/“保留关闭”，另一个文件备份为 `.conflict-<时间>-<随机>` |
| 同 ID 有多个入口（平铺和目录重名） | 提示并显示生效入口；开关会处理所有同名入口 |
| frontmatter 未闭合 / 入口为空 | 提示；入口开关仍可用；OpenCode 可能跳过该技能 |
| 入口没有 `description` 或标记为仅手动调用 | 提示；模型不会自动选用 |
| 入口文件无法读取 | 提示；入口开关仍可用 |
| 技能目录无法读取 | 阻塞所有写操作，避免在状态不明时继续 |

“保留启用”会把旧的停用入口备份，保留当前启用入口；“保留关闭”会把旧停用入口备份，再用当前入口替换停用入口。两种情况都不直接删除用户文件。

移动和恢复均使用 no-clobber 硬链接创建目标，再移除原目录项，不修改正文；不支持硬链接时失败退出，不退回会覆盖目标的 `rename`。失败时逆序恢复，不覆盖恢复目标；回滚不完整返回 `rollback-incomplete` 和 `recovery`（原/目标路径、存在状态、错误），界面显示残留路径。副本与 `.conflict-*` 备份保留供人工检查，不静默宣称恢复成功。

## 范围

| 范围 | 是否处理 |
| --- | --- |
| `~/.config/opencode/skills` | 是 |
| `~/.claude/skills`、`~/.agents/skills` | 否，不扫描、不写入；仅当技能目录里的入口文件是指向它们的链接时，读取该链接目标的 frontmatter 用于只读展示 |
| 项目 `.opencode/skills` | 否 |
| `opencode.json` 里的自定义 `skills` 路径 | 否 |
| 内置技能、远程 catalog、MCP 工具、MCP 技能 | 否 |

两个内置技能 `opencode`、`report` 不是文件入口，不能用本扩展的改名开关关闭。

以规范化 HOME 下固定技能根为边界。根或配置父目录为符号链接时拒绝扫描。扫描不跟随目录链接；入口文件是链接时只读取目标 frontmatter 用于列表展示，标记“外部链接（只读）”，开关、分组、批量与冲突处理都不写入；其他资源链接忽略，不影响同目录真实入口的开关。改名、回滚和冲突恢复仍逐步复核路径，只操作技能根内的普通文件。

## 限制

- 没有后台 watcher；技能更新后打开面板或点“重新扫描”。
- 已加载进当前会话的技能正文不会因为关闭而消失；切换后开新会话最干净。
- OpenChamber 扩展管理页的“停用扩展”只会停掉 service，**不会自动把技能改回来**。停用或卸载前先点“全部启用”。
- 没有跨进程锁或跨文件事务，服务仅串行处理自身请求。路径/inode 复核与 no-clobber 防止目标覆盖，但不能完全消除两次系统调用间替换目录或修改同一 inode 的竞态；进程在链接/移除间退出可能留下双入口，须重新扫描检查，不承诺原子批量回滚。
- 分组/译文保存先验证现存文件，再准备临时文件，替换前比较原始快照，成功后回读。能发现读取后损坏或准备临时文件期间的外部修改，但最终比较与替换间仍有窗口，不声称操作系统级 CAS。
- 翻译只覆盖名称/描述；完整正文翻译未实现。翻译内容会发送给宿主小模型。
- 服务以当前用户权限运行，不声明外部网络、socket 或 exec 权限；只由宿主分配 loopback 端口。

## 数据与安全

- 只改技能入口文件名；为显示名称和描述会读取 frontmatter，但不返回或记录正文。
- 译文缓存：`~/.config/openchamber/skills-manager/translations.json`，权限 0600；损坏时报错，不静默重置。
- 分组配置：`~/.config/openchamber/skills-manager/groups.json`，权限 0600；缺失时返回空列表，损坏时保留原文件并禁止编辑。
- 停用状态本身就是 `.disabled` 文件；解决双入口冲突时另存 `.conflict-*` 备份。扩展不删除这些文件。
- 测试与预览都使用临时目录或合成数据；没有把真实技能内容写入测试、日志或文档。

## 开发

```sh
npm run build
npm run typecheck
npm test
npm run preview
```

`npm run preview` 只在 `127.0.0.1` 服务构建产物和合成数据，**不读取真实技能**。

0.5.0 独立发布 clone 验证（2026-11-27）：`npm ci`、`npm run typecheck`、`npm test`（构建及 **55/55 项测试**）、`git diff --check` 通过；敏感凭据形态与本机绝对路径扫描无匹配。合成预览验证了 400px/浅色、280px/深色、缺失组三种操作禁用、单项重译和带 revision 的分组保存，浏览器未报告错误。搜索容器已移除纵向 180px flex-basis；CSS 回归与合成 DOM 断言确认两种宽度均为容器/输入框 32px、筛选栏间距 6px，大空白消失。更新截图：[400px 浅色](docs/screenshots/skills-0.5.0-400-light.jpg)、[280px 深色](docs/screenshots/skills-0.5.0-280-dark.jpg)，原有截图与 LICENSE 未改。未执行真实技能改名或真实模型翻译；实际宿主重载、关闭面板后的真实迟到投递和 OpenCode 模型可见性仍需独立人工验收。

| 路径 | 职责 |
| --- | --- |
| `src/core/skills.ts` | 扫描、frontmatter、冲突判断、改名事务、批量开关 |
| `src/core/translations.ts` | 译文缓存读写 |
| `src/core/groups.ts` | 分组配置读写与原子替换 |
| `src/core/store.ts` | 文件快照、内容 revision、写前复核与临时替换 |
| `src/service/main.ts` | 本地 HTTP、Bearer 校验、路由、串行读写 |
| `src/panel/main.ts` | 列表、开关、翻译、分组、冲突提示 |
| `src/panel/translate.ts` | 翻译提示词与响应解析 |
| `src/shared/groups.ts` | 示例分组、导入合并、配置类型与校验 |
| `src/shared/types.ts` | 面板与服务的数据契约 |
| `tests/` | 扫描/冲突/批量、HTTP、缓存、分组存储与校验、翻译解析 |
| `ui/native.css` | 打包时内联的宿主基础样式 |
