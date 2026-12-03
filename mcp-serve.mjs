// SPDX-License-Identifier: GPL-3.0-only
/**
 * WorkBuddy MCP stdio 组合根（宿主适配层，非上游项目源码）。
 *
 * recipe-recommender 仓库内没有可执行入口：`rr serve-mcp` 只是设计契约，
 * 桥接层 (src/cli/serve-mcp.js) 要求调用方注入 mcpInput / mcpOutput / mcpPorts。
 * 本脚本即该「调用方」：把真实的 process.stdin / process.stdout 接进 serveMcp，
 * 并注入项目已提供的可选业务端口。
 *
 * 能力边界（如实登记，不伪造）：
 *   本项目处于开发中状态（README.md / CHANGELOG.md）。4 个 rr_ 工具中，
 *   目前仅 rr_list_locales 有现成端口 (createListLocalesPort)。
 *   rr_generate_plan / rr_validate_plan / rr_query_ledger 依赖尚未实现的
 *   业务端口，调用将返回 ERR_MCP_PORT —— 这是项目「端口注入、零兜底」的
 *   既定设计，不是本适配层的缺陷。
 *
 * 用法（由 MCP 宿主以 stdio 方式拉起，无需手动运行）：
 *   node /Users/ethanalexfan/WorkBuddy/Claw/recipe-recommender/mcp-serve.mjs
 */
import { serveMcp } from './src/mcp/index.js';
import { createListLocalesPort } from './src/io/language-pack.js';

/** 只注入项目真实提供的端口；缺失的业务端口保持 ERR_MCP_PORT 的诚实行为。 */
const ports = Object.freeze({
  listLocales: createListLocalesPort(),
});

await serveMcp({
  input: process.stdin,
  output: process.stdout,
  ports,
});
