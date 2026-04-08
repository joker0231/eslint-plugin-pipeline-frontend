/**
 * P0: fetch/axios 调用必须有错误处理
 * 
 * 检查目标：所有 fetch()、axios.*() 调用必须被 try-catch 包裹，
 *           或在 Promise 链中有 .catch() 处理。未处理的网络错误会导致白屏。
 */

import { Rule } from 'eslint';

const rule: Rule.RuleModule = {
  meta: {
    type: 'problem',
    docs: {
      description: '所有 fetch/axios 调用必须有 try-catch 或 .catch 错误处理',
      recommended: true,
    },
    messages: {
      missingErrorHandler:
        '【API错误处理】{{callExpression}} 调用缺少错误处理。\n' +
        '为什么：网络请求可能因为超时、断网、服务器错误而失败。不处理错误会导致用户看到白屏或无响应。\n' +
        '怎么修：用 try-catch 包裹 await 调用，或在 Promise 链末尾加 .catch()。\n' +
        '示例（try-catch）：\n' +
        '  try {\n' +
        '    const res = await fetch("/api/data");\n' +
        '    const data = await res.json();\n' +
        '  } catch (err) {\n' +
        '    message.error("请求失败，请稍后重试");\n' +
        '  }\n' +
        '示例（.catch）：\n' +
        '  fetch("/api/data").then(handleSuccess).catch(handleError);',
    },
    schema: [],
  },
  create(_context) {
    // TODO: 实现 AST 检查逻辑
    // 思路：
    // 1. 找到 CallExpression，callee 为 fetch / axios / axios.get/post/put/delete
    // 2. 向上遍历 AST，检查是否在 TryStatement 的 block 中
    // 3. 或检查调用链中是否有 .catch() MemberExpression
    // 4. 都没有则报告 missingErrorHandler
    return {};
  },
};

export default rule;
